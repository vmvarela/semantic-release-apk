import { github } from '@vmvarela/semantic-release-shared';
import type { PluginContext, PrepareResult } from '@vmvarela/semantic-release-shared';

export async function verifyConditions(config: unknown, context: PluginContext): Promise<void> {
  const token = context.env.GH_TOKEN || context.env.GITHUB_TOKEN;
  if (!token) throw new Error('[apk] GH_TOKEN or GITHUB_TOKEN required');
  if (!context.env.APK_DISPATCH_REPO) throw new Error('[apk] APK_DISPATCH_REPO env required');
  context.logger.log('[apk] Config valid');
}

export async function publish(config: unknown, context: PluginContext): Promise<PrepareResult> {
  const version = context.nextRelease.version;
  const dispatchRepo = context.env.APK_DISPATCH_REPO as string;
  await github.dispatchRepoEvent(dispatchRepo, 'apk-publish', {
    version,
    source_repo: context.repositoryUrl,
  });
  context.logger.log(`[apk] Dispatched apk-publish for v${version}`);
  return { artifacts: [], version };
}
