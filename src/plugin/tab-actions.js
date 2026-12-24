import { TAB_ICON_SET } from '../icons/catalog.js'
import { normalizeTabOrder } from '../lib/state.js'
import { normalizeCustomIcon } from '../lib/workspaces.js'

/**
 * Tab state mutations: preferences, icons, pinning, ordering, and the
 * tab-settings dialog target. Navigation stays in the plugin entry point.
 */
export function createTabActions({ store, dialogStore, setState }) {
  const closeTabSettings = () => {
    if (dialogStore.getSnapshot().workspaceId !== null) dialogStore.set({ workspaceId: null })
  }
  const openTabSettings = (workspaceId) => {
    if (!store.getSnapshot().openTabs.includes(workspaceId)) return
    if (dialogStore.getSnapshot().workspaceId !== workspaceId) dialogStore.set({ workspaceId })
  }

  const insertTab = (openTabs, workspaceId, tabPrefs, atGroupBoundary = false) => {
    if (openTabs.includes(workspaceId)) return openTabs
    const tabs = [...openTabs]
    const pinned = tabPrefs[workspaceId]?.pinned === true
    if (pinned || atGroupBoundary) {
      const firstUnpinned = tabs.findIndex(id => tabPrefs[id]?.pinned !== true)
      tabs.splice(firstUnpinned < 0 ? tabs.length : firstUnpinned, 0, workspaceId)
      return tabs
    }
    tabs.push(workspaceId)
    return tabs
  }

  const setTabPrefs = (workspaceId, patch, reorder) => {
    const current = store.getSnapshot()
    const merged = { ...(current.tabPrefs[workspaceId] ?? {}), ...patch }
    if (typeof merged.pinned !== 'boolean') delete merged.pinned
    if (typeof merged.showLabel !== 'boolean') delete merged.showLabel
    if (typeof merged.icon !== 'string' || merged.icon === '') delete merged.icon
    if (typeof merged.customIcon !== 'string' || merged.customIcon === '') delete merged.customIcon
    const tabPrefs = { ...current.tabPrefs }
    if (Object.keys(merged).length === 0) delete tabPrefs[workspaceId]
    else tabPrefs[workspaceId] = merged
    let openTabs = current.openTabs
    if (reorder && openTabs.includes(workspaceId)) {
      openTabs = insertTab(openTabs.filter(id => id !== workspaceId), workspaceId, tabPrefs, true)
    }
    setState({ tabPrefs, openTabs })
  }

  const setTabIcon = (workspaceId, icon) => {
    if (icon !== undefined && !TAB_ICON_SET.has(icon)) return
    setTabPrefs(workspaceId, { icon, customIcon: undefined }, false)
  }

  const setTabCustomIcon = (workspaceId, value) => {
    const current = store.getSnapshot()
    if (!current.openTabs.includes(workspaceId)) return false
    if (value === undefined) {
      setTabPrefs(workspaceId, { customIcon: undefined }, false)
      return true
    }
    const customIcon = normalizeCustomIcon(value)
    if (customIcon === undefined) return false
    // A custom image becomes the tab's icon; clear the built-in choice so
    // removing the custom source later falls back to the workspace default.
    setTabPrefs(workspaceId, { customIcon, icon: undefined }, false)
    return true
  }

  const setTabPinned = (workspaceId, pinned) => {
    const current = store.getSnapshot()
    if (!current.openTabs.includes(workspaceId)) return
    if ((current.tabPrefs[workspaceId]?.pinned === true) === pinned) return
    setTabPrefs(workspaceId, { pinned: pinned === true }, true)
  }

  const setTabShowLabel = (workspaceId, showLabel) => {
    const current = store.getSnapshot()
    if (!current.openTabs.includes(workspaceId)) return
    if ((current.tabPrefs[workspaceId]?.showLabel === true) === showLabel) return
    setTabPrefs(workspaceId, { showLabel: showLabel === true }, false)
  }

  const moveTab = (dragId, targetId, position) => {
    if (dragId === targetId) return
    const current = store.getSnapshot()
    if (!current.openTabs.includes(dragId) || !current.openTabs.includes(targetId)) return
    const pinned = id => current.tabPrefs[id]?.pinned === true
    if (pinned(dragId) !== pinned(targetId)) return
    const tabs = current.openTabs.filter(id => id !== dragId)
    const targetIndex = tabs.indexOf(targetId)
    if (targetIndex < 0) return
    tabs.splice(targetIndex + (position === 'after' ? 1 : 0), 0, dragId)
    setState({ openTabs: normalizeTabOrder(tabs, current.tabPrefs) })
  }

  const moveTabBy = (workspaceId, step) => {
    const current = store.getSnapshot()
    const index = current.openTabs.indexOf(workspaceId)
    if (index < 0) return
    const pinned = id => current.tabPrefs[id]?.pinned === true
    const direction = step > 0 ? 1 : -1
    const targetId = current.openTabs[index + direction]
    if (targetId === undefined || pinned(targetId) !== pinned(workspaceId)) return
    moveTab(workspaceId, targetId, direction > 0 ? 'after' : 'before')
  }

  return {
    insertTab,
    closeTabSettings,
    openTabSettings,
    setTabIcon,
    setTabCustomIcon,
    setTabPinned,
    setTabShowLabel,
    moveTab,
    moveTabBy,
  }
}
