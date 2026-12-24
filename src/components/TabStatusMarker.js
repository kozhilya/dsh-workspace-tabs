import React, { h } from '../react.js'

export function TabStatusMarker({ kind, t }) {
  if (kind === 'idle') return null
  const presentation = {
    approval: ['warning', t('status.waitingApproval')],
    question: ['warning', t('status.waitingAnswer')],
    'plan-review': ['warning', t('status.planReview')],
    running: ['ongoing', t('status.running')],
    failed: ['error', t('status.failed')],
    unread: ['done', t('status.unread')],
  }[kind]
  if (presentation === undefined) return null
  const [state, label] = presentation
  return h('span', {
    className: state === 'ongoing' ? 'dswt-statusSpinner' : 'dswt-statusDot',
    'data-state': state,
    role: 'img',
    'aria-label': label,
    title: label,
  })
}
