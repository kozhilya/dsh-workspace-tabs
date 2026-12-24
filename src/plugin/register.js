import { HOME_PANEL_ID, NS, SETTINGS_NS } from '../constants.js'
import { HomePanel, HomeStart } from '../components/HomePanel.js'
import { CompactNewSessionRow, StartupViewRow } from '../components/SettingsRows.js'
import { HeaderTabBar } from '../components/TabBar.js'
import { TabDialogHost } from '../components/TabSettingsDialog.js'
import { NewSessionHoc } from '../components/sidebar/NewSessionHoc.js'
import { SidebarBrowser } from '../components/sidebar/SidebarBrowser.js'

/** Registers slot components, the tab context menu, and settings rows. */
export function registerUi(ctx, {
  store, dialogStore, compactRef, startupRef, t, showHomePanel, setHomePanelReady, isBootstrapped,
  openWorkspaceTab, closeTab, moveTab, moveTabBy, openTabSettings, closeTabSettings,
  setTabIcon, setTabCustomIcon, setTabPinned, setTabShowLabel,
  selectHome, openSession, startNewSession, openWorkspaceFromHome, addWorkspace, unarchiveSession,
}) {
  const directoryFlowSource = {
    getSnapshot: () =>
      ctx.slots.snapshot('factory:directory.browser').length > 0
      && ctx.slots.entries('sidebar.workspaces.directoryFlow').length > 0,
    subscribe: (listener) => {
      const disposeSlot = ctx.slots.subscribe('sidebar.workspaces.directoryFlow', listener)
      const disposeFactory = typeof ctx.slots.subscribeFactory === 'function'
        ? ctx.slots.subscribeFactory('directory.browser', listener)
        : () => {}
      return () => { disposeSlot(); disposeFactory() }
    },
  }
  const uiInjected = () => ({
    hooks: {
      workspaceTabs: store,
      tabDialog: dialogStore,
      compactNewSession: compactRef,
      directoryFlow: directoryFlowSource,
    },
    openTab: openWorkspaceTab,
    closeTab,
    moveTab,
    moveTabBy,
    openTabSettings,
    closeTabSettings,
    setTabIcon,
    setTabCustomIcon,
    setTabPinned,
    setTabShowLabel,
    selectHome,
    openSession,
    startNewSession,
    openWorkspaceFromHome,
    addWorkspace,
    unarchiveSession,
  })

  ctx.slots.inject('conversation.header.leading', () => ctx.slots.register({
    name: 'conversation.header.leading',
    locale: NS,
    inject: uiInjected,
  }, HeaderTabBar))

  ctx.slots.inject('main', () => {
    const dispose = ctx.slots.register({
      name: 'main',
      key: HOME_PANEL_ID,
      locale: NS,
      inject: uiInjected,
      children: {
        'workspace-tabs.home.start': { kind: 'single', scope: 'session-maybe' },
      },
    }, HomePanel)
    setHomePanelReady(true)
    if (isBootstrapped() && store.getSnapshot().activeTab === 'home') showHomePanel()
    return () => {
      setHomePanelReady(false)
      dispose()
    }
  })

  ctx.slots.inject('workspace-tabs.home.start', () => ctx.slots.register({
    name: 'workspace-tabs.home.start',
    locale: NS,
    inject: uiInjected,
  }, HomeStart))

  ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register({
    name: 'sidebar.workspaces',
    priority: -1,
    locale: NS,
    inject: uiInjected,
  }, SidebarBrowser))

  ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
    name: 'sidebar.session.action',
    id: 'workspace-tabs-new-session',
    order: 0,
    inject: () => ({ hooks: { compactNewSession: compactRef } }),
  }, NewSessionHoc))

  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay',
    id: 'workspace-tabs-tab-dialog',
    order: 100,
    locale: NS,
    inject: uiInjected,
  }, TabDialogHost))

  ctx.inject(['contextMenus'], (scope) => {
    scope.effect(() => scope.contextMenus.register({
      id: 'workspace-tabs-tab',
      target: 'workspaceTab',
      order: 0,
      observe: () => [store],
      resolve: (target) => {
        const workspaceId = target !== null && typeof target === 'object' ? target.workspaceId : undefined
        if (typeof workspaceId !== 'string' || !store.getSnapshot().openTabs.includes(workspaceId)) return []
        const pref = store.getSnapshot().tabPrefs[workspaceId] ?? {}
        const pinned = pref.pinned === true
        const actions = [
          {
            id: 'settings',
            label: t('tabSettings.open'),
            run: () => { openTabSettings(workspaceId) },
          },
          {
            id: 'pin',
            label: pinned ? t('tabSettings.unpin') : t('tabSettings.pin'),
            run: () => { setTabPinned(workspaceId, !pinned) },
          },
          ...(pinned ? [{
            id: 'show-title',
            label: pref.showLabel === true ? t('tabMenu.hideTitle') : t('tabMenu.showTitle'),
            run: () => { setTabShowLabel(workspaceId, pref.showLabel !== true) },
          }] : []),
          {
            id: 'close',
            label: t('tabMenu.close'),
            separatorBefore: true,
            run: () => { closeTab(workspaceId) },
          },
        ]
        return actions
      },
    }), 'workspace-tabs: tab context menu')
  })

  ctx.inject(['configForms'], (scope) => {
    const form = scope.configForms.get(SETTINGS_NS)
    scope.effect(() => scope.configForms.whileServed([SETTINGS_NS], () => scope.slots.inject('settings.general.item', function* () {
      yield scope.slots.register({
        name: 'settings.general.item',
        id: 'workspace-tabs-startup',
        order: 20,
        locale: NS,
        inject: () => ({
          hooks: { startupView: startupRef },
          setStartupView: value => form.set('startupView', value),
        }),
      }, StartupViewRow)
      yield scope.slots.register({
        name: 'settings.general.item',
        id: 'workspace-tabs-compact-new-session',
        order: 21,
        locale: NS,
        inject: () => ({
          hooks: { compactNewSession: compactRef },
          setCompactNewSession: value => form.set('compactNewSession', value),
        }),
      }, CompactNewSessionRow)
    })), 'workspace-tabs: settings rows')
  })
}
