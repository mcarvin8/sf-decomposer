'use strict';

import { resolve } from 'node:path';
import type { Hook } from '@oclif/core';
import type { SfdxHardisEventHookOptions, SfdxHardisTestSelectionEvent } from 'sfdx-hardis/plugin-api';

import { recomposeMetadataTypes } from '../core/recomposeMetadataTypes.js';
import { buildRecomposeOptions, HARDIS_RECOMPOSED_ENV, hookLogger, loadHookConfig } from './shared/hookConfig.js';

type HookFunction = (
  this: Hook.Context,
  options: SfdxHardisEventHookOptions<SfdxHardisTestSelectionEvent>,
) => Promise<void>;

/**
 * Runs on sfdx-hardis:test-selection, which hardis:project:deploy:smart sends once the package.xml to
 * deploy is final (delta, dependencies and Flow deletions applied) and before anything reads the local
 * sources: the replacement rules and the deployments run after it. Recomposes only what that package.xml
 * deploys, in place of the config's manifest, still narrowed by metadataSuffixes. The start hook leaves
 * deploy:smart to this one.
 *
 * Writes no test selection file, so sfdx-hardis keeps its own test selection.
 */
export const sfdxHardisTestSelection: HookFunction = async function (options) {
  const loaded = await loadHookConfig();
  if (!loaded) {
    return;
  }
  const { repoRoot, configFile } = loaded;

  if (!configFile.sfdxHardis) {
    return;
  }

  const log = hookLogger(this, process.argv);
  const recomposeOptions = buildRecomposeOptions(configFile, log);
  if (!recomposeOptions) return;

  recomposeOptions.manifest = resolve(options.data.packageXmlFile);

  log(
    `Recomposing the metadata in ${recomposeOptions.manifest} before the sfdx-hardis ${options.data.checkOnly ? 'validation' : 'deployment'} (${options.commandId}${options.data.delta ? ', delta' : ''}).`,
  );
  await recomposeMetadataTypes(recomposeOptions);
  process.env[HARDIS_RECOMPOSED_ENV] = repoRoot;
};
