# Changelog

All notable changes to `dsh-workspace-tabs` are recorded in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed

- Pending interactions published by DSH as objects (`{ kind: 'approval' | 'question' | 'plan-review' }`) are normalized to their kind, so the yellow waiting indicator renders again in workspace tabs and session rows. Unknown pending kinds are ignored instead of masking unread or running work.

### Changed

- The browser UI is split into plain JavaScript ESM modules under `src/` (components, plugin logic, pure helpers, icon catalog, locales, and a CSS file) instead of one hand-maintained `client.js`. `client.js` is now a generated esbuild bundle that still exposes the same DSH module-loader entry; there is no TypeScript or build-time type checking. Use `npm run build` after editing `src/`.
- Workspace tab status priority is now **Waiting for input** (approval/question/plan review) > **Answer ready** (unread/failed) > **Work in progress**; pending interactions are no longer hidden by running work in the same workspace.
- The running indicator is now an explicit rotating spinner (also rotated inside the compact pinned-tab badge) with `prefers-reduced-motion` fallback; the Russian label is «Идёт работа», English «Working…».
- Pinned tabs with a visible title show a small DSH pin glyph in the upper-right corner of the tab icon, with a localized tooltip and accessible label (**Закреплено** / Pinned).

### Added

- `npm test` with `node:test` coverage for workspace/session status helpers, state persistence and tab ordering, custom icon validation, tab actions, and a bundle smoke test against mocked DSH services. `npm run check` now also verifies that `client.js` is up to date with `src/`.
- Tab drag-and-drop reordering with same-group rules for pinned and regular tabs, plus `Ctrl+Shift+Left/Right` keyboard reordering.
- Pinned tabs: pinned-first ordering, compact icon-only rendering by default, optional visible title, no close button, and pin/unpin actions; the Home tab stays fixed.
- The Home tab is now icon-only and uses the official DeepSeek fish mark from DSH's own artwork; its name remains as tooltip and accessible label.
- Built-in tab icon set (workspace-specific default icon plus 35 selectable icons) with a picker in the tab settings dialog; no extra dependency.
- Custom tab icon from an absolute path on the DSH computer (`C:\icons\app.ico`, `/home/me/icon.png`, UNC paths) or an `http(s)` image URL, with input/apply in the tab settings dialog, validation, `api/file` loading for local files, no-referrer remote loading, built-in fallback on load failure, and persistence in `localStorage`.
- The automatic default workspace (`default-workspace`) gets a house icon, is pinned by default, and shows its title by default. Explicit unpin/title choices are stored and survive reloads.
- Tab context menu actions (**Tab settings**, **Pin/Unpin**, **Show/Hide title** for pinned tabs, **Close**) through the standard DSH context menu, and a sliders button / `F2` shortcut for the active tab.
- Tab settings modal in `shell.overlay` with icon selection, pin switch, title switch for pinned tabs, focus trap, Escape/backdrop dismissal, and immediate persistence.
- Pin, title, and icon preferences persisted with the existing tab state; removed workspaces and closed tabs are reconciled.
- en/ru/zh labels for the new actions and icon names; README and DETAIL documents updated.

## [0.1.0-rc.1] - 2026-12-23

### Added

- Workspace tabs in `conversation.header.leading` with a pinned Home tab; one tab per workspace, close/reopen behavior, keyboard navigation, and middle-click close.
- Home panel registered as a keyed `main` panel with workspace cards, search, session counts, open-tab badges, and adding workspaces through DSH's `directory.browser` flow.
- Replacement `sidebar.workspaces` browser: workspace list on Home, all sessions of the active workspace (no five-row limit), search, archived filter, selected-session highlighting, and stock-matching row actions: hover archive/unarchive and pin/unpin, pin marker, context-menu button, right-click standard session menu, and a confirmation dialog when archiving a session with running work.
- Compact New session setting: hides the stock top button and renders a smaller button under the plugin shortcuts.
- Startup tab setting (`last` / `home`) applied after DSH session restoration.
- Open tabs, active tab, and last session per workspace persisted in `localStorage`; removed workspaces are reconciled.
- Settings rows in Settings → General backed by volatile Host `Config`.
- English, Russian, and Chinese interface dictionaries; theme-token styles with `:focus-visible` and reduced-motion support.
- Repository checks (`scripts/check.mjs`) and GitHub Actions CI.

### Known limitations

- The tab strip is hidden while a global panel (Plugins, Schedule, etc.) replaces the central area.
- Session row decorations contributed through the stock `sidebar.session.row.*` slots are not rendered by the replacement browser yet; built-in archive, pin, and the standard session context menu are reimplemented in the plugin row.
- Only en/ru/zh dictionaries are included; other DSH locales fall back to English.
- Verified against DSH 0.3.0-rc.4. Browser visual verification is still pending.

[Unreleased]: https://github.com/kozhilya/dsh-workspace-tabs/compare/v0.1.0-rc.1...HEAD
[0.1.0-rc.1]: https://github.com/kozhilya/dsh-workspace-tabs/releases/tag/v0.1.0-rc.1
