import { STORAGE_KEY } from '../constants.js'
import { TAB_ICON_SET } from '../icons/catalog.js'
import { normalizeCustomIcon } from './workspaces.js'

export function createStore(initial) {
  let current = initial
  const listeners = new Set()
  return {
    getSnapshot: () => current,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    set(next) {
      if (next === current) return
      current = next
      for (const listener of [...listeners]) listener()
    },
  }
}

function sameArray(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index])
}

function sameMap(left, right) {
  const leftKeys = Object.keys(left)
  return leftKeys.length === Object.keys(right).length
    && leftKeys.every(key => left[key] === right[key])
}

export function sameState(left, right) {
  return left.activeTab === right.activeTab
    && sameArray(left.openTabs, right.openTabs)
    && sameMap(left.lastSession, right.lastSession)
    && samePrefs(left.tabPrefs ?? {}, right.tabPrefs ?? {})
}

function samePrefs(left, right) {
  const keys = Object.keys(left)
  return keys.length === Object.keys(right).length && keys.every((key) => {
    const a = left[key]
    const b = right[key]
    return a === b || (a !== undefined && b !== undefined
      && a.pinned === b.pinned && a.showLabel === b.showLabel
      && a.icon === b.icon && a.customIcon === b.customIcon)
  })
}

/** Keep pinned tabs as a stable prefix while preserving each group's relative order. */
export function normalizeTabOrder(openTabs, tabPrefs) {
  const pinned = []
  const rest = []
  for (const id of openTabs) {
    if (tabPrefs[id]?.pinned === true) pinned.push(id)
    else rest.push(id)
  }
  return [...pinned, ...rest]
}

export function emptyState() {
  return { openTabs: [], activeTab: null, lastSession: {}, tabPrefs: {} }
}

export function loadState() {
  try {
    if (typeof localStorage === 'undefined') return emptyState()
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return emptyState()
    const parsed = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object' || parsed.version !== 1) return emptyState()
    const openTabs = Array.isArray(parsed.openTabs)
      ? [...new Set(parsed.openTabs.filter(value => typeof value === 'string'))]
      : []
    const activeTab = typeof parsed.activeTab === 'string' ? parsed.activeTab : null
    const lastSession = {}
    if (parsed.lastSession !== null && typeof parsed.lastSession === 'object') {
      for (const [workspaceId, sessionId] of Object.entries(parsed.lastSession)) {
        if (typeof sessionId === 'string') lastSession[workspaceId] = sessionId
      }
    }
    const tabPrefs = {}
    if (parsed.tabPrefs !== null && typeof parsed.tabPrefs === 'object') {
      for (const [workspaceId, value] of Object.entries(parsed.tabPrefs)) {
        if (value === null || typeof value !== 'object') continue
        const pref = {}
        if (typeof value.pinned === 'boolean') pref.pinned = value.pinned
        if (typeof value.showLabel === 'boolean') pref.showLabel = value.showLabel
        if (typeof value.icon === 'string' && TAB_ICON_SET.has(value.icon)) pref.icon = value.icon
        if (typeof value.customIcon === 'string') {
          const customIcon = normalizeCustomIcon(value.customIcon)
          if (customIcon !== undefined) pref.customIcon = customIcon
        }
        if (Object.keys(pref).length > 0) tabPrefs[workspaceId] = pref
      }
    }
    return { openTabs: normalizeTabOrder(openTabs, tabPrefs), activeTab, lastSession, tabPrefs }
  } catch (_error) {
    return emptyState()
  }
}

export function saveState(state) {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1,
      openTabs: state.openTabs,
      activeTab: state.activeTab,
      lastSession: state.lastSession,
      tabPrefs: state.tabPrefs,
    }))
  } catch (_error) {
    // A full or blocked storage must not break navigation.
  }
}
