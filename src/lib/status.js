export function relativeTimeLabel(updatedAt, t) {
  if (typeof updatedAt !== 'number' || !Number.isFinite(updatedAt)) return ''
  const seconds = Math.max(0, Math.floor((Date.now() - updatedAt) / 1000))
  if (seconds < 60) return t('timeNow')
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return t('timeMinutes', { n: minutes })
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return t('timeHours', { n: hours })
  return t('timeDays', { n: Math.floor(hours / 24) })
}

const PENDING_URGENCY = { approval: 1, question: 2, 'plan-review': 3 }

/**
 * DSH publishes pending interactions as domain objects carrying a `kind`
 * (`PendingApproval` / `PendingQuestion`), while earlier status fixtures used
 * the bare kind string. Normalize both to the presentation kind and ignore
 * anything outside the stock pending set so it cannot hide real work.
 */
function pendingInteractionKind(interaction) {
  if (typeof interaction === 'string') return PENDING_URGENCY[interaction] === undefined ? undefined : interaction
  if (interaction === null || typeof interaction !== 'object') return undefined
  const kind = interaction.kind
  return typeof kind === 'string' && PENDING_URGENCY[kind] !== undefined ? kind : undefined
}

/**
 * Aggregate one workspace's visible sessions into the primary tab status.
 * Precedence: a pending choice (approval, question, plan review) outranks an
 * answer (unread/failed completion), which outranks work in progress.
 * Pending kinds keep their stock relative order: plan review > question > approval.
 */
export function workspaceTabStatus(workspace, sessions, statuses, archived) {
  let pending
  let running = false
  let unread = false
  let failed = false
  for (const sessionId of workspace.sessionIds) {
    if (archived.has(sessionId)) continue
    const row = sessions.byId[sessionId]
    if (row === undefined || row.blank || row.origin === 'subagent' || row.origin === 'side') continue
    const status = statuses.get(sessionId)
    if (status === undefined) continue
    pending = moreUrgentPending(pending, pendingInteractionKind(status.pendingInteraction))
    if (status.running === true) {
      running = true
    }
    if (status.completionUnread === true) {
      if (status.completionFailed === true) failed = true
      else unread = true
    }
  }
  if (pending !== undefined) return pending
  if (failed || unread) return failed ? 'failed' : 'unread'
  if (running) return 'running'
  return 'idle'
}

function moreUrgentPending(current, candidate) {
  if (candidate === undefined) return current
  if (current === undefined) return candidate
  return PENDING_URGENCY[candidate] > PENDING_URGENCY[current] ? candidate : current
}

/** One Session row's primary status: pending choice > answer > running work. */
export function sessionRowStatus(sessionId, statuses) {
  const status = statuses.get(sessionId)
  if (status === undefined) return 'idle'
  const pending = pendingInteractionKind(status.pendingInteraction)
  if (pending !== undefined) return pending
  if (status.completionUnread === true) return status.completionFailed === true ? 'failed' : 'unread'
  if (status.running === true) return 'running'
  return 'idle'
}
