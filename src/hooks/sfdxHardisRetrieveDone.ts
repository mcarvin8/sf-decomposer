'use strict';

import type { Hook } from '@oclif/core';
import type { SfdxHardisEventHookOptions, SfdxHardisRetrieveEvent } from 'sfdx-hardis/plugin-api';

import { decomposeMetadataTypes } from '../core/decomposeMetadataTypes.js';
import { buildDecomposeOptions, hookLogger, loadHookConfig, takeHardisRetrieveMarker } from './shared/hookConfig.js';

type HookFunction = (this: Hook.Context, options: SfdxHardisEventHookOptions<SfdxHardisRetrieveEvent>) => Promise<void>;

/**
 * Runs on sfdx-hardis:retrieve-done, sent by hardis:source:retrieve once its retrieve child process is over.
 *
 * That child is `sfdx force:source:retrieve` today (it needs @salesforce/plugin-source), which fires no
 * post-retrieve hook, so this is the only decompose the retrieve gets. If sfdx-hardis moves it to
 * `sf project retrieve start`, the child's post-retrieve hook decomposes and leaves the marker the prerun
 * hook set up, and this hook skips. See HARDIS_RETRIEVE_MARKER_ENV.
 *
 * Runs after a failed retrieve too, like the post-retrieve hook: a partly failed retrieve still writes files.
 */
export const sfdxHardisRetrieveDone: HookFunction = async function (options) {
  if (await takeHardisRetrieveMarker()) {
    return;
  }

  const loaded = await loadHookConfig();
  if (!loaded) {
    return;
  }
  const { configFile } = loaded;

  if (!configFile.sfdxHardis) {
    return;
  }

  const log = hookLogger(this, process.argv);
  const decomposeOptions = buildDecomposeOptions(configFile, log);
  if (!decomposeOptions) return;

  // The retrieve's --manifest (an absolute path in the event) scopes the decompose, in place of the config's.
  decomposeOptions.manifest = options.data.manifest ?? decomposeOptions.manifest;

  log(`Decomposing metadata after the sfdx-hardis retrieve (${options.commandId}, ${options.data.status}).`);
  await decomposeMetadataTypes(decomposeOptions);
};
