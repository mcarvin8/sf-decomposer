'use strict';

import { cp, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { execCmd, TestSession } from '@salesforce/cli-plugins-testkit';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

/**
 * Runs the hooks through the real Salesforce CLI against a scratch org: retrieves and deploys fire
 * them, so these catch a CLI or SDR change to what the hooks receive (the post-retrieve file
 * responses, the command's argv) that the unit tests, which build those payloads themselves, can't.
 *
 * Needs a Dev Hub: its auth URL in TESTKIT_AUTH_URL (`sf org auth show-sfdx-auth-url --target-org
 * <dev hub> --json`, `result.sfdxAuthUrl`), or locally TESTKIT_HUB_USERNAME for a Dev Hub the CLI is
 * already authorized to. Run with `pnpm run test:nuts:org`; `pnpm run test:nuts` leaves these out.
 *
 * The hooks only load into an `sf` that has this plugin, so this links the checkout (after
 * `pnpm run build`) when sf-decomposer isn't linked yet, and unlinks it afterwards.
 */
type DeployResult = { status: string; files: Array<{ type: string; fullName: string }> };

const repoRoot = process.cwd();
const fixture = resolve('fixtures', 'org-project');
const CONFIG = { metadataSuffixes: 'labels,permissionset' };

const sf = <T = unknown>(command: string) => execCmd<T>(command, { ensureExitCode: 0, cli: 'sf' });

describe('hooks against a scratch org', () => {
  let session: TestSession;
  let linkedHere = false;

  const project = (...parts: string[]): string => join(session.project.dir, ...parts);
  const permissionSets = (...parts: string[]): string =>
    project('force-app', 'main', 'default', 'permissionsets', ...parts);
  const labels = (...parts: string[]): string => project('force-app', 'main', 'default', 'labels', ...parts);

  const isDirectory = async (path: string): Promise<boolean> =>
    (await stat(path).catch(() => undefined))?.isDirectory() ?? false;
  const exists = async (path: string): Promise<boolean> => (await stat(path).catch(() => undefined)) !== undefined;
  const labelShards = async (): Promise<string[]> =>
    (await readdir(labels())).filter((name) => name.endsWith('.label-meta.xml'));

  /** Puts the fixture's source back: only the original metadata files, nothing decomposed. */
  const resetSource = async (): Promise<void> => {
    await rm(project('force-app'), { recursive: true, force: true });
    await rm(project('.forceignore'), { force: true });
    await cp(join(fixture, 'force-app'), project('force-app'), { recursive: true });
  };

  /** Leaves only the decomposed files, like a project that commits decompose --postpurge output. */
  const decomposeWithPostpurge = async (): Promise<void> => {
    await resetSource();
    sf('decomposer decompose -m permissionset -m labels --postpurge --update-forceignore');
    expect(await exists(permissionSets('PS_Alpha.permissionset-meta.xml'))).toBe(false);
    expect(await exists(labels('CustomLabels.labels-meta.xml'))).toBe(false);
  };

  beforeAll(async () => {
    session = await TestSession.create({
      project: { sourceDir: fixture },
      devhubAuthStrategy: 'AUTO',
      // One day, so an org a cancelled run leaves behind expires instead of holding a scratch org slot.
      scratchOrgs: [{ config: 'config/project-scratch-def.json', setDefault: true, duration: 1 }],
    });

    // Link only now: the session points HOME at its own folder, and on Linux and macOS sf keeps its
    // plugin list under HOME, so a link made before the session would be invisible inside it. On
    // Windows sf keeps it under LOCALAPPDATA, which the session leaves alone: the same link is the
    // user's own, hence the npm check and the unlink afterwards.
    const plugins = sf<Array<{ name: string; type: string }>>('plugins --json').jsonOutput?.result ?? [];
    const installed = plugins.find((plugin) => plugin.name === 'sf-decomposer');
    if (installed && installed.type !== 'link') {
      throw new Error('sf-decomposer is installed from npm: uninstall it, or link this checkout, to run the org NUTs.');
    }
    if (!installed) {
      sf(`plugins link "${repoRoot}" --no-install`);
      linkedHere = true;
    }

    // Before the config exists, so the hooks stay out of the baseline deploy.
    sf('project deploy start --source-dir force-app --wait 30 --json');
    await writeFile(project('.sfdecomposer.config.json'), JSON.stringify(CONFIG));
  });

  afterAll(async () => {
    // Before clean(), while sf still sees the plugin list the link went into.
    if (linkedHere) sf('plugins unlink sf-decomposer');
    await session?.clean();
  });

  beforeEach(async () => {
    await resetSource();
  });

  describe('post-retrieve hook', () => {
    it('decomposes only the permission set a -m retrieve wrote', async () => {
      sf('project retrieve start --metadata PermissionSet:PS_Alpha --ignore-conflicts --json');

      expect(await isDirectory(permissionSets('PS_Alpha'))).toBe(true);
      expect(await isDirectory(permissionSets('PS_Beta'))).toBe(false);
      expect(await labelShards()).toEqual([]);
    });

    it('decomposes only the permission set a --source-dir retrieve wrote', async () => {
      sf(
        'project retrieve start --source-dir force-app/main/default/permissionsets/PS_Beta.permissionset-meta.xml --ignore-conflicts --json',
      );

      expect(await isDirectory(permissionSets('PS_Beta'))).toBe(true);
      expect(await isDirectory(permissionSets('PS_Alpha'))).toBe(false);
      expect(await labelShards()).toEqual([]);
    });

    it('decomposes only the permission set a -x retrieve wrote', async () => {
      sf('project retrieve start --manifest manifest/alpha.xml --ignore-conflicts --json');

      expect(await isDirectory(permissionSets('PS_Alpha'))).toBe(true);
      expect(await isDirectory(permissionSets('PS_Beta'))).toBe(false);
    });

    it('keeps --json output parseable and logs to stderr', async () => {
      const result = sf('project retrieve start --metadata CustomLabels --ignore-conflicts --json');

      expect(result.jsonOutput?.status).toBe(0);
      expect(result.shellOutput.stdout).not.toContain('decomposed for the metadata type');
      expect(result.shellOutput.stderr).toContain(
        'All metadata files have been decomposed for the metadata type: labels',
      );
      expect((await labelShards()).sort()).toEqual(['Org_Nuts_One.label-meta.xml', 'Org_Nuts_Two.label-meta.xml']);
      expect(await isDirectory(permissionSets('PS_Alpha'))).toBe(false);
    });
  });

  describe('prerun hook', () => {
    it("recomposes only the deploy's -x manifest from the decomposed files", async () => {
      await decomposeWithPostpurge();

      const result = sf<DeployResult>('project deploy start --manifest manifest/alpha.xml --dry-run --wait 30 --json');

      expect(result.jsonOutput?.result.status).toBe('Succeeded');
      expect(result.jsonOutput?.result.files.map((file) => `${file.type}:${file.fullName}`)).toEqual([
        'PermissionSet:PS_Alpha',
      ]);
      expect(result.shellOutput.stderr).toContain(
        'All metadata files have been recomposed for the metadata type: permissionset',
      );
      expect(await exists(permissionSets('PS_Alpha.permissionset-meta.xml'))).toBe(true);
      expect(await exists(permissionSets('PS_Beta.permissionset-meta.xml'))).toBe(false);
      expect(await exists(labels('CustomLabels.labels-meta.xml'))).toBe(false);
    });

    it("recomposes the config's scope for a --source-dir deploy", async () => {
      await decomposeWithPostpurge();

      const result = sf<DeployResult>('project deploy start --source-dir force-app --dry-run --wait 30 --json');

      expect(result.jsonOutput?.result.status).toBe('Succeeded');
      expect(result.jsonOutput?.result.files.map((file) => `${file.type}:${file.fullName}`).sort()).toEqual([
        'CustomLabel:Org_Nuts_One',
        'CustomLabel:Org_Nuts_Two',
        'CustomLabels:CustomLabels',
        'PermissionSet:PS_Alpha',
        'PermissionSet:PS_Beta',
      ]);
      expect(await exists(permissionSets('PS_Alpha.permissionset-meta.xml'))).toBe(true);
      expect(await exists(permissionSets('PS_Beta.permissionset-meta.xml'))).toBe(true);
      expect(await exists(labels('CustomLabels.labels-meta.xml'))).toBe(true);
    });
  });
});
