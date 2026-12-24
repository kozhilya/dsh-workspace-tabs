import React, { h, useCallback, useMemo, useState } from '../react.js'
import { HOME_PANEL_ID } from '../constants.js'
import { cx } from '../lib/cx.js'
import { workspaceTabStatus } from '../lib/status.js'
import { tabIconName, workspaceTitle } from '../lib/workspaces.js'
import { CloseIcon, DeepSeekIcon, PinIcon, TabGlyph, TabIcon } from './icons.js'
import { TabStatusMarker } from './TabStatusMarker.js'

export function TabBar(props) {
  const {
    useWorkspaceTabs, useWorkspaces, useSessions, useSessionStatus, usePanelInfo,
    openTab, closeTab, selectHome, moveTab, moveTabBy, openTabSettings, useContextMenu, t,
  } = props
  const state = useWorkspaceTabs(snapshot => snapshot)
  const workspaceSnapshot = useWorkspaces(snapshot => snapshot)
  const workspaces = workspaceSnapshot.items
  const archived = useMemo(
    () => new Set(workspaceSnapshot.archivedSessionIds),
    [workspaceSnapshot.archivedSessionIds],
  )
  const sessions = useSessions(snapshot => snapshot)
  const statuses = useSessionStatus(snapshot => snapshot)
  const panelId = usePanelInfo(info => info.activePanelId)
  const activeTab = panelId === HOME_PANEL_ID ? 'home' : (state.activeTab ?? 'home')
  const openTabs = state.openTabs.filter(id => workspaces.some(workspace => workspace.workspaceId === id))
  const [dragId, setDragId] = useState(null)
  const [drop, setDrop] = useState(null)
  const contextMenu = typeof useContextMenu === 'function' ? useContextMenu() : undefined
  const clearDrag = useCallback(() => {
    setDragId(null)
    setDrop(null)
  }, [])
  const isPinned = id => state.tabPrefs[id]?.pinned === true

  const moveFocus = (event, id) => {
    const list = event.currentTarget.closest('.dswt-tabs')
    if (list === null) return
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'))
    const index = tabs.indexOf(event.currentTarget)
    if (index < 0) return
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return
    event.preventDefault()
    tabs[next]?.focus()
  }

  const onTabKeyDown = (event, id) => {
    if (id !== 'home' && event.shiftKey && (event.ctrlKey || event.metaKey)
      && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      moveTabBy(id, event.key === 'ArrowRight' ? 1 : -1)
      return
    }
    if (event.key === 'F2' && id !== 'home') {
      event.preventDefault()
      openTabSettings(id)
      return
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      moveFocus(event, id)
      return
    }
    if ((event.key === 'Delete' || event.key === 'Backspace') && id !== 'home') {
      event.preventDefault()
      closeTab(id)
    }
  }

  const onDragStart = (event, id) => {
    setDragId(id)
    setDrop(null)
    try {
      event.dataTransfer.effectAllowed = 'move'
      event.dataTransfer.setData('text/plain', id)
    } catch (_error) {
      // Some embedded webviews do not expose a writable DataTransfer.
    }
  }

  const onDragOverTab = (event, id) => {
    if (dragId === null || dragId === id || id === 'home') return
    if (isPinned(dragId) !== isPinned(id)) return
    event.preventDefault()
    if (event.dataTransfer !== undefined && event.dataTransfer !== null) event.dataTransfer.dropEffect = 'move'
    const rect = event.currentTarget.getBoundingClientRect()
    const position = event.clientX < rect.left + rect.width / 2 ? 'before' : 'after'
    setDrop(current => (current !== null && current.id === id && current.position === position
      ? current : { id, position }))
  }

  const onDragLeaveTab = (event, id) => {
    if (event.currentTarget.contains(event.relatedTarget)) return
    setDrop(current => (current !== null && current.id === id ? null : current))
  }

  const onDropTab = (event, id) => {
    event.preventDefault()
    if (dragId !== null && dragId !== id && isPinned(dragId) === isPinned(id)) {
      const rect = event.currentTarget.getBoundingClientRect()
      const position = event.clientX < rect.left + rect.width / 2 ? 'before' : 'after'
      moveTab(dragId, id, position)
    }
    clearDrag()
  }

  const decorateTab = (id, tabProps) => contextMenu === undefined
    ? tabProps
    : contextMenu.getTriggerProps({ kind: 'workspaceTab', value: { workspaceId: id } }, tabProps)

  const homeActive = activeTab === 'home'
  return h('div', { className: 'dswt-tabBar' },
    h('div', { className: 'dswt-tabs', role: 'tablist', 'aria-label': t('tabsLabel') },
    h('div', { className: cx('dswt-tabWrap', homeActive && 'dswt-tabWrapActive') },
      h('button', {
        type: 'button', role: 'tab', className: cx('dswt-tab', 'dswt-tabCompact', homeActive && 'dswt-tabActive'),
        'aria-selected': homeActive, 'aria-label': t('home'), title: t('home'), 'data-tab-id': 'home',
        tabIndex: homeActive ? 0 : -1,
        onClick: () => { selectHome() }, onKeyDown: event => { onTabKeyDown(event, 'home') },
      }, h(DeepSeekIcon, { size: 17 }))),
    openTabs.map((id) => {
      const workspace = workspaces.find(item => item.workspaceId === id)
      if (workspace === undefined) return null
      const title = workspaceTitle(workspace, t)
      const active = activeTab === id
      const statusKind = workspaceTabStatus(workspace, sessions, statuses, archived)
      const prefs = state.tabPrefs[id] ?? {}
      const pinned = prefs.pinned === true
      const showLabel = !pinned || prefs.showLabel === true
      const compact = !showLabel
      const showPinBadge = pinned && showLabel
      const accessibleTitle = pinned ? t('tabPinnedTitle', { name: title }) : title
      const tabProps = decorateTab(id, {
          type: 'button', role: 'tab',
          className: cx('dswt-tab', active && 'dswt-tabActive', compact && 'dswt-tabCompact'),
          'aria-selected': active,
          'aria-label': compact ? accessibleTitle : undefined,
          tabIndex: active ? 0 : -1, title: accessibleTitle,
          'data-tab-id': id,
          'data-pinned': pinned ? 'true' : undefined,
          onClick: () => { openTab(id) },
          onKeyDown: event => { onTabKeyDown(event, id) },
          onAuxClick: (event) => { if (event.button === 1) { event.preventDefault(); closeTab(id) } },
      })
      return h('div', {
        key: id,
        className: cx(
          'dswt-tabWrap',
          active && 'dswt-tabWrapActive',
          dragId === id && 'dswt-tabWrapDragging',
          drop !== null && drop.id === id && (drop.position === 'before' ? 'dswt-tabWrapDropBefore' : 'dswt-tabWrapDropAfter'),
        ),
        draggable: true,
        onDragStart: event => { onDragStart(event, id) },
        onDragOver: event => { onDragOverTab(event, id) },
        onDragLeave: event => { onDragLeaveTab(event, id) },
        onDrop: event => { onDropTab(event, id) },
        onDragEnd: clearDrag,
      },
        h('button', tabProps,
          h('span', { className: 'dswt-tabIconWrap' },
            h(TabGlyph, { workspace, prefs, fallbackName: tabIconName(workspace, prefs), size: 16 }),
            showPinBadge && h('span', {
              className: 'dswt-tabPinBadge', role: 'img', 'aria-label': t('tabPinBadge'), title: t('tabPinBadge'),
            }, h(PinIcon, { size: 8 })),
            statusKind !== 'idle' && h('span', { className: 'dswt-tabStatusBadge' },
              h(TabStatusMarker, { kind: statusKind, t }))),
          showLabel && h('span', { className: 'dswt-tabTitle' }, title)),
        !pinned && h('button', {
          type: 'button', className: 'dswt-tabClose', 'aria-label': t('closeTab', { name: title }), title: t('closeTab', { name: title }),
          tabIndex: 0,
          onClick: (event) => { event.stopPropagation(); closeTab(id) },
        }, h(CloseIcon, { size: 12 })))
    })),
    activeTab !== 'home' && h('button', {
      type: 'button', className: 'dswt-tabTools', 'aria-label': t('tabSettings.open'), title: t('tabSettings.open'),
      onClick: () => { openTabSettings(activeTab) },
    }, h(TabIcon, { name: 'sliders', size: 16 })))
}

export function HeaderTabBar(props) {
  return h('div', { className: 'dswt-tabs-header' }, h(TabBar, props))
}
