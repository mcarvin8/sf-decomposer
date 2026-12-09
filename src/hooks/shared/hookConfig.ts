'use strict';

import { randomUUID } from 'node:crypto';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { HOOK_CONFIG_JSON } from '../../helpers/constants.js';
import { ConfigFile, DecomposeOptions, RecomposeOptions } from '../../helpers/types.js';
import { getRepoRoot } from '../../service/core/getRepoRoot.js';

/**
 * Set by the sfdx-hardis start hook once it has recomposed, to the repo root it recomposed. sfdx-hardis
 * runs `sf project deploy start|validate` as a child process, which inherits this variable, so the
 * prerun hook in that child process knows the recompose already ran and skips it. Plain `sf` deploys
 * never see it, so they still recompose.
 */
export const HARDIS_RECOMPOSED_ENV = 'SF_DECOMPOSER_HARDIS_RECOMPOSED';

/**
 * The sfdx-hardis retrieve dedupe. The prerun hook sets this, for `hardis:source:retrieve`, to a temp file
 * path that doesn't exist yet. The retrieve command sfdx-hardis runs as a child process inherits it, and
 * a post-retrieve hook that decomposes there creates the file. The sfdx-hardis:retrieve-done hook then
 * skips when the file exists, so a retrieve is decomposed once, whether the child command fires the
 * post-retrieve hook (`sf project retrieve start`) or not (`sfdx force:source:retrieve`, today).
 */
export const HARDIS_RETRIEVE_MARKER_ENV = 'SF_DECOMPOSER_HARDIS_RETRIEVE_MARKER';

/** The sfdx-hardis deployment that sends sfdx-hardis:test-selection, once its package.xml is final. */
export const HARDIS_SMART_DEPLOY_COMMAND = 'hardis:project:deploy:smart';

/** The command id of the sfdx-hardis retrieve that sends sfdx-hardis:retrieve-done. */
export const HARDIS_RETRIEVE_COMMAND = 'hardis:source:retrieve';

export function newHardisRetrieveMarker(): string {
  return join(tmpdir(), `sf-decomposer-hardis-retrieve-${process.pid}-${randomUUID()}`);
}

/** Records that a post-retrieve hook decomposed, when an sfdx-hardis retrieve started this command. */
export async function markHardisRetrieveDecomposed(env: NodeJS.ProcessEnv = process.env): Promise<void> {
  const marker = env[HARDIS_RETRIEVE_MARKER_ENV];
  if (marker) {
    await writeFile(marker, '');
  }
}

/** Whether the post-retrieve hook already decomposed this sfdx-hardis retrieve. Removes the marker. */
export async function takeHardisRetrieveMarker(env: NodeJS.ProcessEnv = process.env): Promise<boolean> {
  const marker = env[HARDIS_RETRIEVE_MARKER_ENV];
  delete env[HARDIS_RETRIEVE_MARKER_ENV];
  if (!marker) {
    return false;
  }
  try {
    await rm(marker);
    return true;
  } catch {
    return false;
  }
}

/**
 * Whether the running sf command prints its result as JSON on stdout: `--json` before any `--`, or
 * SF_CONTENT_TYPE=JSON, the two ways the Salesforce CLI turns JSON output on.
 */
export function isJsonOutput(argv: readonly string[] = [], env: NodeJS.ProcessEnv = process.env): boolean {
  const end = argv.indexOf('--');
  const flags = end === -1 ? argv : argv.slice(0, end);
  return flags.includes('--json') || env.SF_CONTENT_TYPE?.toUpperCase() === 'JSON';
}

/**
 * The manifest the running command was given with `-x`/`--manifest` (`-x path`, `--manifest path`,
 * `-x=path` or `--manifest=path`, before any `--`), as an absolute path resolved against the command's
 * working directory. The last one wins, like oclif's own parsing of a single-value flag.
 */
export function commandManifest(argv: readonly string[] = [], cwd: string = process.cwd()): string | undefined {
  let manifest: string | undefined;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') break;
    if ((arg === '-x' || arg === '--manifest') && i + 1 < argv.length) {
      manifest = argv[++i];
    } else if (arg.startsWith('--manifest=')) {
      manifest = arg.slice('--manifest='.length);
    } else if (arg.startsWith('-x=')) {
      manifest = arg.slice('-x='.length);
    }
  }
  return manifest && manifest.trim() !== '' ? resolve(cwd, manifest.trim()) : undefined;
}

/** The fields the post-retrieve hook reads from one of SDR's retrieve FileResponses. */
export type RetrievedFileResponse = { fullName?: string; type?: string; state?: string };

/**
 * The components a retrieve wrote, by metadata type name, from SDR's file responses: the ones it
 * created or changed. Failed components (and nameless failures) wrote nothing.
 */
export function retrievedComponents(fileResponses: readonly RetrievedFileResponse[]): Map<string, Set<string>> {
  const byType = new Map<string, Set<string>>();
  for (const { fullName, type, state } of fileResponses) {
    if (!fullName || !type || state === 'Failed' || state === 'Deleted') continue;
    const members = byType.get(type) ?? new Set<string>();
    members.add(fullName);
    byType.set(type, members);
  }
  return byType;
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** A package.xml listing `components`, for decompose's manifest scoping. */
export function manifestXml(components: ReadonlyMap<string, ReadonlySet<string>>): string {
  const types = [...components.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([type, members]) => {
      const lines = [...members].sort().map((member) => `    <members>${escapeXml(member)}</members>`);
      return `  <types>\n${lines.join('\n')}\n    <name>${escapeXml(type)}</name>\n  </types>`;
    });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<Package xmlns="http://soap.sforce.com/2006/04/metadata">',
    ...types,
    '</Package>',
    '',
  ].join('\n');
}

/** Writes `components` as a package.xml in a temp file. Returns its path and how to remove it. */
export async function writeTempManifest(
  components: ReadonlyMap<string, ReadonlySet<string>>,
): Promise<{ path: string; remove: () => Promise<void> }> {
  const path = join(tmpdir(), `sf-decomposer-retrieved-${process.pid}-${randomUUID()}.xml`);
  await writeFile(path, manifestXml(components));
  return { path, remove: () => rm(path, { force: true }) };
}

/**
 * The log function for a hook. oclif's hook `log` always writes to stdout, which would corrupt the JSON
 * that `sf project retrieve start --json` and the other commands print there for their callers (the
 * sfdx-hardis VS Code extension and its execSfdxJson parse it). Under JSON output, log to stderr instead.
 *
 * `argv` is the command's own argv when the hook gets it; sfdx-hardis events don't, so they pass
 * process.argv.
 */
export function hookLogger(
  context: { log(message: string): void },
  argv: readonly string[] | undefined,
): (msg: string) => void {
  if (isJsonOutput(argv)) {
    return (msg: string) => {
      process.stderr.write(`${msg}\n`);
    };
  }
  return (msg: string) => {
    context.log(msg);
  };
}

// Kept out of the hook files: oclif runs the first function a hook module exports.
export async function loadHookConfig(): Promise<{ repoRoot: string; configFile: ConfigFile } | undefined> {
  const { repoRoot } = await getRepoRoot();
  if (!repoRoot) {
    return undefined;
  }
  const configPath = resolve(repoRoot, HOOK_CONFIG_JSON);
  try {
    const jsonString: string = await readFile(configPath, 'utf-8');
    return { repoRoot, configFile: JSON.parse(jsonString) as ConfigFile };
  } catch (_error) {
    return undefined;
  }
}

export function buildRecomposeOptions(
  configFile: ConfigFile,
  log: (msg: string) => void,
): RecomposeOptions | undefined {
  const metadataSuffixes: string = configFile.metadataSuffixes || '.';
  const ignorePackageDirs: string = configFile.ignorePackageDirectories || '';
  const manifest: string = configFile.manifest ?? '';

  if (metadataSuffixes.trim() === '.' && manifest.trim() === '') {
    return undefined;
  }

  const metadataTypes: string[] | undefined =
    metadataSuffixes.trim() !== '.'
      ? metadataSuffixes
          .split(',')
          .map((type) => type.replace(/,/g, '').trim())
          .filter((type) => type.length > 0)
      : undefined;

  const ignoreDirs: string[] | undefined =
    ignorePackageDirs.trim() !== ''
      ? ignorePackageDirs
          .split(',')
          .map((dir) => dir.replace(/,/g, '').trim())
          .filter((dir) => dir.length > 0)
      : undefined;

  return {
    metadataTypes,
    postpurge: configFile.postPurge || false,
    ignoreDirs,
    manifest: manifest.trim() !== '' ? manifest.trim() : undefined,
    log,
  };
}

export function buildDecomposeOptions(
  configFile: ConfigFile,
  log: (msg: string) => void,
): DecomposeOptions | undefined {
  const recompose = buildRecomposeOptions(configFile, log);
  if (!recompose) {
    return undefined;
  }
  return {
    metadataTypes: recompose.metadataTypes,
    prepurge: configFile.prePurge || false,
    postpurge: recompose.postpurge,
    format: configFile.decomposedFormat || 'xml',
    ignoreDirs: recompose.ignoreDirs,
    strategy: configFile.strategy || 'unique-id',
    decomposeNestedPerms: configFile.decomposeNestedPermissions || false,
    updateForceignore: configFile.updateForceignore ?? false,
    updateGitattributes: configFile.updateGitattributes ?? false,
    manifest: recompose.manifest,
    overrides: configFile.overrides,
    log,
  };
}
