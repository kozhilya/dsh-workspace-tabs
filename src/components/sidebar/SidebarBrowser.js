import React, { h, useCallback, useEffect, useRef, useState } from '../../react.js'
import { HOME_PANEL_ID } from '../../constants.js'
import { cx } from '../../lib/cx.js'
import { currentSessionId } from '../../lib/workspaces.js'
import { HomeIcon, PlusIcon, SearchIcon } from '../icons.js'
import { HomeSidebarContent } from './HomeSidebarContent.js'
import { WorkspaceSidebarContent } from './WorkspaceSidebarContent.js'

export function SidebarBrowser(props) {
  const {
    wide, expandSidebar, useWorkspaceTabs, useCompactNewSession,
    useWorkspaces, useSessions, useSessionStatus, usePanelInfo, useRemoteAccess, useDirectoryFlow,
    useSectionScroller, renderFactorySlot, t, openTab, selectHome, openSession, startNewSession, addWorkspace, unarchiveSession,
    archiveSession, pinSession, unpinSession, useContextMenuOpener, useContextMenu,
  } = props
  const state = useWorkspaceTabs(snapshot => snapshot)
  const snapshot = useWorkspaces(value => value)
  const sessions = useSessions(value => value)
  const panelId = usePanelInfo(info => info.activePanelId)
  const compact = useCompactNewSession(value => value ?? true)
  const canCreate = useRemoteAccess('session/create')
  const directoryFlowAvailable = useDirectoryFlow(occupied => occupied)
  const scroller = useSectionScroller()
  const [query, setQuery] = useState('')
  const [showArchived, setShowArchived] = useState(false)
  const [notice, setNoticeState] = useState(null)
  const [error, setError] = useState(null)
  const [flowOpen, setFlowOpen] = useState(false)
  const [pickingFolder, setPickingFolder] = useState(false)
  const [searchRequested, setSearchRequested] = useState(false)
  const inputRef = useRef(null)

  const activeTab = panelId === HOME_PANEL_ID ? 'home' : (state.activeTab ?? 'home')
  const activeWorkspace = activeTab === 'home'
    ? undefined
    : snapshot.items.find(item => item.workspaceId === activeTab)
  const mode = activeWorkspace === undefined ? 'home' : 'workspace'
  const current = currentSessionId(sessions)

  useEffect(() => {
    setQuery('')
    setShowArchived(false)
    setNotice(null)
    setError(null)
    setFlowOpen(false)
    setPickingFolder(false)
  }, [mode, activeWorkspace?.workspaceId])

  useEffect(() => {
    if (!wide || !searchRequested) return
    setSearchRequested(false)
    inputRef.current?.focus()
  }, [wide, searchRequested])

  const setNotice = useCallback((value) => {
    setNoticeState(value === null || value === undefined
      ? null
      : typeof value === 'string' ? { text: value, tone: 'status' } : value)
  }, [])

  useEffect(() => {
    if (notice === null) return
    const timer = setTimeout(() => { setNoticeState(null) }, 5000)
    return () => { clearTimeout(timer) }
  }, [notice])

  const onAddWorkspace = useCallback(() => {
    if (pickingFolder || !directoryFlowAvailable) return
    setError(null)
    setFlowOpen(true)
  }, [directoryFlowAvailable, pickingFolder])
  const onPicked = useCallback((path) => {
    setPickingFolder(true)
    Promise.resolve()
      .then(() => addWorkspace(path))
      .then(() => { setFlowOpen(false) })
      .catch(() => { setFlowOpen(false); setError(t('addWorkspaceFailed')) })
      .finally(() => { setPickingFolder(false) })
  }, [addWorkspace, t])

  if (!wide) {
    return h('div', { className: 'dswt-sidebar dswt-rail' },
      compact && canCreate && h('button', {
        type: 'button', className: 'dswt-railButton', 'aria-label': t('newSession'), title: t('newSession'),
        onClick: () => { startNewSession(mode === 'workspace' ? activeWorkspace.workspaceId : undefined) },
      }, h(PlusIcon, { size: 18 })),
      h('button', {
        type: 'button', className: 'dswt-railButton', 'aria-label': t('home'), title: t('home'),
        onClick: () => { selectHome() },
      }, h(HomeIcon, { size: 18 })),
      h('button', {
        type: 'button', className: 'dswt-railButton', 'aria-label': t('search'), title: t('search'),
        onClick: () => { setSearchRequested(true); expandSidebar?.() },
      }, h(SearchIcon, { size: 18 })),
      mode === 'home' && directoryFlowAvailable && h('button', {
        type: 'button', className: 'dswt-railButton', 'aria-label': t('addWorkspace'), title: t('addWorkspace'),
        disabled: pickingFolder, onClick: onAddWorkspace,
      }, h(PlusIcon, { size: 18 })),
      directoryFlowAvailable && renderFactorySlot('directory.browser', {
        open: flowOpen,
        busy: pickingFolder,
        onPicked,
        onCancel: () => { setFlowOpen(false) },
        onError: () => { setFlowOpen(false); setError(t('addWorkspaceFailed')) },
      }, { fallback: null }))
  }

  return h('div', { className: 'dswt-sidebar' },
    compact && canCreate && h('button', {
      type: 'button', className: 'dswt-newSession', title: t('newSession'),
      onClick: () => { startNewSession(mode === 'workspace' ? activeWorkspace.workspaceId : undefined) },
    }, h(PlusIcon, { size: 14 }), h('span', { className: 'dswt-newSessionLabel' }, t('newSession'))),
    error !== null && h('div', { className: 'dswt-notice dswt-noticeError', role: 'alert' }, error),
    notice !== null && h('div', {
      className: cx('dswt-notice', notice.tone === 'error' && 'dswt-noticeError'),
      role: notice.tone === 'error' ? 'alert' : 'status',
    }, notice.text),
    directoryFlowAvailable && renderFactorySlot('directory.browser', {
      open: flowOpen,
      busy: pickingFolder,
      onPicked,
      onCancel: () => { setFlowOpen(false) },
      onError: () => { setFlowOpen(false); setError(t('addWorkspaceFailed')) },
    }, { fallback: null }),
    mode === 'home'
      ? h(HomeSidebarContent, {
        snapshot, state, query, setQuery, inputRef, onAddWorkspace, busyAdd: pickingFolder, openTab, t,
        directoryFlowAvailable, bindScrollerRef: scroller.bindScrollerRef,
      })
      : h(WorkspaceSidebarContent, {
        workspace: activeWorkspace, sessions, snapshot, query, setQuery, inputRef,
        showArchived, setShowArchived, current, t, openSession, unarchiveSession,
        archiveSession, pinSession, unpinSession,
        useSessionAccess: props.useSessionAccess, useSessionStatus, selectHome, setNotice,
        bindScrollerRef: scroller.bindScrollerRef,
        useMenuOpener: useContextMenuOpener, renderFactorySlot, useContextMenu,
      }))
}
