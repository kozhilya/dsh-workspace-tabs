import React, { h, useEffect, useRef, useState } from '../../react.js'
import { CloseIcon } from '../icons.js'

/** Keep the dialog focus-trapped and Escape/backdrop dismissible, like the tab settings dialog. */
function useArchiveDialogLayer(dialogRef, onClose) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog === null || typeof document === 'undefined') return undefined
    const previous = document.activeElement
    const focusable = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
    const initial = dialog.querySelector('[data-archive-dialog-autofocus]') ?? dialog.querySelector(focusable) ?? dialog
    if (!dialog.contains(document.activeElement)) initial.focus({ preventScroll: true })
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return
      if (event.key === 'Escape' && !event.shiftKey) {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const items = Array.from(dialog.querySelectorAll(focusable)).filter(item => !item.closest('[inert], [hidden]'))
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (active === dialog || !dialog.contains(active)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [dialogRef])
}

/** One activity family's line: count and item labels (ids when unlabeled), matching the stock dialog wording. */
function activityLine(entry, t) {
  const items = entry.items ?? []
  const n = items.length
  const names = items.map(item => item.label ?? item.id).join(t('archiveListSeparator'))
  switch (entry.kind) {
    case 'turn': return t('archiveTurn')
    case 'subagent': return n === 1
      ? t('archiveSubagentsOne', { n, names })
      : t('archiveSubagentsOther', { n, names })
    case 'job': return n === 1
      ? t('archiveJobsOne', { n, names })
      : t('archiveJobsOther', { n, names })
    case 'schedule': return n === 1
      ? t('archiveSchedulesOne', { n, names })
      : t('archiveSchedulesOther', { n, names })
    default: return n === 1
      ? t('archiveOtherOne', { n, kind: entry.kind })
      : t('archiveOtherOther', { n, kind: entry.kind })
  }
}

function ArchiveConfirmDialog(props) {
  const { request, t, onClose, onConfirm } = props
  const dialogRef = useRef(null)
  useArchiveDialogLayer(dialogRef, onClose)
  const [archiving, setArchiving] = useState(false)
  const [error, setError] = useState(null)
  const close = () => {
    if (archiving) return
    onClose()
  }
  const confirm = () => {
    setArchiving(true)
    setError(null)
    Promise.resolve(onConfirm(request.sessionId)).then(() => {
      setArchiving(false)
      onClose()
    }).catch((reason) => {
      setArchiving(false)
      setError(reason instanceof Error ? reason.message : String(reason))
    })
  }
  const titleId = 'dswt-archive-dialog-title'
  return h('div', { className: 'dswt-dialogRoot' },
    h('div', { className: 'dswt-dialogMask', 'aria-hidden': 'true', onClick: close }),
    h('div', {
      ref: dialogRef, className: 'dswt-dialog', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': titleId, tabIndex: -1,
    },
    h('div', { className: 'dswt-dialogHeader' },
      h('h2', { id: titleId, className: 'dswt-dialogTitle' }, t('archiveConfirmTitle')),
      h('button', {
        type: 'button', className: 'dswt-dialogClose', 'aria-label': t('close'), title: t('close'),
        onClick: close,
      }, h(CloseIcon, { size: 14 }))),
    h('div', { className: 'dswt-dialogBody' },
      h('div', { className: 'dswt-archiveDesc' }, t('archiveConfirmDesc', { title: request.displayTitle })),
      h('div', { className: 'dswt-archiveActivityLabel' }, t('archiveConfirmActivity')),
      h('ul', { className: 'dswt-archiveActivity', 'aria-label': t('archiveConfirmActivity') },
        (request.activity ?? []).map((entry, index) => h('li', { key: `${entry.kind}-${index}` }, activityLine(entry, t)))),
      error !== null && h('div', { className: 'dswt-settingsError', role: 'alert' }, error)),
    h('div', { className: 'dswt-dialogFooter' },
      h('button', {
        type: 'button', className: 'dswt-primaryButton', 'data-archive-dialog-autofocus': 'true',
        disabled: archiving, onClick: close,
      }, t('cancel')),
      h('button', {
        type: 'button', className: 'dswt-primaryButton dswt-dangerButton', disabled: archiving,
        onClick: confirm,
      }, archiving ? t('archiveConfirmPending') : t('archiveConfirmAction')))))
}

export function ArchiveDialogHost(props) {
  const { useArchiveRequest, t, settleArchive, stopAndArchive } = props
  const request = useArchiveRequest(snapshot => snapshot)
  if (request === null || request === undefined) return null
  return h(ArchiveConfirmDialog, {
    key: request.sessionId,
    request,
    t,
    onClose: () => { settleArchive() },
    onConfirm: sessionId => stopAndArchive(sessionId),
  })
}
