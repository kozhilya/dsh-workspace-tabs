import { TAB_ICON_SET } from '../icons/catalog.js'

function basename(path) {
  const value = String(path ?? '').replace(/[\\/]+$/, '')
  const index = Math.max(value.lastIndexOf('/'), value.lastIndexOf('\\'))
  return value.slice(index + 1) || value
}

export function workspaceTitle(workspace, t) {
  const title = workspace.title || basename(workspace.path)
  return title === 'default-workspace' ? t('defaultWorkspace') : title
}

/** The automatic first-use workspace keeps its stored title; DSH displays it as the default workspace. */
export function isDefaultWorkspace(workspace) {
  return workspace !== undefined && workspace !== null
    && (workspace.title || basename(workspace.path)) === 'default-workspace'
}

export function defaultTabIcon(workspace) {
  return isDefaultWorkspace(workspace) ? 'house' : 'folder'
}

export function tabIconName(workspace, prefs) {
  return typeof prefs?.icon === 'string' && TAB_ICON_SET.has(prefs.icon) ? prefs.icon : defaultTabIcon(workspace)
}

const CUSTOM_ICON_MAX_LENGTH = 4096

function isAbsoluteIconPath(value) {
  return value.startsWith('/') || /^[A-Za-z]:[\\/]/.test(value) || value.startsWith('\\\\')
}

/**
 * A custom tab icon is either an absolute file path on the Host or an
 * http(s) image URL. Returns the normalized source, or undefined when the
 * value cannot name an image.
 */
export function normalizeCustomIcon(value) {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  if (trimmed === '' || trimmed.length > CUSTOM_ICON_MAX_LENGTH) return undefined
  if (/[\u0000-\u001f\u007f]/.test(trimmed)) return undefined
  if (isAbsoluteIconPath(trimmed)) return trimmed
  try {
    const url = new URL(trimmed)
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname !== '') return url.href
  } catch (_error) {
    // Not an absolute URL; the value is not a usable icon source.
  }
  return undefined
}

/** Image source for a custom icon: the remote URL as-is, or DSH's authenticated local file route. */
export function customIconImageUrl(value) {
  const normalized = normalizeCustomIcon(value)
  if (normalized === undefined) return undefined
  if (/^https?:\/\//i.test(normalized)) return normalized
  if (typeof document === 'undefined' || typeof document.baseURI !== 'string') return undefined
  try {
    return new URL(`api/file?path=${encodeURIComponent(normalized)}`, document.baseURI).href
  } catch (_error) {
    return undefined
  }
}

export function findWorkspace(workspaces, sessionId) {
  const id = typeof sessionId === 'string' ? sessionId : undefined
  if (id === undefined) return undefined
  return workspaces.items.find(item => item.sessionIds.includes(id))
}

export function currentSessionId(list) {
  let session = Object.values(list.byId).find(row => row.retainedBy !== undefined && (row.retainedBy.mainView ?? 0) > 0)
  const seen = new Set()
  while (session !== undefined && (session.origin === 'subagent' || session.origin === 'side')
    && session.parentId !== undefined && !seen.has(session.id)) {
    seen.add(session.id)
    const parent = list.byId[session.parentId]
    if (parent === undefined) break
    session = parent
  }
  return session === undefined ? undefined : session.id
}
