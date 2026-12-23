# Changelog

All notable changes to `dsh-workspace-tabs` are recorded in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.0-rc.1] - 2026-12-23

### Added

- Workspace tabs in `conversation.header.leading` with a pinned Home tab; one tab per workspace, close/reopen behavior, keyboard navigation, and middle-click close.
- Home panel registered as a keyed `main` panel with workspace cards, search, session counts, open-tab badges, and adding workspaces through DSH's `directory.browser` flow.
- Replacement `sidebar.workspaces` browser: workspace list on Home, all sessions of the active workspace (no five-row limit), search, archived filter, restore action, and selected-session highlighting.
- Compact New session setting: hides the stock top button and renders a smaller button under the plugin shortcuts.
- Startup tab setting (`last` / `home`) applied after DSH session restoration.
- Open tabs, active tab, and last session per workspace persisted in `localStorage`; removed workspaces are reconciled.
- Settings rows in Settings → General backed by volatile Host `Config`.
- English, Russian, and Chinese interface dictionaries; theme-token styles with `:focus-visible` and reduced-motion support.
- Repository checks (`scripts/check.mjs`) and GitHub Actions CI.

### Known limitations

- The tab strip is hidden while a global panel (Plugins, Schedule, etc.) replaces the central area.
- Standard session row actions and plugin decorations (`sidebar.workspaces.session.row.action`, `sidebar.session.row.*`) are not rendered by the replacement browser yet.
- Only en/ru/zh dictionaries are included; other DSH locales fall back to English.
- Verified against DSH 0.3.0-rc.4. Browser visual verification is still pending.

[Unreleased]: https://github.com/kozhilya/dsh-workspace-tabs/compare/v0.1.0-rc.1...HEAD
[0.1.0-rc.1]: https://github.com/kozhilya/dsh-workspace-tabs/releases/tag/v0.1.0-rc.1
