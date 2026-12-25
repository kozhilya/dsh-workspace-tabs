import React, { h, useId } from '../../react.js'
import { cx } from '../../lib/cx.js'
import { relativeTimeLabel } from '../../lib/status.js'
import { ArchiveIcon, RowArchiveIcon, RowPinIcon, RowUnarchiveIcon } from '../icons.js'
import { SearchField } from '../SearchField.js'
import { TabStatusMarker } from '../TabStatusMarker.js'

/**
 * One top-level session row: leading 16px status/decoration cell, title,
 * resting time + pin marker, and the hover action strip (context-menu
 * ellipsis, archive/unarchive, pin/unpin) matching the stock workspace
 * browser's session row behaviour.
 */
export function SessionRow(props) {
  const {
    row, archived, current, pinned, statusKind, t, openSession, useSessionAccess,
    archiveSession, unarchiveSession, pinSession, unpinSession, onArchivedClick,
    useMenuOpener, renderFactorySlot, useContextMenu,
    onArchiveSuccess, onArchiveFailed, onRestoreSuccess, onRestoreFailed, onPinFailed,
  } = props
  const title = row.blank ? t('newSession') : (row.title || t('untitled'))
  const target = row.blank ? undefined : {
    kind: 'session',
    value: { sessionId: row.id, displayTitle: row.title ?? '' },
  }
  const menuOpener = useId()
  const useMenu = useMenuOpener ?? (() => false)
  const menuOpen = useMenu(opener => opener === menuOpener)
  const useMenuBindings = useContextMenu ?? (() => undefined)
  const menuBindings = useMenuBindings()
  const canArchive = useSessionAccess(row.id, archived ? 'workspace/unarchiveSession' : 'workspace/archiveSession')
  const canPinAccess = useSessionAccess(row.id, pinned ? 'workspace/unpinSession' : 'workspace/pinSession')
  const canPin = !archived && canPinAccess
  const open = () => {
    if (archived) onArchivedClick()
    else openSession(row.id)
  }
  const triggerProps = target !== undefined && menuBindings !== undefined
    ? menuBindings.getTriggerProps(target, {
      onKeyDown: (event) => {
        if (event.target !== event.currentTarget) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        event.preventDefault()
        open()
      },
    }, menuOpener)
    : {
      onKeyDown: (event) => {
        if (event.target !== event.currentTarget) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        open()
      },
    }
  return h('div', {
    className: cx('dswt-row', current && !archived && 'dswt-rowSelected', archived && 'dswt-rowArchived', menuOpen && 'dswt-rowMenuOpen'),
    role: 'treeitem',
    'data-row-key': `session:${row.id}`,
    'aria-selected': current && !archived,
    'aria-description': archived ? t('archivedNotice') : undefined,
    tabIndex: 0,
    title,
    onClick: open,
    ...triggerProps,
  },
  h('span', { className: 'dswt-rowSlot' },
    !archived && !row.blank
      ? h(TabStatusMarker, { kind: statusKind, t })
      : null),
  h('span', { className: 'dswt-rowTitle' }, title),
  !row.blank && h('span', { className: 'dswt-rowResting' },
    h('span', { className: 'dswt-rowTime' }, relativeTimeLabel(row.updatedAt, t)),
    pinned && !archived && h('span', { className: 'dswt-pinIndicator', role: 'img', 'aria-label': t('rowPinned'), title: t('rowPinned') },
      h(RowPinIcon, { size: 14, filled: true }))),
  !row.blank && h('span', { className: 'dswt-rowActions', onClick: (event) => { event.stopPropagation() } },
    typeof renderFactorySlot === 'function' && h('span', null,
      renderFactorySlot('contextMenu.button', {
        target,
        label: t('sessionActions', { name: title }),
        size: 'row',
        opener: menuOpener,
      })),
    h('span', { className: 'dswt-rowQuickActions' },
      canArchive && h('button', {
        type: 'button', className: 'dswt-rowIconButton',
        'aria-label': archived ? t('menuUnarchiveSession') : t('menuArchiveSession'),
        title: archived ? t('actionsUnarchive') : t('actionsArchive'),
        onClick: () => {
          if (archived) {
            Promise.resolve(unarchiveSession(row.id)).then(() => { onRestoreSuccess() }).catch(() => { onRestoreFailed() })
            return
          }
          Promise.resolve(archiveSession(row.id)).then((result) => {
            if (result !== 'refused') onArchiveSuccess()
          }).catch(() => { onArchiveFailed() })
        },
      }, h(archived ? RowUnarchiveIcon : RowArchiveIcon, { size: 14 })),
      canPin && h('button', {
        type: 'button', className: cx('dswt-rowIconButton', pinned && 'dswt-pinAction'),
        'aria-label': pinned ? t('menuUnpinSession') : t('menuPinSession'),
        title: pinned ? t('actionsUnpin') : t('actionsPin'),
        onClick: () => {
          const action = pinned ? unpinSession : pinSession
          Promise.resolve(action(row.id)).catch(() => { onPinFailed(pinned) })
        },
      }, h(RowPinIcon, { size: 14, filled: pinned })))))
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
