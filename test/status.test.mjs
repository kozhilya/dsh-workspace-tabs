import test from 'node:test'
import assert from 'node:assert/strict'

import { sessionRowStatus, workspaceTabStatus, relativeTimeLabel } from '../src/lib/status.js'

function snapshot(statuses) {
  const sessions = {
    byId: {
      running: { id: 'running' },
      unread: { id: 'unread' },
      failed: { id: 'failed' },
      approval: { id: 'approval' },
      question: { id: 'question' },
      plan: { id: 'plan' },
      blank: { id: 'blank', blank: true },
      subagent: { id: 'subagent', origin: 'subagent' },
      archived: { id: 'archived' },
    },
  }
  return {
    workspace: {
      sessionIds: ['running', 'unread', 'failed', 'approval', 'question', 'plan', 'blank', 'subagent', 'archived'],
    },
    sessions,
    statuses: new Map(Object.entries(statuses)),
    archived: new Set(['archived']),
  }
}

const running = { running: true }
const unread = { completionUnread: true }
const failed = { completionUnread: true, completionFailed: true }
const approval = { pendingInteraction: 'approval' }
const question = { pendingInteraction: 'question' }
const plan = { pendingInteraction: 'plan-review' }

test('workspace tab status prefers pending choices, then answers, then running work', () => {
  const runningOnly = snapshot({ running: { running: true }, unread: { completionUnread: false } })
  assert.equal(workspaceTabStatus(runningOnly.workspace, runningOnly.sessions, runningOnly.statuses, runningOnly.archived), 'running')

  const withUnread = snapshot({ running, unread })
  assert.equal(workspaceTabStatus(withUnread.workspace, withUnread.sessions, withUnread.statuses, withUnread.archived), 'unread')

  const withFailed = snapshot({ failed, unread, running })
  assert.equal(workspaceTabStatus(withFailed.workspace, withFailed.sessions, withFailed.statuses, withFailed.archived), 'failed')

  const withPending = snapshot({ running, failed, unread, approval })
  assert.equal(workspaceTabStatus(withPending.workspace, withPending.sessions, withPending.statuses, withPending.archived), 'approval')
})

test('workspace tab status keeps the stock pending order: plan review > question > approval', () => {
  const all = snapshot({ approval, question, plan, failed, running })
  assert.equal(workspaceTabStatus(all.workspace, all.sessions, all.statuses, all.archived), 'plan-review')

  const two = snapshot({ approval, question })
  assert.equal(workspaceTabStatus(two.workspace, two.sessions, two.statuses, two.archived), 'question')
})

test('workspace tab status ignores blank, subagent, archived, and unknown sessions', () => {
  const ignored = snapshot({
    blank: approval,
    subagent: approval,
    archived: approval,
  })
  assert.equal(workspaceTabStatus(ignored.workspace, ignored.sessions, ignored.statuses, ignored.archived), 'idle')
})

test('session row status follows the same priority order', () => {
  const statuses = new Map(Object.entries({
    running: { running: true },
    unread: { completionUnread: true },
    failed: { completionUnread: true, completionFailed: true, running: true },
    pending: { pendingInteraction: 'question', completionUnread: true, running: true },
    idle: {},
  }))
  assert.equal(sessionRowStatus('running', statuses), 'running')
  assert.equal(sessionRowStatus('unread', statuses), 'unread')
  assert.equal(sessionRowStatus('failed', statuses), 'failed')
  assert.equal(sessionRowStatus('pending', statuses), 'question')
  assert.equal(sessionRowStatus('idle', statuses), 'idle')
  assert.equal(sessionRowStatus('missing', statuses), 'idle')
})

test('pending interactions published by DSH as objects render as their kind', () => {
  const dshApproval = { kind: 'approval', key: 'approval:1', sessionId: 'approval', toolName: 'pwsh' }
  const dshQuestion = { kind: 'question', key: 'question:approval:1', sessionId: 'question' }
  const dshPlanReview = { kind: 'plan-review', key: 'question:plan:1', sessionId: 'plan' }
  const toStatus = interaction => ({ pendingInteraction: interaction, running: true, completionUnread: false })
  const statuses = new Map([
    ['approval', toStatus(dshApproval)],
    ['question', toStatus(dshQuestion)],
    ['plan', toStatus(dshPlanReview)],
  ])

  assert.equal(sessionRowStatus('approval', statuses), 'approval')
  assert.equal(sessionRowStatus('question', statuses), 'question')
  assert.equal(sessionRowStatus('plan', statuses), 'plan-review')

  const approvalOnly = snapshot({ approval: toStatus(dshApproval) })
  assert.equal(workspaceTabStatus(approvalOnly.workspace, approvalOnly.sessions, approvalOnly.statuses, approvalOnly.archived), 'approval')

  const all = snapshot({
    approval: toStatus(dshApproval),
    question: toStatus(dshQuestion),
    plan: toStatus(dshPlanReview),
    failed,
    running,
  })
  assert.equal(workspaceTabStatus(all.workspace, all.sessions, all.statuses, all.archived), 'plan-review')
})

test('pending interactions without a known kind do not mask unread or running work', () => {
  const statuses = new Map([
    ['running', { pendingInteraction: { kind: 'automation', key: 'automation:1' }, running: true }],
    ['unread', { pendingInteraction: null, completionUnread: true }],
    ['failed', { pendingInteraction: {}, completionUnread: true, completionFailed: true }],
  ])
  assert.equal(sessionRowStatus('running', statuses), 'running')
  assert.equal(sessionRowStatus('unread', statuses), 'unread')
  assert.equal(sessionRowStatus('failed', statuses), 'failed')

  const unknownOnly = snapshot({ running: { pendingInteraction: { kind: 'automation' }, running: true } })
  assert.equal(workspaceTabStatus(unknownOnly.workspace, unknownOnly.sessions, unknownOnly.statuses, unknownOnly.archived), 'running')
  assert.equal(workspaceTabStatus(snapshot({}).workspace, snapshot({}).sessions, snapshot({}).statuses, snapshot({}).archived), 'idle')
})

test('relativeTimeLabel formats minute, hour, and day distances', () => {
  const t = (key, params = {}) => `${key}:${params.n ?? ''}`
  const now = Date.now()
  assert.equal(relativeTimeLabel(now - 10_000, t), 'timeNow:')
  assert.equal(relativeTimeLabel(now - 5 * 60_000, t), 'timeMinutes:5')
  assert.equal(relativeTimeLabel(now - 3 * 3_600_000, t), 'timeHours:3')
  assert.equal(relativeTimeLabel(now - 2 * 86_400_000, t), 'timeDays:2')
  assert.equal(relativeTimeLabel(Number.NaN, t), '')
})
