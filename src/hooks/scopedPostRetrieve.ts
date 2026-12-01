'use strict';

import { Command, Config, Hook } from '@oclif/core';

import { decomposeMetadataTypes } from '../core/decomposeMetadataTypes.js';
import {
  buildDecomposeOptions,
  commandManifest,
  hookLogger,
  loadHookConfig,
  markHardisRetrieveDecomposed,
} from './shared/hookConfig.js';

// Local stand-in for SDR's ScopedPostRetrieve -- only the field the hook actually reads.
type RetrieveHookResult = {
  retrieveResult: {
    response: {
      status?: string;
    };
  };
};

// Lives here rather than in helpers/types.ts so the shared types stay free of oclif imports.
type PostRetrieveHookOptions = {
  Command: Command;
  argv: string[];
  commandId: string;
  result?: RetrieveHookResult;
  config: Config;
};

type HookFunction = (this: Hook.Context, options: PostRetrieveHookOptions) => Promise<void>;

export const scopedPostRetrieve: HookFunction = async function (options) {
  if (!options.result?.retrieveResult.response.status) {
    return;
  }
  const loaded = await loadHookConfig();
  if (!loaded) {
    return;
  }
  const { configFile } = loaded;

  if (configFile.skipPostRetrieveHook) {
    return;
  }

  const decomposeOptions = buildDecomposeOptions(configFile, hookLogger(this, options.argv));
  if (!decomposeOptions) return;

  // A retrieve run with its own manifest (sfdx-hardis generates one for several of its retrieves) only
  // decomposes what that manifest names, in place of the config's manifest. metadataSuffixes still
  // narrows it, as it narrows the config's manifest. Checked after the config's own scope, so a config
  // that names neither types nor a manifest stays a no-op.
  decomposeOptions.manifest = commandManifest(options.argv) ?? decomposeOptions.manifest;

  await decomposeMetadataTypes(decomposeOptions);
  // When hardis:source:retrieve started this command, tell its retrieve-done hook the decompose is done.
  await markHardisRetrieveDecomposed();
};
