# dsh-workspace-tabs

A DeepSeek Harness (DSH) Web UI plugin that adds workspace tabs, a Home tab, and a focused sidebar for the active workspace.

## Requirements

- DSH Web UI `0.3.0-rc.4` or a compatible `0.3.x` release (`engines.dsh: ^0.3.0-rc.4`).

## Install

### From GitHub

Open **Plugins → Add plugin** in DSH and enter one of:

```text
https://github.com/kozhilya/dsh-workspace-tabs
```

That tracks the `main` branch and is the simplest way to try current development.
For a reproducible install, use the release tag:

```text
github:kozhilya/dsh-workspace-tabs#v0.1.0-rc.1
```

For an exact, non-moving checkout, pin the full commit instead:

```text
github:kozhilya/dsh-workspace-tabs#<40-character-commit-sha>
```

DSH treats a Git copy as updatable only when its saved dependency pins a full
commit. Branch and tag installs are not auto-updated by DSH; to move to a newer
release, remove the bundle and install the new tag or commit again. Git installs
also require that the DSH process can reach the repository (`git ls-remote`) and
have credentials available for a private repository.

Or install the local checkout through the plugin manager with `install_bundle` and the path to this directory.

### Local development

The plugin package is the repository root. After changing files, re-install or recompose the plugin row through the plugin manager.

## Features

- **Tabs** in the Conversation header: a pinned **Home** tab and one tab per open workspace. Closing a tab keeps the workspace and its sessions; a closed workspace can be reopened from Home.
- **Home** as a central panel with workspace cards, search, session counts, open-tab badges, and **Add workspace** through DSH's directory-picker flow.
- **Sidebar** replaces the workspace/session browser:
  - on a workspace tab it shows only that workspace's sessions, all of them in a scrollable list;
  - on Home it shows the workspace list;
  - archived sessions are hidden by default and can be shown; archived rows explain why they cannot be opened and offer **Restore**.
- **Settings** in **Settings → General**:
  - **Startup tab** — last active tab or Home;
  - **Compact New session button** — hides the standard top button and shows a smaller button under the plugin shortcuts.
- State (open tabs, active tab, and the last session of each workspace) is stored in `localStorage`.

## Usage notes

- The tab strip is shown in Conversation and on Home. Global panels such as Plugins or Schedule replace the central panel, so the strip is not visible while they are open.
- Opening a workspace tab with no remembered session uses the standard DSH flow, which reuses or creates a blank session in that workspace.
- Archived sessions cannot be opened without restoring them first.
- Session row actions and decorations from other plugins are not part of this version; the sidebar uses DSH's section scroll hand-off and the stock directory-picker flow.
- Interface locales included: English, Russian, and Chinese. Other DSH locales fall back to English.

## Development checks

```bash
npm run check
```

The Host entry has no behavior besides the `Config` schema and settings registration; all UI runs in the Client module.

## Notes

- The plugin is developed on DSH 0.3.0-rc.4. If a newer DSH release changes the slots or services used here, re-check the live registrations before upgrading `engines.dsh`.
- No session-row context menu is implemented in this version; the stock DSH sidebar menu is not shown on the replacement rows.
