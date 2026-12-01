'use strict';

import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { getRepoRoot } from '../service/core/getRepoRoot.js';
import { isLabelShard, readLabelsFileName } from '../service/core/labelsFile.js';
import { buildPackageDirectoryIndex } from './getPackageDirectories.js';
import {
  parentForInFileChildSuffix,
  selectorForType,
  typesSharingSuffix,
  usesComponentFolders,
} from './getRegistryValuesBySuffix.js';
import { RegistryAccess } from './registry/registryAccess.js';
import { resolveManifestComponents } from './registry/resolveManifestComponents.js';
import { MetadataType } from './registry/types.js';
import { directoryOccupancy, isDecomposedDirOfType } from './sharedDirectories.js';

/**
 * What the manifest is resolved for. Decompose needs each component's XML file. Recompose also finds a
 * component by its decomposed directory alone, as a checkout that commits only the decomposed files
 * (decompose --postpurge) has no XML file to find.
 */
export type ManifestOperation = 'decompose' | 'recompose';

export type ManifestFilter = {
  // Maps metadata suffix to the set of absolute parent metadata xml file paths
  // resolved from the manifest against the local source.
  parentXmlsBySuffix: Map<string, Set<string>>;
  // Ordered list of suffixes discovered in the manifest.
  suffixes: string[];
  // Non-wildcard manifest members whose XML file was not found in local source.
  unresolvedComponents: Array<{ type: string; member: string }>;
  // Recompose only: suffixes the manifest lists with a wildcard. They have no entry in
  // parentXmlsBySuffix, so the whole type is recomposed, decomposed-only components included.
  wholeTypeSuffixes: Set<string>;
  // The package-directory index already built here to resolve manifest entries, covering every
  // parent type's directoryName found in the manifest. Callers (decomposeMetadataTypes.ts etc.)
  // reuse this directly in manifest mode instead of building a second, redundant one -- every
  // suffix that survives into `suffixes` above already has real, verified directories in here.
  directoryIndex: { index: Map<string, string[]>; ignorePath: string };
};

type GroupedMembers = {
  parentType: MetadataType;
  parentMembers: Set<string>;
  wildcard: boolean;
};

export async function parseManifest(
  manifestPath: string,
  ignoreDirs: string[] | undefined,
  repoRootOverride?: string,
  operation: ManifestOperation = 'decompose',
): Promise<ManifestFilter> {
  const { repoRoot } = repoRootOverride
    ? { repoRoot: repoRootOverride }
    : ((await getRepoRoot()) as { repoRoot: string });
  const absManifestPath = resolve(repoRoot, manifestPath);

  const registry = new RegistryAccess();
  const manifestContents = await readFile(absManifestPath, 'utf-8');
  const components = resolveManifestComponents(manifestContents, registry);

  // Group declared manifest entries by their effective parent metadata type.
  const byParentType = new Map<string, GroupedMembers>();
  for (const component of components) {
    const parentType = registry.getParentType(component.type.name) ?? component.type;
    const parentMember = component.fullName.split('.')[0];
    // Stryker disable next-line ConditionalExpression, StringLiteral -- whenever fullName === '*'
    // exactly, parentMember (= fullName.split('.')[0]) is provably also '*' ('*'.split('.')[0] is
    // '*'), so this disjunct can never independently change isWildcard's result below -- the
    // parentMember check already covers that case.
    const isFullNameWildcard = component.fullName === '*';
    const isWildcard = isFullNameWildcard || parentMember === '*';

    let entry = byParentType.get(parentType.name);
    if (!entry) {
      entry = { parentType, parentMembers: new Set<string>(), wildcard: false };
      byParentType.set(parentType.name, entry);
    }
    if (isWildcard) {
      entry.wildcard = true;
    } else {
      entry.parentMembers.add(parentMember);
    }
  }

  const parentXmlsBySuffix = new Map<string, Set<string>>();
  const orderedSuffixes: string[] = [];

  const groupedEntries = Array.from(byParentType.values());

  // Resolve every group's type directory in one shared walk instead of one full recursive walk
  // per parent type (mirrors buildPackageDirectoryIndex's use in getRegistryValuesBySuffix.ts for
  // the non-manifest path).
  const directoryNames = new Set(groupedEntries.map(({ parentType }) => `${parentType.directoryName}`));
  const directoryIndex = await buildPackageDirectoryIndex(directoryNames, ignoreDirs, repoRoot);
  const { index: directoryPathsByName } = directoryIndex;

  const resolvedPerGroup = await Promise.all(
    groupedEntries.map(async ({ parentType, parentMembers, wildcard }) => {
      const suffix = parentType.suffix;
      // Stryker disable next-line all
      /* v8 ignore next -- @preserve: parent metadata types always declare a suffix in SDR's registry. */
      if (!suffix) return undefined;
      // Key by the value that selects exactly this type downstream: its suffix, or its type name when
      // it loses a shared suffix (e.g. CustomSite's `site` resolves to SiteDotCom).
      const selector = selectorForType(parentType);

      /* v8 ignore next -- @preserve: `directoryNames` (built above from these same groups'
         directoryName values) always seeds every key buildPackageDirectoryIndex returns, so
         `.get()` here can never miss. */
      const typeDirs = directoryPathsByName.get(`${parentType.directoryName}`) ?? [];
      // Stryker disable next-line ConditionalExpression
      if (typeDirs.length === 0) {
        const unresolvedMembers = wildcard ? [] : [...parentMembers];
        return { suffix: selector, xmlPaths: new Set<string>(), unresolvedMembers, wholeType: false };
      }

      const xmlPaths = new Set<string>();
      const resolvedMembers = new Set<string>();
      // Stryker disable next-line ArrayDeclaration
      const resolveTasks: Array<Promise<void>> = [];

      // A recompose wildcard takes the whole type: suffix-mode recompose finds every decomposed directory.
      if (wildcard && operation === 'recompose') {
        return { suffix: selector, xmlPaths: new Set<string>(), unresolvedMembers: [], wholeType: true };
      }

      if (wildcard) {
        resolveTasks.push(
          ...typeDirs.map(async (typeDir) => {
            const found = await listParentXmlPaths(typeDir, parentType);
            for (const xmlPath of found) xmlPaths.add(xmlPath);
          }),
        );
      }

      for (const member of parentMembers) {
        resolveTasks.push(
          ...typeDirs.map(async (typeDir) => {
            const xmlPath = await resolveMemberXml(typeDir, parentType, member, operation);
            if (xmlPath) {
              xmlPaths.add(xmlPath);
              resolvedMembers.add(member);
            }
          }),
        );
      }

      await Promise.all(resolveTasks);

      const unresolvedMembers = [...parentMembers].filter((m) => !resolvedMembers.has(m));
      return { suffix: selector, xmlPaths, unresolvedMembers, wholeType: false };
    }),
  );

  const unresolvedComponents: Array<{ type: string; member: string }> = [];
  const wholeTypeSuffixes = new Set<string>();

  for (const entry of resolvedPerGroup) {
    // Stryker disable next-line ConditionalExpression
    /* v8 ignore next -- @preserve: undefined only reachable via the suffix-less branch already ignored above. */
    if (!entry) continue;
    const { suffix, xmlPaths, unresolvedMembers, wholeType } = entry;

    for (const member of unresolvedMembers) {
      unresolvedComponents.push({ type: suffix, member });
    }

    if (wholeType) {
      wholeTypeSuffixes.add(suffix);
      orderedSuffixes.push(suffix);
      continue;
    }

    if (xmlPaths.size === 0) continue;

    // Groups are per parent type and each type has its own selector, so keys never collide: two types
    // sharing a suffix (AppointmentAssignmentPolicy / AppointmentSchedulingPolicy on `policy`) stay apart.
    parentXmlsBySuffix.set(suffix, xmlPaths);
    orderedSuffixes.push(suffix);
  }

  return { parentXmlsBySuffix, suffixes: orderedSuffixes, unresolvedComponents, wholeTypeSuffixes, directoryIndex };
}

/**
 * Resolve the effective list of metadata suffixes to process for a decompose/recompose run,
 * combining the `--manifest` and `--metadata-type` inputs (manifest suffixes are filtered down
 * to the requested types when both are given), then normalizing the deprecated `botVersion`
 * suffix to `bot`. Shared by `decomposeMetadataTypes` and `recomposeMetadataTypes`.
 */
export async function resolveEffectiveMetadataTypes(
  metadataTypes: string[] | undefined,
  manifest: string | undefined,
  ignoreDirs: string[] | undefined,
  repoRoot: string | undefined,
  log: (message: string) => void,
  operation: ManifestOperation = 'decompose',
): Promise<{ manifestFilter: ManifestFilter | undefined; effectiveTypes: string[] }> {
  let manifestFilter: ManifestFilter | undefined;
  let effectiveTypes: string[];
  // Redirect before the manifest filter so `-m assignmentRule` still matches a manifest's `assignmentRules`.
  const requestedTypes = metadataTypes && redirectInFileChildSuffixes(metadataTypes, log);
  for (const type of requestedTypes ?? []) warnIfSharedSuffix(type, log);

  if (manifest) {
    manifestFilter = await parseManifest(manifest, ignoreDirs, repoRoot, operation);
    for (const { type, member } of manifestFilter.unresolvedComponents) {
      log(`Warning: manifest component ${type}:${member} not found in local source; skipping.`);
    }
    // Stryker disable next-line ConditionalExpression, EqualityOperator
    if (requestedTypes && requestedTypes.length > 0) {
      const manifestTypes = new Set(manifestFilter.suffixes);
      effectiveTypes = requestedTypes.filter((type) => manifestTypes.has(type));
    } else {
      effectiveTypes = manifestFilter.suffixes;
    }
  } else {
    if (!requestedTypes || requestedTypes.length === 0) {
      throw Error('Either --metadata-type or --manifest must be provided.');
    }
    effectiveTypes = requestedTypes;
  }

  const isBotVersion = (t: string): boolean => t === 'botVersion' || t === 'BotVersion';
  if (effectiveTypes.some(isBotVersion)) {
    log('Warning: `botVersion` suffix is not supported; automatically using `bot` instead.');
    effectiveTypes = [...new Set(effectiveTypes.map((t) => (isBotVersion(t) ? 'bot' : t)))];
  }

  return { manifestFilter, effectiveTypes };
}

/**
 * Several registry types can share one suffix (e.g. `site`: SiteDotCom and CustomSite), and the suffix
 * only ever resolves to one of them. Say which, and how to pick the others by type name.
 */
function warnIfSharedSuffix(metadataType: string, log: (message: string) => void): void {
  const shared = typesSharingSuffix(metadataType);
  if (!shared) return;
  const all = [shared.selected, ...shared.others].join(', ');
  log(
    `Warning: \`${metadataType}\` is the suffix of ${all}; using ${shared.selected}. ` +
      `Pass a type name (e.g. \`-m ${shared.others[0]}\`) to select another.`,
  );
}

/**
 * Child types stored inside their parent's file (e.g. `assignmentRule`, `sharingCriteriaRule`,
 * `workflowAlert`) have no files of their own, so process the parent instead. Without this, the child
 * suffix resolves to its own registry entry and either decomposes the parent under the child's
 * suffix (wrong `.forceignore` entries) or fails with "No directories named ...".
 */
function redirectInFileChildSuffixes(metadataTypes: string[], log: (message: string) => void): string[] {
  const redirected = metadataTypes.map((type) => {
    const parent = parentForInFileChildSuffix(type);
    if (!parent) return type;
    log(
      `Warning: \`${type}\` (${parent.childName}) is processed through its parent ${parent.parentName}; automatically using \`${parent.parentSuffix}\` instead.`,
    );
    return parent.parentSuffix;
  });
  return [...new Set(redirected)];
}

async function resolveMemberXml(
  typeDir: string,
  parentType: MetadataType,
  member: string,
  operation: ManifestOperation,
): Promise<string | undefined> {
  const xmlPath = await findMemberXml(typeDir, parentType, member);
  if (xmlPath || operation !== 'recompose') return xmlPath;
  return findDecomposedMember(typeDir, parentType, member);
}

async function findMemberXml(typeDir: string, parentType: MetadataType, member: string): Promise<string | undefined> {
  const { suffix, folderType } = parentType;
  // Stryker disable next-line all
  /* v8 ignore next -- @preserve: types reaching this point always have a suffix. */
  if (!suffix) return undefined;

  // Labels type has a single file regardless of member name, under any `<name>.labels-meta.xml`
  // (the registry ignores its parsed fullName).
  if (parentType.name === 'CustomLabels') {
    const metaEnding = `.${suffix}-meta.xml`;
    const labelsFile = (await readdir(typeDir).catch(() => [] as string[])).find((name) => name.endsWith(metaEnding));
    /* istanbul ignore next -- @preserve: labels file absence implies a broken labels directory */
    return labelsFile ? resolve(typeDir, labelsFile) : undefined;
  }

  // Stryker disable next-line ConditionalExpression, BlockStatement
  if (folderType) {
    // Folder-scoped types (e.g. Report, Dashboard, EmailTemplate, Document).
    // Member is of the form `<folder>/<name>`; file is `<typeDir>/<folder>/<name>.<suffix>-meta.xml`.
    const candidate = join(typeDir, `${member}.${suffix}-meta.xml`);
    return (await exists(candidate)) ? resolve(candidate) : undefined;
  }

  if (usesComponentFolders(parentType)) {
    const candidate = join(typeDir, member, `${member}.${suffix}-meta.xml`);
    return (await exists(candidate)) ? resolve(candidate) : undefined;
  }

  const candidate = join(typeDir, `${member}.${suffix}-meta.xml`);
  return (await exists(candidate)) ? resolve(candidate) : undefined;
}

/**
 * Recompose only: a member whose XML file is missing but whose decomposed files are there (decompose
 * --postpurge removed the XML file). Returns the path recompose rebuilds the XML file at, which is what
 * recomposeFromManifest derives the decomposed directory from.
 */
async function findDecomposedMember(
  typeDir: string,
  parentType: MetadataType,
  member: string,
): Promise<string | undefined> {
  const { suffix, folderType } = parentType;
  // Stryker disable next-line all
  /* v8 ignore next -- @preserve: types reaching this point always have a suffix. */
  if (!suffix) return undefined;

  // Labels decompose into flat label files in the labels directory itself.
  if (parentType.name === 'CustomLabels') {
    const files = await readdir(typeDir).catch(() => [] as string[]);
    return files.some(isLabelShard) ? resolve(typeDir, await readLabelsFileName(typeDir)) : undefined;
  }

  const componentDir = join(typeDir, member);
  if (!(await isDirectory(componentDir))) return undefined;

  // A component folder (e.g. bots/<Bot>/) belongs to its member: recompose rebuilds what it holds.
  if (usesComponentFolders(parentType) && !folderType) {
    return resolve(componentDir, `${member}.${suffix}-meta.xml`);
  }

  // `<typeDir>/<member>/` (or `<typeDir>/<folder>/<name>/`) must be this type's decomposed directory:
  // another type sharing the directory, or a folder that isn't metadata, is not this member.
  const { others } = directoryOccupancy(`${parentType.directoryName}`, suffix);
  const owned = await isDecomposedDirOfType(componentDir, suffix, parentType.name, { shared: others.length > 0 }).catch(
    () => false,
  );
  return owned ? resolve(`${componentDir}.${suffix}-meta.xml`) : undefined;
}

async function listParentXmlPaths(typeDir: string, parentType: MetadataType): Promise<string[]> {
  const { suffix } = parentType;
  // Stryker disable next-line all
  /* v8 ignore next -- @preserve: types reaching this point always have a suffix. */
  if (!suffix) return [];

  const metaEnding = `.${suffix}-meta.xml`;

  if (usesComponentFolders(parentType)) {
    const entries = await readdir(typeDir, { withFileTypes: true });
    const results = await Promise.all(
      // Stryker disable next-line MethodExpression -- defensive guard, not provably killable: a
      // filesystem can't have a file and a directory sharing the same name under the same parent,
      // so `join(typeDir, entry.name, ...)` can never resolve to a real file for a non-directory
      // entry regardless of this filter -- exists() below would reject it either way.
      entries
        .filter((entry) => entry.isDirectory())
        .map(async (entry) => {
          const candidate = join(typeDir, entry.name, `${entry.name}${metaEnding}`);
          return (await exists(candidate)) ? resolve(candidate) : undefined;
        }),
    );
    return results.filter((found): found is string => found !== undefined);
  }

  // Note: folder-typed parents (Report/Dashboard/EmailTemplate/Document) are not reachable here
  // because manifest wildcards for those types resolve to their corresponding *Folder type,
  // which carries no folderType property. Specific members of folder-typed parents are resolved
  // via resolveMemberXml below.
  const entries = await readdir(typeDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(metaEnding))
    .map((entry) => resolve(join(typeDir, entry.name)));
}

async function isDirectory(path: string): Promise<boolean> {
  return (await stat(path).catch(() => undefined))?.isDirectory() ?? false;
}

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
    // Stryker disable next-line BlockStatement
  } catch {
    return false;
  }
}
