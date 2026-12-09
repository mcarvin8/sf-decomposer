'use strict';

import { Command, Config, Hook } from '@oclif/core';

import { decomposeMetadataTypes } from '../core/decomposeMetadataTypes.js';
import {
  buildDecomposeOptions,
  commandManifest,
  hookLogger,
  loadHookConfig,
  markHardisRetrieveDecomposed,
  type RetrievedFileResponse,
  retrievedComponents,
  writeTempManifest,
} from './shared/hookConfig.js';

// Local stand-in for SDR's ScopedPostRetrieve -- only the fields the hook actually reads.
type RetrieveHookResult = {
  retrieveResult: {
    response: {
      status?: string;
    };
    getFileResponses?: () => RetrievedFileResponse[];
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

  // Decompose only what the retrieve wrote, in place of the config's manifest, still narrowed by
  // metadataSuffixes: SDR's file responses list it, whatever selected it (-x, -m, --source-dir, source
  // tracking). Without them, fall back to the retrieve command's own manifest, then the config's scope.
  // Checked after the config's own scope, so a config that names neither types nor a manifest stays a
  // no-op.
  const fileResponses = options.result.retrieveResult.getFileResponses?.();
  if (!fileResponses) {
    decomposeOptions.manifest = commandManifest(options.argv) ?? decomposeOptions.manifest;
    await decomposeMetadataTypes(decomposeOptions);
  } else {
    const components = retrievedComponents(fileResponses);
    if (components.size > 0) {
      const manifest = await writeTempManifest(components);
      try {
        decomposeOptions.manifest = manifest.path;
        await decomposeMetadataTypes(decomposeOptions);
      } finally {
        await manifest.remove();
      }
    }
  }
  // When hardis:source:retrieve started this command, tell its retrieve-done hook the retrieve is handled.
  await markHardisRetrieveDecomposed();
};
