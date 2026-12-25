import CSS from '../styles.css'
import { en, ru, zh } from '../locales/index.js'
import { HOME_PANEL_ID, NS } from '../constants.js'
import { createStore, loadState, sameState, saveState } from '../lib/state.js'
import { currentSessionId } from '../lib/workspaces.js'
import { registerUi } from './register.js'
import { createTabActions } from './tab-actions.js'
import { createWorkspaceSync } from './workspace-sync.js'

/** Services the browser plugin needs from DSH. */
export const inject = ['slots', 'locale', 'layout', 'uiWorkspace', 'workspaces', 'sessions']

/**
 * Browser entry point: installs styles and dictionaries, owns the tab state,
 * and wires navigation to the DSH workspace/session services.
 */
export function apply(ctx, config) {
  ctx.effect(() => {
    const style = document.createElement('style')
    style.textContent = CSS
    document.head.appendChild(style)
    return () => { style.remove() }
  }, 'workspace-tabs: styles')

  ctx.effect(() => {
    const enDisposer = ctx.locale.register(NS, 'en', en)
    const ruDisposer = ctx.locale.register(NS, 'ru', ru)
    const zhDisposer = ctx.locale.register(NS, 'zh', zh)
    return () => { enDisposer(); ruDisposer(); zhDisposer() }
  }, 'workspace-tabs: dictionaries')
  const t = ctx.locale.bind(NS)

  const fallbackCompact = { getSnapshot: () => true, subscribe: () => () => {} }
  const fallbackStartup = { getSnapshot: () => 'last', subscribe: () => () => {} }
  const compactRef = config?.compactNewSession ?? fallbackCompact
  const startupRef = config?.startupView ?? fallbackStartup

  const store = createStore(loadState())
  const dialogStore = createStore({ workspaceId: null })
  const setState = (patch) => {
    const current = store.getSnapshot()
    const next = { ...current, ...patch }
    if (sameState(current, next)) return
    store.set(next)
    saveState(next)
  }

  const {
    insertTab, closeTabSettings, openTabSettings, setTabIcon, setTabCustomIcon,
    setTabPinned, setTabShowLabel, moveTab, moveTabBy,
  } = createTabActions({ store, dialogStore, setState })

  let homePanelReady = false
  const setHomePanelReady = (value) => { homePanelReady = value }
  const showHomePanel = () => {
    if (!homePanelReady) return
    try {
      ctx.layout.selectPanel(HOME_PANEL_ID)
    } catch (_error) {
      // The main panel declaration can be temporarily unavailable during composition swaps.
    }
  }

  const getWorkspaces = () => ctx.workspaces.list.getSnapshot()
  const getSessions = () => ctx.sessions.list.getSnapshot()

  const setActiveWorkspace = (workspaceId) => {
    const current = store.getSnapshot()
    const openTabs = insertTab(current.openTabs, workspaceId, current.tabPrefs)
    setState({ openTabs, activeTab: workspaceId })
  }

  const openWorkspaceTab = (workspaceId) => {
    const workspaces = getWorkspaces()
    const workspace = workspaces.items.find(item => item.workspaceId === workspaceId)
    if (workspace === undefined) {
      setState({ activeTab: 'home' })
      showHomePanel()
      return
    }
    setActiveWorkspace(workspaceId)
    const sessions = getSessions()
    const current = currentSessionId(sessions)
    const remembered = store.getSnapshot().lastSession[workspaceId]
    const valid = remembered !== undefined
      && workspace.sessionIds.includes(remembered)
      && !workspaces.archivedSessionIds.includes(remembered)
      && sessions.byId[remembered] !== undefined
    const alreadyThere = valid
      && remembered === current
      && store.getSnapshot().activeTab === workspaceId
      && ctx.layout.panelInfo.getSnapshot().activePanelId === null
    if (alreadyThere) return
    if (valid) {
      setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: remembered } })
      ctx.uiWorkspace.openSession(remembered)
      return
    }
    if (current !== undefined && workspace.sessionIds.includes(current) && !workspaces.archivedSessionIds.includes(current)) {
      setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: current } })
      ctx.uiWorkspace.openSession(current)
      return
    }
    ctx.uiWorkspace.startSession(workspaceId)
  }

  const selectHome = () => {
    setState({ activeTab: 'home' })
    showHomePanel()
  }

  const openSession = (sessionId) => {
    ctx.uiWorkspace.openSession(sessionId)
  }

  const startNewSession = (workspaceId) => {
    ctx.uiWorkspace.startSession(workspaceId)
  }

  const openWorkspaceFromHome = (workspaceId, adopt) => {
    setActiveWorkspace(workspaceId)
    return Promise.resolve(ctx.uiWorkspace.openWorkspace(workspaceId, adopt))
  }

  const addWorkspace = async (path) => {
    if (typeof path !== 'string') return undefined
    return ctx.workspaces.create({ path })
  }

  const unarchiveSession = (sessionId) => ctx.uiWorkspace.unarchiveSession(sessionId)

  const archiveRequest = createStore(null)
  const isActiveRefusal = (reason) => reason instanceof Error
    && reason.name === 'WorkspaceArchiveError'
    && reason.rpcError?.code === 'workspace/session-active'
    && Array.isArray(reason.rpcError?.details?.activity)
  const archiveSession = (sessionId) => {
    const sessions = getSessions()
    const displayTitle = sessions.byId[sessionId]?.displayTitle ?? sessionId
    return ctx.uiWorkspace.archiveSession(sessionId).then(
      () => 'archived',
      (reason) => {
        if (isActiveRefusal(reason)) {
          archiveRequest.set({ sessionId, displayTitle, activity: reason.rpcError.details.activity })
          return 'refused'
        }
        console.warn('session archive rejected:', reason)
        throw reason
      },
    )
  }
  const settleArchive = () => { archiveRequest.set(null) }
  const stopAndArchive = (sessionId) => ctx.uiWorkspace.archiveSession(sessionId, { stopActivity: true })
  const pinSession = (sessionId) => ctx.uiWorkspace.pinSession(sessionId)
  const unpinSession = (sessionId) => ctx.uiWorkspace.unpinSession(sessionId)

  const closeTab = (workspaceId) => {
    const current = store.getSnapshot()
    const index = current.openTabs.indexOf(workspaceId)
    if (index < 0) return
    if (dialogStore.getSnapshot().workspaceId === workspaceId) closeTabSettings()
    const openTabs = current.openTabs.filter(id => id !== workspaceId)
    if (current.activeTab !== workspaceId) {
      setState({ openTabs })
      return
    }
    const next = current.openTabs[index + 1] ?? current.openTabs[index - 1]
    if (next === undefined) {
      setState({ openTabs, activeTab: 'home' })
      showHomePanel()
      return
    }
    setState({ openTabs, activeTab: next })
    openWorkspaceTab(next)
  }

  const sync = createWorkspaceSync({
    ctx,
    store,
    dialogStore,
    setState,
    closeTabSettings,
    startupRef,
    showHomePanel,
    openWorkspaceTab,
    setActiveWorkspace,
  })
  ctx.effect(() => sync.start(), 'workspace-tabs: state bridge')

  registerUi(ctx, {
    store,
    dialogStore,
    compactRef,
    startupRef,
    t,
    showHomePanel,
    setHomePanelReady,
    isBootstrapped: sync.isBootstrapped,
    openWorkspaceTab,
    closeTab,
    moveTab,
    moveTabBy,
    openTabSettings,
    closeTabSettings,
    setTabIcon,
    setTabCustomIcon,
    setTabPinned,
    setTabShowLabel,
    selectHome,
    openSession,
    startNewSession,
    openWorkspaceFromHome,
    addWorkspace,
    unarchiveSession,
    archiveSession,
    pinSession,
    unpinSession,
    archiveRequest,
    settleArchive,
    stopAndArchive,
  })
}
