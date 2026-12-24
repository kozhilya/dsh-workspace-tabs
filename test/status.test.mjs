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

test('relativeTimeLabel formats minute, hour, and day distances', () => {
  const t = (key, params = {}) => `${key}:${params.n ?? ''}`
  const now = Date.now()
  assert.equal(relativeTimeLabel(now - 10_000, t), 'timeNow:')
  assert.equal(relativeTimeLabel(now - 5 * 60_000, t), 'timeMinutes:5')
  assert.equal(relativeTimeLabel(now - 3 * 3_600_000, t), 'timeHours:3')
  assert.equal(relativeTimeLabel(now - 2 * 86_400_000, t), 'timeDays:2')
  assert.equal(relativeTimeLabel(Number.NaN, t), '')
})
