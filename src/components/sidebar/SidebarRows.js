import React, { h } from '../../react.js'
import { cx } from '../../lib/cx.js'
import { relativeTimeLabel } from '../../lib/status.js'
import { ArchiveIcon } from '../icons.js'
import { SearchField } from '../SearchField.js'
import { TabStatusMarker } from '../TabStatusMarker.js'

export function SessionRow(props) {
  const {
    row, archived, current, statusKind, t, openSession, useSessionAccess, unarchiveSession,
    onArchivedClick, onRestoreFailed,
  } = props
  const canRestore = useSessionAccess(row.id, 'workspace/unarchiveSession')
  const title = row.blank ? t('newSession') : (row.title || t('untitled'))
  const open = () => {
    if (archived) onArchivedClick()
    else openSession(row.id)
  }
  return h('div', {
    className: cx('dswt-row', current && !archived && 'dswt-rowSelected', archived && 'dswt-rowArchived'),
    role: 'treeitem',
    'aria-selected': current && !archived,
    'aria-description': archived ? t('archivedNotice') : undefined,
    tabIndex: 0,
    title: archived ? t('archivedNotice') : title,
    onClick: open,
    onKeyDown: (event) => {
      if (event.target !== event.currentTarget) return
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      open()
    },
  },
  !archived && !row.blank && h(TabStatusMarker, { kind: statusKind, t }),
  h('span', { className: 'dswt-rowTitle' }, title),
  !row.blank && h('span', { className: 'dswt-rowTime' }, relativeTimeLabel(row.updatedAt, t)),
  archived && canRestore && h('button', {
    type: 'button', className: 'dswt-restore', title: t('restore'),
    onClick: (event) => {
      event.stopPropagation()
      Promise.resolve(unarchiveSession(row.id)).catch(() => { onRestoreFailed() })
    },
  }, t('restore')))
}

export function SearchBoxRow(props) {
  const {
    query, setQuery, placeholder, ariaLabel, inputRef, archived, showArchived, onToggleArchived, t,
  } = props
  return h('div', { className: 'dswt-searchRow' },
    h(SearchField, { value: query, onChange: setQuery, placeholder, ariaLabel, inputRef }),
    archived && h('button', {
      type: 'button', className: 'dswt-iconButton',
      'aria-label': showArchived ? t('hideArchived') : t('showArchived'),
      'aria-pressed': showArchived,
      title: showArchived ? t('hideArchived') : t('showArchived'),
      onClick: onToggleArchived,
    }, h(ArchiveIcon, { size: 16 })))
}
