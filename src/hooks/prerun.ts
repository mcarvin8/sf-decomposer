'use strict';

import { Hook } from '@oclif/core';

import { recomposeMetadataTypes } from '../core/recomposeMetadataTypes.js';
import {
  buildRecomposeOptions,
  commandManifest,
  HARDIS_RECOMPOSED_ENV,
  HARDIS_RETRIEVE_COMMAND,
  HARDIS_RETRIEVE_MARKER_ENV,
  hookLogger,
  loadHookConfig,
  newHardisRetrieveMarker,
} from './shared/hookConfig.js';

export const prerun: Hook<'prerun'> = async function (options) {
  if (options.Command.id === HARDIS_RETRIEVE_COMMAND) {
    // Before sfdx-hardis starts its retrieve child process: hand it the dedupe marker path.
    const loaded = await loadHookConfig();
    if (loaded?.configFile.sfdxHardis) {
      process.env[HARDIS_RETRIEVE_MARKER_ENV] = newHardisRetrieveMarker();
    }
    return;
  }

  if (!['project:deploy:validate', 'project:deploy:start'].includes(options.Command.id)) {
    return;
  }

  const loaded = await loadHookConfig();
  if (!loaded) {
    return;
  }
  const { repoRoot, configFile } = loaded;

  if (configFile.skipPrerunHook) {
    return;
  }

  // sfdx-hardis already recomposed this repo in its validation-start/deployment-start hook, before it
  // started this deploy as a child process.
  if (process.env[HARDIS_RECOMPOSED_ENV] === repoRoot) {
    return;
  }

  const recomposeOptions = buildRecomposeOptions(configFile, hookLogger(this, options.argv));
  if (!recomposeOptions) return;

  // A deploy run with its own manifest only recomposes what that manifest deploys, in place of the
  // config's manifest, still narrowed by metadataSuffixes, like the post-retrieve hook. Checked after
  // the config's own scope, so a config that names neither types nor a manifest stays a no-op.
  recomposeOptions.manifest = commandManifest(options.argv) ?? recomposeOptions.manifest;

  await recomposeMetadataTypes(recomposeOptions);
};
