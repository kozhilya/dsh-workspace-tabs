# dsh-workspace-tabs

A DeepSeek Harness (DSH) Web UI plugin that adds workspace tabs, a Home tab, and a focused sidebar for the active workspace.

## Requirements

- DSH Web UI `0.3.0-rc.1` or a compatible `0.3.x` release (`engines.dsh: ^0.3.0-rc.1`).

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

The browser UI is authored as plain JavaScript ESM modules under `src/` (no TypeScript): components in `src/components/`, plugin wiring in `src/plugin/`, pure helpers in `src/lib/`, icon data in `src/icons/`, dictionaries in `src/locales/`, and styles in `src/styles.css`. DSH still loads the single generated bundle `client.js`. Do not edit that file by hand; change `src/` and rebuild it:

```bash
npm install
npm run build
```

## Features

- **Tabs** on their own full-width row above the Conversation title: an icon-only **Home** tab with the DeepSeek mark and one tab per open workspace. Workspace tabs carry the sidebar session-row statuses. Their priority is **Waiting for input** (approval, question, plan review) over **Answer ready** (an unread or failed run) over **Work in progress**; the running indicator keeps rotating until the status changes. Pinned tabs that show their title also display a small pin in the upper-right corner of the tab icon. Closing a tab keeps the workspace and its sessions; a closed workspace can be reopened from Home.
- **Tab interactions**: drag a workspace tab to reorder it, or press `Ctrl+Shift+Left/Right` while a tab is focused. Right-click a tab for **Tab settings**, **Pin/Unpin**, **Show title / Hide title** (pinned tabs), and **Close**; the sliders button at the end of the strip (or `F2`) opens settings for the active tab. Pinned tabs stay at the left and have no close button (close them from the menu or with a middle click). By default a pinned workspace tab is compact and icon-only; turn on **Show title** to display its name next to the icon; a pinned tab with a visible title also shows a pin glyph in the upper-right corner of its icon. The default workspace uses a house icon and starts pinned with its title shown; unpinning it or hiding its title is remembered. Other workspaces use the folder icon by default and can pick one of the built-in icons. The settings dialog offers the workspace's default icon, a built-in icon, or a custom image given as an absolute path on this computer or an `http(s)` URL, plus pin and (for pinned tabs) title switches; changes apply immediately and are saved with the tab state. The built-in icon set needs no extra dependency.
- **Home** as a central panel with workspace cards, search, session counts, open-tab badges, and **Add workspace** through DSH's directory-picker flow. Below the cards it embeds DSH's standard new-chat form (the blank-conversation hero with its workspace dropdown); picking a workspace opens that workspace's blank session.
- **Sidebar** replaces the workspace/session browser:
  - on a workspace tab it shows only that workspace's sessions, all of them in a scrollable list;
  - session rows show the workspace session statuses; the row's primary indicator follows the same order: a pending choice, then an answer, then running work;
  - on Home it shows the workspace list;
  - archived sessions are hidden by default and can be shown; archived rows explain why they cannot be opened and offer an **Unarchive** action.
  - session rows match the stock DSH behaviour: hovering reveals a context-menu button and archive/unarchive and pin/unpin actions, a pinned marker shows on pinned rows, the left accent stripe uses the same accent colour as the active tab, and right-clicking a row opens the standard session context menu (Pin, Rename, Fork, Copy ID, Archive, ...). Archiving a session that still runs work opens a confirmation dialog that lists that work and offers to stop and archive it.
- **Settings** in **Settings → General**:
  - **Startup tab** — last active tab or Home;
  - **Compact New session button** — hides the standard top button and shows a smaller button under the plugin shortcuts.
- State (open tabs, active tab, the last session of each workspace, and each tab's pin/title/icon preferences) is stored in `localStorage`.

## Usage notes

- The tab strip is shown in Conversation and on Home. Global panels such as Plugins or Schedule replace the central panel, so the strip is not visible while they are open.
- Dragging reorders tabs only inside the same group: pinned tabs among pinned tabs, and regular tabs among regular tabs. Pinned tabs always stay before regular tabs.
- The **Home** tab is fixed: it cannot be closed, dragged, pinned/unpinned, or given a custom icon.
- The automatic DSH workspace titled `default-workspace` is shown as the default workspace. Its house icon, pinned state, and visible title are defaults: an explicit unpin or title choice is saved and survives reloads.
- **Custom tab icons**: in **Tab settings → Custom icon**, enter an absolute path to an image on the DSH computer (for example `C:\icons\app.ico`, `\\server\share\icon.png`, or `/home/me/icon.svg`) or an `http(s)` URL, then press **Apply** or Enter. Local files are loaded through DSH's authenticated `api/file` route (the same route used for local Markdown images); remote URLs are loaded directly by the browser with `referrerPolicy=no-referrer`. Relative paths and other URL schemes are rejected. The image must be readable by DSH (for local files) or reachable by the browser (for URLs). If it cannot be loaded, the tab and dialog show the built-in fallback icon and the dialog reports the failure; the broken source stays selected until you change it. Choosing a built-in icon clears the custom source; clearing the field returns to the workspace's default icon.
- Opening a workspace tab with no remembered session uses the standard DSH flow, which reuses or creates a blank session in that workspace.
- Archived sessions cannot be opened without restoring them first.
- Session row actions and decorations contributed through the stock `sidebar.session.row.*` slots are not rendered by the replacement browser; the built-in archive, pin and context-menu actions are reimplemented in the plugin row. The sidebar uses DSH's section scroll hand-off and the stock directory-picker flow.
- Interface locales included: English, Russian, and Chinese. Other DSH locales fall back to English.

## Development checks

```bash
npm run build   # regenerate client.js with esbuild
npm run check
npm test
```

`npm run check` verifies that the committed `client.js` matches `src/`, checks syntax and locale-key parity, and validates the package metadata. `npm test` runs the `node:test` unit tests for the pure helpers and tab actions plus a smoke test that loads the generated bundle through a mocked DSH module loader.

The Host entry has no behavior besides the `Config` schema and settings registration; all UI runs in the Client module.

## Notes

- The plugin is developed against DSH 0.3.0-rc.4 and its live slot registrations were rechecked on 0.3.0-rc.5. If a newer DSH release changes the slots or services used here, re-check the live registrations before upgrading `engines.dsh`.
