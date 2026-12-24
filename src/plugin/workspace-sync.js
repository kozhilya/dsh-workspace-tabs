import { HOME_PANEL_ID } from '../constants.js'
import { currentSessionId, findWorkspace, isDefaultWorkspace } from '../lib/workspaces.js'
import { normalizeTabOrder } from '../lib/state.js'

/**
 * Keeps tabs and the active workspace in sync with DSH workspace/session lists,
 * restores the startup tab, and subscribes to the panel state.
 */
export function createWorkspaceSync({
  ctx, store, dialogStore, setState, closeTabSettings, startupRef, showHomePanel,
  openWorkspaceTab, setActiveWorkspace,
}) {
  const getWorkspaces = () => ctx.workspaces.list.getSnapshot()
  const getSessions = () => ctx.sessions.list.getSnapshot()

  const recordCurrent = (workspaces, sessions, current) => {
    if (current === undefined) return
    const workspace = findWorkspace(workspaces, current)
    if (workspace === undefined) return
    const state = store.getSnapshot()
    if (state.lastSession[workspace.workspaceId] === current) return
    setState({ lastSession: { ...state.lastSession, [workspace.workspaceId]: current } })
  }

  let bootstrapped = false
  let bootTimer = null
  let lastSeenCurrent

  const reconcileWorkspaces = (workspaces) => {
    const ids = new Set(workspaces.items.map(item => item.workspaceId))
    const current = store.getSnapshot()
    const tabPrefs = {}
    for (const [workspaceId, pref] of Object.entries(current.tabPrefs)) {
      if (ids.has(workspaceId)) tabPrefs[workspaceId] = pref
    }
    // The automatic default workspace starts pinned with its title visible.
    // Explicit boolean choices written by the tab actions survive this step.
    for (const workspace of workspaces.items) {
      if (!isDefaultWorkspace(workspace)) continue
      const pref = { ...(tabPrefs[workspace.workspaceId] ?? {}) }
      let changed = false
      if (typeof pref.pinned !== 'boolean') {
        pref.pinned = true
        changed = true
      }
      if (typeof pref.showLabel !== 'boolean') {
        pref.showLabel = true
        changed = true
      }
      if (changed) tabPrefs[workspace.workspaceId] = pref
    }
    const openTabs = normalizeTabOrder(current.openTabs.filter(id => ids.has(id)), tabPrefs)
    const lastSession = {}
    for (const [workspaceId, sessionId] of Object.entries(current.lastSession)) {
      if (ids.has(workspaceId)) lastSession[workspaceId] = sessionId
    }
    const dialog = dialogStore.getSnapshot()
    if (dialog.workspaceId !== null && !ids.has(dialog.workspaceId)) closeTabSettings()
    let activeTab = current.activeTab
    const activeRemoved = activeTab !== null && activeTab !== 'home' && !ids.has(activeTab)
    if (activeRemoved) activeTab = 'home'
    setState({ openTabs, lastSession, activeTab, tabPrefs })
    return activeRemoved
  }

  const bootstrap = (workspaces, sessions, current) => {
    if (bootstrapped) return
    bootstrapped = true
    if (bootTimer !== null) {
      clearTimeout(bootTimer)
      bootTimer = null
    }
    const startup = startupRef.getSnapshot() ?? 'last'
    const saved = store.getSnapshot()
    if (startup === 'home') {
      lastSeenCurrent = current
      recordCurrent(workspaces, sessions, current)
      setState({ activeTab: 'home' })
      showHomePanel()
      return
    }
    if (saved.activeTab === 'home') {
      lastSeenCurrent = current
      recordCurrent(workspaces, sessions, current)
      setState({ activeTab: 'home' })
      showHomePanel()
      return
    }
    if (saved.activeTab !== null && workspaces.items.some(item => item.workspaceId === saved.activeTab)) {
      lastSeenCurrent = current
      openWorkspaceTab(saved.activeTab)
      return
    }
    if (current !== undefined) {
      const workspace = findWorkspace(workspaces, current)
      if (workspace !== undefined) {
        lastSeenCurrent = current
        setActiveWorkspace(workspace.workspaceId)
        recordCurrent(workspaces, sessions, current)
        return
      }
    }
    lastSeenCurrent = current
    setState({ activeTab: 'home' })
    showHomePanel()
  }

  const maybeBootstrap = () => {
    if (bootstrapped) return
    const workspaces = getWorkspaces()
    const sessions = getSessions()
    if (workspaces.phase !== 'ready' || sessions.phase !== 'ready') return
    const current = currentSessionId(sessions)
    if (current !== undefined) {
      bootstrap(workspaces, sessions, current)
      return
    }
    if (bootTimer === null) {
      bootTimer = setTimeout(() => {
        bootTimer = null
        if (bootstrapped) return
        const latest = getSessions()
        bootstrap(getWorkspaces(), latest, currentSessionId(latest))
      }, 3000)
    }
  }

  const syncCurrent = (workspaces, sessions, force = false) => {
    const current = currentSessionId(sessions)
    if (current === lastSeenCurrent) return
    if (current === undefined) {
      lastSeenCurrent = current
      return
    }
    recordCurrent(workspaces, sessions, current)
    const workspace = findWorkspace(workspaces, current)
    if (workspace === undefined) {
      lastSeenCurrent = current
      return
    }
    if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null && !force) return
    lastSeenCurrent = current
    if (store.getSnapshot().activeTab !== workspace.workspaceId) {
      setActiveWorkspace(workspace.workspaceId)
    }
  }

  const onListsChanged = () => {
    const workspaces = getWorkspaces()
    const sessions = getSessions()
    if (workspaces.phase === 'ready') {
      const activeRemoved = reconcileWorkspaces(workspaces)
      if (activeRemoved && bootstrapped) showHomePanel()
    }
    if (!bootstrapped) {
      maybeBootstrap()
      return
    }
    if (workspaces.phase === 'ready' && sessions.phase === 'ready') syncCurrent(workspaces, sessions)
  }

  const start = () => {
    const disposeWorkspaces = ctx.workspaces.list.subscribe(onListsChanged)
    const disposeSessions = ctx.sessions.list.subscribe(onListsChanged)
    const disposePanel = ctx.layout.panelInfo.subscribe(() => {
      const activePanel = ctx.layout.panelInfo.getSnapshot().activePanelId
      if (activePanel === HOME_PANEL_ID && store.getSnapshot().activeTab !== 'home') {
        setState({ activeTab: 'home' })
      }
      if (activePanel === null && bootstrapped) {
        const workspaces = getWorkspaces()
        const sessions = getSessions()
        if (workspaces.phase === 'ready' && sessions.phase === 'ready') syncCurrent(workspaces, sessions, true)
      }
    })
    const readyWorkspaces = getWorkspaces()
    if (readyWorkspaces.phase === 'ready') reconcileWorkspaces(readyWorkspaces)
    maybeBootstrap()
    return () => {
      disposeWorkspaces()
      disposeSessions()
      disposePanel()
      if (bootTimer !== null) {
        clearTimeout(bootTimer)
        bootTimer = null
      }
    }
  }

  return { start, isBootstrapped: () => bootstrapped }
}
