import React, { h, useMemo } from '../../react.js'
import { sessionRowStatus } from '../../lib/status.js'
import { workspaceTitle } from '../../lib/workspaces.js'
import { HomeIcon } from '../icons.js'
import { SearchBoxRow, SessionRow } from './SidebarRows.js'

export function WorkspaceSidebarContent(props) {
  const {
    workspace, sessions, snapshot, query, setQuery, inputRef, showArchived, setShowArchived,
    current, t, openSession, unarchiveSession, archiveSession, pinSession, unpinSession,
    useSessionAccess, useSessionStatus, selectHome, setNotice,
    bindScrollerRef, useMenuOpener, renderFactorySlot, useContextMenu,
  } = props
  const statuses = useSessionStatus(snapshot => snapshot)
  const archived = useMemo(() => new Set(snapshot.archivedSessionIds), [snapshot.archivedSessionIds])
  const pinnedIndex = useMemo(() => {
    const map = new Map()
    snapshot.pinnedSessionIds.forEach((id, index) => map.set(id, index))
    return map
  }, [snapshot.pinnedSessionIds])
  const orderIndex = useMemo(() => {
    const map = new Map()
    workspace.sessionIds.forEach((id, index) => map.set(id, index))
    return map
  }, [workspace.sessionIds])
  const normalized = query.trim().toLowerCase()

  const candidates = workspace.sessionIds
    .map(id => sessions.byId[id])
    .filter(row => row !== undefined)
    .filter(row => !row.blank || row.id === current)
  const visible = candidates
    .filter(row => showArchived || !archived.has(row.id))
    .filter((row) => {
      if (normalized === '') return true
      const title = row.title || t('untitled')
      return title.toLowerCase().includes(normalized) || row.id.toLowerCase().includes(normalized)
    })
    .sort((left, right) => {
      const leftPinned = pinnedIndex.get(left.id)
      const rightPinned = pinnedIndex.get(right.id)
      if (leftPinned !== undefined && rightPinned !== undefined) return leftPinned - rightPinned
      if (leftPinned !== undefined) return -1
      if (rightPinned !== undefined) return 1
      return (orderIndex.get(left.id) ?? 0) - (orderIndex.get(right.id) ?? 0)
    })

  const archivedCount = candidates.filter(row => archived.has(row.id)).length
  const visibleCandidates = candidates.filter(row => showArchived || !archived.has(row.id))
  return h(React.Fragment, null,
    h('div', { className: 'dswt-sectionHeader', 'data-sidebar-workspace-header': '' },
      h('button', {
        type: 'button', className: 'dswt-iconButton', 'aria-label': t('home'), title: t('home'),
        onClick: () => { selectHome() },
      }, h(HomeIcon, { size: 16 })),
      h('span', { className: 'dswt-sectionTitle' }, workspaceTitle(workspace, t))),
    h(SearchBoxRow, {
      query, setQuery, placeholder: t('searchSessions'), ariaLabel: t('searchSessions'), inputRef,
      archived: archivedCount > 0, showArchived, onToggleArchived: () => { setShowArchived(value => !value) }, t,
    }),
    h('div', { ref: bindScrollerRef, className: 'dswt-listArea', role: 'tree', 'aria-label': t('sessions'), 'data-sidebar-list-area': '' },
      candidates.length === 0
        ? h('div', { className: 'dswt-empty' }, t('noSessions'))
        : visibleCandidates.length === 0 && archivedCount > 0 && !showArchived
          ? h('div', { className: 'dswt-empty' }, t('archivedHidden', { n: archivedCount }))
          : visible.length === 0
            ? h('div', { className: 'dswt-empty' }, t('noSessionsMatch'))
          : visible.map(row => h(SessionRow, {
            key: row.id,
            row,
            archived: archived.has(row.id),
            current: row.id === current,
            pinned: pinnedIndex.has(row.id),
            statusKind: sessionRowStatus(row.id, statuses),
            t,
            openSession,
            useSessionAccess,
            archiveSession,
            unarchiveSession,
            pinSession,
            unpinSession,
            onArchivedClick: () => { setNotice(t('archivedNotice')) },
            onArchiveSuccess: () => { setNotice(t('archiveDone')) },
            onArchiveFailed: () => { setNotice({ text: t('archiveFailed'), tone: 'error' }) },
            onRestoreSuccess: () => { setNotice(t('restoreDone')) },
            onRestoreFailed: () => { setNotice({ text: t('restoreFailed'), tone: 'error' }) },
            onPinFailed: wasPinned => { setNotice({ text: wasPinned ? t('unpinFailed') : t('pinFailed'), tone: 'error' }) },
            useMenuOpener,
            renderFactorySlot,
            useContextMenu,
          }))))
}
