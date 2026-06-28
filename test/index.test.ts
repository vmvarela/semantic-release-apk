import { describe, it, expect, beforeEach } from 'vitest';
import { verifyConditions } from '../src/index.js';
import type { PluginContext } from '@vmvarela/semantic-release-shared';

const context: PluginContext = {
  logger: { log: () => {}, error: () => {} },
  nextRelease: { version: '1.0.0' },
  branch: { name: 'main' },
  repositoryUrl: 'https://github.com/vmvarela/my-cli',
  env: {},
  cwd: '/tmp/test',
};

describe('apk', () => {
  beforeEach(() => { context.env = {}; });
  it('requires GH_TOKEN', async () => {
    await expect(verifyConditions({}, context)).rejects.toThrow(/GH_TOKEN/);
  });
  it('requires APK_DISPATCH_REPO', async () => {
    context.env.GH_TOKEN = 'test';
    await expect(verifyConditions({}, context)).rejects.toThrow(/APK_DISPATCH_REPO/);
  });
  it('passes with token + dispatch repo', async () => {
    context.env.GH_TOKEN = 'test';
    context.env.APK_DISPATCH_REPO = 'vmvarela/apk-repo';
    await expect(verifyConditions({}, context)).resolves.toBeUndefined();
  });
});
