# Workspace tabs

Adds a compact tab strip to the Conversation header and a Home panel.

## What it changes

- **Tabs**: the pinned **Home** tab is always first. Every open workspace gets one tab; closing a tab removes only the tab, not the workspace or its sessions. The tab strip is shown in Conversation and on Home. Global panels such as Plugins or Schedule replace the central panel, so the tab strip is not visible while they are open.
- **Home**: lists all workspaces as cards with search, session counts, open-tab badges, and **Add workspace** through DSH's directory-picker flow. A closed workspace can be opened again from Home.
- **Sidebar**: replaces the workspace/session browser with a focused browser:
  - on a workspace tab it lists sessions of that workspace only, without the five-row limit;
  - on Home it lists workspaces;
  - archived sessions are hidden by default and can be shown; an archived row explains why it cannot be opened and offers **Restore**.
- **Settings**: **Compact New session button** hides the standard button at the top of the sidebar and places a smaller one under the plugin shortcuts. **Startup tab** chooses whether DSH opens the last active tab or Home after a reload.

## Notes and limits

- The plugin stores open tabs, the active tab, and the last session of each workspace in the browser's `localStorage`.
- The session row in the sidebar supports opening and restoring; standard row actions and plugin decorations are intentionally left for a later version.
- Only English, Russian, and Chinese interface dictionaries are included. Other DSH locales fall back to English.
- Starting a workspace tab with no remembered session asks DSH to reuse or create a blank session in that workspace, which is the same behaviour as the standard workspace flow.
- The tab strip is hidden while a global panel (Plugins, Schedule, etc.) occupies the central area.
