import { existsSync, readFileSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import type { Hook } from '@oclif/core';
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from 'vitest';

const { recomposeSpy, decomposeSpy } = vi.hoisted(() => ({
  recomposeSpy: vi.fn(async (_options: unknown) => undefined),
  decomposeSpy: vi.fn(async (_options: unknown) => undefined),
}));
vi.mock('../../src/core/recomposeMetadataTypes.js', () => ({ recomposeMetadataTypes: recomposeSpy }));
vi.mock('../../src/core/decomposeMetadataTypes.js', () => ({ decomposeMetadataTypes: decomposeSpy }));

import { HOOK_CONFIG_JSON } from '../../src/helpers/constants.js';
import type { ConfigFile } from '../../src/helpers/types.js';
import { prerun } from '../../src/hooks/prerun.js';
import { scopedPostRetrieve } from '../../src/hooks/scopedPostRetrieve.js';
import { sfdxHardisRetrieveDone } from '../../src/hooks/sfdxHardisRetrieveDone.js';
import { sfdxHardisStart } from '../../src/hooks/sfdxHardisStart.js';
import { sfdxHardisTestSelection } from '../../src/hooks/sfdxHardisTestSelection.js';
import {
  buildRecomposeOptions,
  commandManifest,
  HARDIS_RECOMPOSED_ENV,
  HARDIS_RETRIEVE_MARKER_ENV,
  isJsonOutput,
  manifestXml,
  type RetrievedFileResponse,
  retrievedComponents,
} from '../../src/hooks/shared/hookConfig.js';

const logs: string[] = [];
const context = { log: (msg: string) => logs.push(msg) } as unknown as Hook.Context;

function runPrerun(commandId: string, argv: string[] = []): Promise<unknown> {
  // biome-ignore lint/suspicious/noExplicitAny: oclif's prerun options carry far more than the hook reads.
  return prerun.call(context, { Command: { id: commandId }, argv } as any);
}

function runHardisStart(checkOnly: boolean, commandId = 'hardis:project:deploy:start'): Promise<void> {
  return sfdxHardisStart.call(context, {
    payloadVersion: 1,
    event: checkOnly ? 'sfdx-hardis:validation-start' : 'sfdx-hardis:deployment-start',
    commandId,
    reportDir: 'hardis-report',
    currentBranch: null,
    pullRequest: null,
    org: { username: null },
    data: { checkOnly },
    // biome-ignore lint/suspicious/noExplicitAny: the oclif Config is never read by the hook.
    config: {} as any,
  });
}

function runPostRetrieve(status?: string, argv: string[] = [], fileResponses?: RetrievedFileResponse[]): Promise<void> {
  const retrieveResult = {
    response: { status },
    ...(fileResponses ? { getFileResponses: () => fileResponses } : {}),
  };
  // biome-ignore lint/suspicious/noExplicitAny: the hook reads only argv and the retrieve result.
  return scopedPostRetrieve.call(context, { argv, result: { retrieveResult } } as any);
}

function runHardisRetrieveDone(status: 'success' | 'failed', manifest: string | null = null): Promise<void> {
  return sfdxHardisRetrieveDone.call(context, {
    payloadVersion: 1,
    event: 'sfdx-hardis:retrieve-done',
    commandId: 'hardis:source:retrieve',
    reportDir: 'hardis-report',
    currentBranch: null,
    pullRequest: null,
    org: { username: null },
    data: { status, manifest, metadata: [], sourcePaths: [], packageNames: [] },
    // biome-ignore lint/suspicious/noExplicitAny: the oclif Config is never read by the hook.
    config: {} as any,
  });
}

function runHardisTestSelection(packageXmlFile: string, checkOnly = true, delta = true): Promise<void> {
  return sfdxHardisTestSelection.call(context, {
    payloadVersion: 1,
    event: 'sfdx-hardis:test-selection',
    commandId: 'hardis:project:deploy:smart',
    reportDir: 'hardis-report',
    currentBranch: null,
    pullRequest: null,
    org: { username: null },
    data: { checkOnly, packageXmlFile, delta, testLevel: 'RunLocalTests', testClasses: [], selectionFile: 'unused' },
    // biome-ignore lint/suspicious/noExplicitAny: the oclif Config is never read by the hook.
    config: {} as any,
  });
}

describe('hooks', () => {
  let repo: string;
  let cwdSpy: MockInstance<typeof process.cwd>;

  async function writeConfig(config: Partial<ConfigFile>): Promise<void> {
    await writeFile(join(repo, HOOK_CONFIG_JSON), JSON.stringify(config));
  }

  beforeEach(async () => {
    repo = await mkdtemp(join(tmpdir(), 'sfd-hooks-'));
    await writeFile(join(repo, 'sfdx-project.json'), '{"packageDirectories":[{"path":"force-app"}]}');
    // Not process.chdir(): Stryker runs the tests in worker threads, which don't support it.
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(repo);
    delete process.env[HARDIS_RECOMPOSED_ENV];
    logs.length = 0;
  });

  afterEach(async () => {
    cwdSpy.mockRestore();
    delete process.env[HARDIS_RECOMPOSED_ENV];
    await rm(repo, { recursive: true, force: true });
  });

  describe('prerun', () => {
    it('ignores commands other than deploy start/validate', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPrerun('project:retrieve:start');
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing without a config file', async () => {
      await runPrerun('project:deploy:start');
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('recomposes the configured types', async () => {
      await writeConfig({ metadataSuffixes: 'flow, permissionset', postPurge: true });
      await runPrerun('project:deploy:validate');
      expect(recomposeSpy).toHaveBeenCalledOnce();
      expect(recomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: ['flow', 'permissionset'],
        postpurge: true,
      });
    });

    it('honors skipPrerunHook', async () => {
      await writeConfig({ metadataSuffixes: 'flow', skipPrerunHook: true });
      await runPrerun('project:deploy:start');
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it("scopes to the deploy command's manifest, resolved against its working directory", async () => {
      await writeConfig({ metadataSuffixes: 'flow,permissionset', manifest: 'manifest/package.xml' });
      await runPrerun('project:deploy:validate', ['-x', 'manifest/delta.xml', '-l', 'RunLocalTests']);
      expect(recomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: ['flow', 'permissionset'],
        manifest: resolve(repo, 'manifest/delta.xml'),
      });
    });

    it("keeps the config's manifest when the deploy command has none", async () => {
      await writeConfig({ manifest: 'manifest/package.xml' });
      await runPrerun('project:deploy:start', ['--source-dir', 'force-app']);
      expect(recomposeSpy.mock.calls[0][0]).toMatchObject({ manifest: 'manifest/package.xml' });
    });

    it("stays a no-op for a config with no scope, even with the deploy command's manifest", async () => {
      await writeConfig({});
      await runPrerun('project:deploy:start', ['--manifest', 'manifest/package.xml']);
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('skips when sfdx-hardis already recomposed this repo', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      process.env[HARDIS_RECOMPOSED_ENV] = repo;
      await runPrerun('project:deploy:start');
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('still recomposes when the marker names another repo', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      process.env[HARDIS_RECOMPOSED_ENV] = join(repo, 'elsewhere');
      await runPrerun('project:deploy:start');
      expect(recomposeSpy).toHaveBeenCalledOnce();
    });
  });

  describe('sfdx-hardis start events', () => {
    it('does nothing without a config file', async () => {
      await runHardisStart(false);
      expect(recomposeSpy).not.toHaveBeenCalled();
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });

    it('does nothing unless sfdxHardis is true', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runHardisStart(false);
      expect(recomposeSpy).not.toHaveBeenCalled();
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });

    it('does nothing when the config names no types or manifest', async () => {
      await writeConfig({ sfdxHardis: true });
      await runHardisStart(true);
      expect(recomposeSpy).not.toHaveBeenCalled();
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });

    it('recomposes once across the hardis event and the child deploy prerun', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runHardisStart(true);
      expect(recomposeSpy).toHaveBeenCalledOnce();
      expect(logs.some((msg) => msg.includes('sfdx-hardis validation'))).toBe(true);
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBe(repo);

      await runPrerun('project:deploy:validate');
      expect(recomposeSpy).toHaveBeenCalledOnce();
    });

    it('logs a deployment for deployment-start', async () => {
      await writeConfig({ manifest: 'manifest/package.xml', sfdxHardis: true });
      await runHardisStart(false);
      expect(recomposeSpy.mock.calls[0][0]).toMatchObject({ manifest: 'manifest/package.xml' });
      expect(logs.some((msg) => msg.includes('sfdx-hardis deployment'))).toBe(true);
    });

    it('leaves the marker unset when the recompose fails, so the deploy prerun retries', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      recomposeSpy.mockRejectedValueOnce(new Error('boom'));
      await expect(runHardisStart(false)).rejects.toThrow('boom');
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });
  });

  describe('sfdx-hardis deploy:smart test-selection', () => {
    it('the start hook leaves deploy:smart to test-selection', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runHardisStart(false, 'hardis:project:deploy:smart');
      expect(recomposeSpy).not.toHaveBeenCalled();
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });

    it('does nothing without a config file', async () => {
      await runHardisTestSelection(join(repo, 'delta.xml'));
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing unless sfdxHardis is true', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runHardisTestSelection(join(repo, 'delta.xml'));
      expect(recomposeSpy).not.toHaveBeenCalled();
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });

    it('does nothing when the config names no types or manifest', async () => {
      await writeConfig({ sfdxHardis: true });
      await runHardisTestSelection(join(repo, 'delta.xml'));
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it("recomposes only the final package.xml, in place of the config's manifest", async () => {
      await writeConfig({ metadataSuffixes: 'flow', manifest: 'manifest/package.xml', sfdxHardis: true });
      const delta = join(repo, 'tmp', 'package-delta.xml');
      await runHardisTestSelection(delta);
      expect(recomposeSpy).toHaveBeenCalledOnce();
      expect(recomposeSpy.mock.calls[0][0]).toMatchObject({ metadataTypes: ['flow'], manifest: delta });
      expect(logs.some((msg) => msg.includes('sfdx-hardis validation') && msg.includes('delta'))).toBe(true);
    });

    it('recomposes once across deploy:smart and its child deploy prerun', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runHardisStart(false, 'hardis:project:deploy:smart');
      await runHardisTestSelection(join(repo, 'package.xml'), false, false);
      expect(recomposeSpy).toHaveBeenCalledOnce();
      expect(logs.some((msg) => msg.includes('sfdx-hardis deployment') && !msg.includes('delta'))).toBe(true);
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBe(repo);

      await runPrerun('project:deploy:start', ['--manifest', join(repo, 'package.xml')]);
      expect(recomposeSpy).toHaveBeenCalledOnce();
    });

    it('leaves the marker unset when the recompose fails, so the deploy prerun retries', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      recomposeSpy.mockRejectedValueOnce(new Error('boom'));
      await expect(runHardisTestSelection(join(repo, 'package.xml'))).rejects.toThrow('boom');
      expect(process.env[HARDIS_RECOMPOSED_ENV]).toBeUndefined();
    });
  });

  describe('scopedPostRetrieve', () => {
    it('ignores a retrieve without a status', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPostRetrieve(undefined);
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing without a config file', async () => {
      await runPostRetrieve('Succeeded');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('decomposes with the config settings', async () => {
      await writeConfig({
        metadataSuffixes: 'flow',
        prePurge: true,
        decomposedFormat: 'yaml',
        strategy: 'grouped-by-tag',
        decomposeNestedPermissions: true,
        updateForceignore: true,
        updateGitattributes: true,
      });
      await runPostRetrieve('Succeeded');
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: ['flow'],
        prepurge: true,
        postpurge: false,
        format: 'yaml',
        strategy: 'grouped-by-tag',
        decomposeNestedPerms: true,
        updateForceignore: true,
        updateGitattributes: true,
      });
    });

    it('uses the defaults for unset settings', async () => {
      await writeConfig({ manifest: 'manifest/package.xml' });
      await runPostRetrieve('Succeeded');
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: undefined,
        manifest: 'manifest/package.xml',
        prepurge: false,
        format: 'xml',
        strategy: 'unique-id',
        decomposeNestedPerms: false,
        updateForceignore: false,
        updateGitattributes: false,
      });
    });

    it('honors skipPostRetrieveHook', async () => {
      await writeConfig({ metadataSuffixes: 'flow', skipPostRetrieveHook: true });
      await runPostRetrieve('Succeeded');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing when the config names no types or manifest', async () => {
      await writeConfig({});
      await runPostRetrieve('Succeeded');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it("scopes to the retrieve command's manifest, resolved against its working directory", async () => {
      await writeConfig({ metadataSuffixes: 'flow,permissionset' });
      await runPostRetrieve('Succeeded', ['-x', 'manifest/retrieved.xml', '-o', 'myOrg']);
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: ['flow', 'permissionset'],
        manifest: resolve(repo, 'manifest/retrieved.xml'),
      });
    });

    it("prefers the command's manifest over the config's", async () => {
      await writeConfig({ manifest: 'manifest/package.xml' });
      await runPostRetrieve('Succeeded', ['--manifest', join(repo, 'tmp', 'generated.xml')]);
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({ manifest: join(repo, 'tmp', 'generated.xml') });
    });

    it("keeps the config's manifest when the command has none", async () => {
      await writeConfig({ manifest: 'manifest/package.xml' });
      await runPostRetrieve('Succeeded', ['-m', 'Flow:MyFlow']);
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({ manifest: 'manifest/package.xml' });
    });

    it("stays a no-op for a config with no scope, even with the command's manifest", async () => {
      await writeConfig({});
      await runPostRetrieve('Succeeded', ['-x', 'manifest/package.xml']);
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('decomposes only what the retrieve wrote, from its file responses', async () => {
      await writeConfig({ metadataSuffixes: 'labels,permissionset', manifest: 'manifest/package.xml' });
      let manifestPath = '';
      let manifestBody = '';
      decomposeSpy.mockImplementationOnce(async (options: unknown) => {
        manifestPath = (options as { manifest: string }).manifest;
        manifestBody = readFileSync(manifestPath, 'utf-8');
      });
      await runPostRetrieve(
        'Succeeded',
        ['-m', 'PermissionSet:HR_Admin', '-x', 'manifest/ignored.xml'],
        [
          { fullName: 'HR_Admin', type: 'PermissionSet', state: 'Changed' },
          { fullName: 'HR_Admin', type: 'PermissionSet', state: 'Changed' },
          { fullName: 'CustomLabels', type: 'CustomLabels', state: 'Created' },
          { fullName: 'Broken', type: 'PermissionSet', state: 'Failed' },
        ],
      );
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({ metadataTypes: ['labels', 'permissionset'] });
      expect(manifestBody).toContain('<members>HR_Admin</members>\n    <name>PermissionSet</name>');
      expect(manifestBody).toContain('<members>CustomLabels</members>\n    <name>CustomLabels</name>');
      expect(manifestBody).not.toContain('Broken');
      expect(existsSync(manifestPath)).toBe(false);
    });

    it('removes the temp manifest when the decompose fails', async () => {
      await writeConfig({ metadataSuffixes: 'permissionset' });
      let manifestPath = '';
      decomposeSpy.mockImplementationOnce(async (options: unknown) => {
        manifestPath = (options as { manifest: string }).manifest;
        throw new Error('boom');
      });
      await expect(
        runPostRetrieve('Succeeded', [], [{ fullName: 'HR_Admin', type: 'PermissionSet', state: 'Created' }]),
      ).rejects.toThrow('boom');
      expect(manifestPath).not.toBe('');
      expect(existsSync(manifestPath)).toBe(false);
    });

    it('decomposes nothing when the retrieve wrote nothing', async () => {
      await writeConfig({ metadataSuffixes: 'permissionset' });
      await runPostRetrieve('Failed', [], [{ fullName: 'HR_Admin', type: 'PermissionSet', state: 'Failed' }]);
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('still tells an sfdx-hardis retrieve it handled the retrieve when it wrote nothing', async () => {
      await writeConfig({ metadataSuffixes: 'permissionset', sfdxHardis: true });
      await runPrerun('hardis:source:retrieve');
      const marker = process.env[HARDIS_RETRIEVE_MARKER_ENV] as string;
      try {
        await runPostRetrieve('Succeeded', [], []);
        expect(existsSync(marker)).toBe(true);
      } finally {
        await rm(marker, { force: true });
        delete process.env[HARDIS_RETRIEVE_MARKER_ENV];
      }
    });
  });

  describe('retrieved components manifest', () => {
    it('keeps created and changed components, once each', () => {
      const components = retrievedComponents([
        { fullName: 'A', type: 'Flow', state: 'Created' },
        { fullName: 'A', type: 'Flow', state: 'Changed' },
        { fullName: 'B', type: 'Flow', state: 'Unchanged' },
        { fullName: 'C', type: 'Flow', state: 'Deleted' },
        { fullName: 'D', type: 'Flow', state: 'Failed' },
        { fullName: '', type: '', state: 'Failed' },
        { fullName: 'E' },
      ]);
      expect(components).toEqual(new Map([['Flow', new Set(['A', 'B'])]]));
    });

    it('writes a sorted, escaped package.xml', () => {
      const xml = manifestXml(
        new Map([
          ['Workflow', new Set(['Case'])],
          ['CustomLabels', new Set(['CustomLabels'])],
          ['Flow', new Set(['Z_Flow', 'A&B<Flow>'])],
        ]),
      );
      expect(xml).toBe(
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<Package xmlns="http://soap.sforce.com/2006/04/metadata">',
          '  <types>',
          '    <members>CustomLabels</members>',
          '    <name>CustomLabels</name>',
          '  </types>',
          '  <types>',
          '    <members>A&amp;B&lt;Flow&gt;</members>',
          '    <members>Z_Flow</members>',
          '    <name>Flow</name>',
          '  </types>',
          '  <types>',
          '    <members>Case</members>',
          '    <name>Workflow</name>',
          '  </types>',
          '</Package>',
          '',
        ].join('\n'),
      );
    });
  });

  describe('sfdx-hardis retrieve-done', () => {
    afterEach(() => {
      delete process.env[HARDIS_RETRIEVE_MARKER_ENV];
    });

    it('does nothing without a config file', async () => {
      await runHardisRetrieveDone('success');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing unless sfdxHardis is true', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runHardisRetrieveDone('success');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it('does nothing when the config names no types or manifest', async () => {
      await writeConfig({ sfdxHardis: true });
      await runHardisRetrieveDone('success');
      expect(decomposeSpy).not.toHaveBeenCalled();
    });

    it("decomposes after a retrieve, failed ones included, on the config's scope", async () => {
      await writeConfig({ metadataSuffixes: 'flow', manifest: 'manifest/package.xml', sfdxHardis: true });
      await runHardisRetrieveDone('failed');
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({
        metadataTypes: ['flow'],
        manifest: 'manifest/package.xml',
      });
      expect(logs.some((msg) => msg.includes('hardis:source:retrieve, failed'))).toBe(true);
    });

    it("scopes to the retrieve's manifest", async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      const manifest = join(repo, 'manifest', 'retrieve.xml');
      await runHardisRetrieveDone('success', manifest);
      expect(decomposeSpy.mock.calls[0][0]).toMatchObject({ metadataTypes: ['flow'], manifest });
    });

    it('prerun hands hardis:source:retrieve a marker path only when sfdxHardis is true', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPrerun('hardis:source:retrieve');
      expect(process.env[HARDIS_RETRIEVE_MARKER_ENV]).toBeUndefined();

      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runPrerun('hardis:source:retrieve');
      expect(process.env[HARDIS_RETRIEVE_MARKER_ENV]).toContain('sf-decomposer-hardis-retrieve-');
      expect(recomposeSpy).not.toHaveBeenCalled();
    });

    it('decomposes once when the child retrieve fires the post-retrieve hook', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runPrerun('hardis:source:retrieve');
      const marker = process.env[HARDIS_RETRIEVE_MARKER_ENV] as string;

      // The `sf project retrieve start` child inherits the variable and decomposes.
      await runPostRetrieve('Succeeded', ['-x', 'manifest/package.xml']);
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(existsSync(marker)).toBe(true);

      await runHardisRetrieveDone('success');
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(existsSync(marker)).toBe(false);
      expect(process.env[HARDIS_RETRIEVE_MARKER_ENV]).toBeUndefined();
    });

    it('decomposes when the child retrieve fires no post-retrieve hook', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      await runPrerun('hardis:source:retrieve');

      // `sfdx force:source:retrieve` fires no post-retrieve hook: no marker file.
      await runHardisRetrieveDone('success');
      expect(decomposeSpy).toHaveBeenCalledOnce();
      expect(process.env[HARDIS_RETRIEVE_MARKER_ENV]).toBeUndefined();
    });

    it("leaves no marker when the post-retrieve hook doesn't decompose", async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true, skipPostRetrieveHook: true });
      await runPrerun('hardis:source:retrieve');
      const marker = process.env[HARDIS_RETRIEVE_MARKER_ENV] as string;

      await runPostRetrieve('Succeeded');
      expect(existsSync(marker)).toBe(false);

      await runHardisRetrieveDone('success');
      expect(decomposeSpy).toHaveBeenCalledOnce();
    });
  });

  describe('commandManifest', () => {
    const cwd = resolve('/project');

    it('reads -x and --manifest, with a space or =', () => {
      expect(commandManifest(['-x', 'a.xml'], cwd)).toBe(resolve(cwd, 'a.xml'));
      expect(commandManifest(['--manifest', 'a.xml'], cwd)).toBe(resolve(cwd, 'a.xml'));
      expect(commandManifest(['-x=a.xml'], cwd)).toBe(resolve(cwd, 'a.xml'));
      expect(commandManifest(['--manifest=a.xml'], cwd)).toBe(resolve(cwd, 'a.xml'));
    });

    it('keeps the last one, like oclif', () => {
      expect(commandManifest(['-x', 'a.xml', '--manifest', 'b.xml'], cwd)).toBe(resolve(cwd, 'b.xml'));
    });

    it('keeps an absolute path', () => {
      const absolute = resolve('/elsewhere/package.xml');
      expect(commandManifest(['-x', absolute], cwd)).toBe(absolute);
    });

    it('ignores flags after --, a flag without a value, and an empty value', () => {
      expect(commandManifest(['--', '-x', 'a.xml'], cwd)).toBeUndefined();
      expect(commandManifest(['-x'], cwd)).toBeUndefined();
      expect(commandManifest(['--manifest='], cwd)).toBeUndefined();
      expect(commandManifest(['-m', 'Flow'], cwd)).toBeUndefined();
      expect(commandManifest(undefined, cwd)).toBeUndefined();
    });
  });

  describe('JSON output', () => {
    let stderrSpy: MockInstance<typeof process.stderr.write>;

    beforeEach(() => {
      stderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);
    });

    afterEach(() => {
      stderrSpy.mockRestore();
      delete process.env.SF_CONTENT_TYPE;
    });

    function stderrText(): string {
      return stderrSpy.mock.calls.map(([chunk]) => String(chunk)).join('');
    }

    function logOf(spy: typeof recomposeSpy): (msg: string) => void {
      return (spy.mock.calls[0][0] as { log: (msg: string) => void }).log;
    }

    it('detects --json and SF_CONTENT_TYPE=JSON', () => {
      expect(isJsonOutput(['-x', 'manifest/package.xml', '--json'], {})).toBe(true);
      expect(isJsonOutput(['-x', 'manifest/package.xml'], {})).toBe(false);
      expect(isJsonOutput(['--', '--json'], {})).toBe(false);
      expect(isJsonOutput([], { SF_CONTENT_TYPE: 'json' })).toBe(true);
      expect(isJsonOutput([], { SF_CONTENT_TYPE: 'text' })).toBe(false);
      expect(isJsonOutput(undefined, {})).toBe(false);
    });

    it('prerun logs to stdout without --json', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPrerun('project:deploy:start');
      logOf(recomposeSpy)('recomposed');
      expect(logs).toEqual(['recomposed']);
      expect(stderrSpy).not.toHaveBeenCalled();
    });

    it('prerun logs to stderr under --json', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPrerun('project:deploy:start', ['--manifest', 'package.xml', '--json']);
      logOf(recomposeSpy)('recomposed');
      expect(logs).toEqual([]);
      expect(stderrText()).toBe('recomposed\n');
    });

    it('scopedPostRetrieve logs to stderr under --json', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      await runPostRetrieve('Succeeded', ['--json']);
      logOf(decomposeSpy)('decomposed');
      expect(logs).toEqual([]);
      expect(stderrText()).toBe('decomposed\n');
    });

    it('scopedPostRetrieve logs to stderr under SF_CONTENT_TYPE=JSON', async () => {
      await writeConfig({ metadataSuffixes: 'flow' });
      process.env.SF_CONTENT_TYPE = 'JSON';
      await runPostRetrieve('Succeeded');
      logOf(decomposeSpy)('decomposed');
      expect(logs).toEqual([]);
      expect(stderrText()).toBe('decomposed\n');
    });

    it('the sfdx-hardis start hook reads --json from process.argv', async () => {
      await writeConfig({ metadataSuffixes: 'flow', sfdxHardis: true });
      const originalArgv = process.argv;
      process.argv = ['node', 'sf', 'hardis:project:deploy:start', '--json'];
      try {
        await runHardisStart(false);
      } finally {
        process.argv = originalArgv;
      }
      expect(logs).toEqual([]);
      expect(stderrText()).toContain('Recomposing metadata before the sfdx-hardis deployment');
    });
  });

  describe('buildRecomposeOptions', () => {
    it('splits ignored package directories and drops empty entries', () => {
      const options = buildRecomposeOptions(
        { metadataSuffixes: 'flow,,', ignorePackageDirectories: 'a, b,' } as ConfigFile,
        () => undefined,
      );
      expect(options).toMatchObject({ metadataTypes: ['flow'], ignoreDirs: ['a', 'b'], postpurge: false });
    });
  });
});
