# @vmvarela/semantic-release-apk

Trigger an APK build via GitHub repository dispatch during semantic-release.

## Install

```bash
npm install --save-dev @vmvarela/semantic-release-apk
```

## Usage

Add as a **publish** step — dispatches `apk-publish` event to the configured repo.

```yml
# .releaserc.yml
plugins:
  - '@semantic-release/commit-analyzer'
  - '@semantic-release/release-notes-generator'
  - '@semantic-release/github'
  - '@semantic-release/npm'
  - '@semantic-release/git'
  - '@vmvarela/semantic-release-apk'
```

### Environment variables

| Variable | Description |
|----------|-------------|
| `GH_TOKEN` or `GITHUB_TOKEN` | GitHub token with repo dispatch permission |
| `APK_DISPATCH_REPO` | Target repository for dispatch (e.g. `vmvarela/apk-repo`) |

## What it does

1. Verifies `GH_TOKEN`/`GITHUB_TOKEN` and `APK_DISPATCH_REPO` are set
2. On publish, dispatches a `apk-publish` repository dispatch event with the release version and source repo
3. The target repo\'s workflow picks up the event to build and publish the APK
