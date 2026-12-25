import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const clientPath = fileURLToPath(new URL('../client.js', import.meta.url))
const stylesPath = fileURLToPath(new URL('../src/styles.css', import.meta.url))

function memoryStorage() {
  const entries = new Map()
  return {
    entries,
    getItem: key => (entries.has(key) ? entries.get(key) : null),
    setItem: (key, value) => { entries.set(key, String(value)) },
    removeItem: key => { entries.delete(key) },
  }
}

function loadBundle() {
  const loads = []
  const react = {
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
    useCallback: fn => fn,
    useEffect: () => {},
    useMemo: fn => fn(),
    useRef: value => ({ current: value }),
    useState: initial => [typeof initial === 'function' ? initial() : initial, () => {}],
  }
  const context = vm.createContext({
    window: { __ModuleLoader__: { load(definition) { loads.push(definition) } } },
    URL,
    setTimeout,
    clearTimeout,
    console,
  })
  vm.runInContext(readFileSync(clientPath, 'utf8'), context, { filename: 'client.js' })
  assert.equal(loads.length, 1)
  const definition = loads[0]
  assert.equal(definition.id, 'dsh-workspace-tabs')
  assert.equal(typeof definition.factory, 'function')
  const requested = []
  const module = definition.factory((id) => {
    requested.push(id)
    if (id === 'react') return react
    throw new Error(`unexpected module request: ${id}`)
  })
  return { module, requested, context }
}

function createHarness() {
  const calls = {
    styles: [],
    locales: [],
    slots: [],
    menus: [],
    configForms: [],
    effects: [],
    selectPanel: [],
    openSession: [],
    startSession: [],
    openWorkspace: [],
    unarchiveSession: [],
    createdPaths: [],
  }
  const listeners = { workspaces: new Set(), sessions: new Set(), panel: new Set() }
  let panel = { activePanelId: null }
  let workspaces = {
    phase: 'ready',
    items: [
      { workspaceId: 'default-ws', title: 'default-workspace', path: 'C:\\default', sessionIds: [] },
      { workspaceId: 'a', title: 'Alpha', path: 'C:\\a', sessionIds: ['s1', 's2'] },
      { workspaceId: 'b', title: 'Beta', path: 'C:\\b', sessionIds: ['s3'] },
    ],
    archivedSessionIds: [],
    pinnedSessionIds: [],
  }
  let sessions = {
    phase: 'ready',
    ids: ['s1', 's2', 's3'],
    byId: {
      s1: { id: 's1', title: 'One', updatedAt: 1, retainedBy: { mainView: 1 } },
      s2: { id: 's2', title: 'Two', updatedAt: 2 },
      s3: { id: 's3', title: 'Three', updatedAt: 3 },
    },
  }

  const document = {
    baseURI: 'http://localhost/',
    createElement(tag) {
      const element = {
        tag,
        textContent: '',
        remove() { calls.styles = calls.styles.filter(item => item !== element) },
      }
      return element
    },
    head: { appendChild(element) { calls.styles.push(element) } },
    addEventListener() {},
    removeEventListener() {},
    activeElement: null,
  }
  const localStorage = memoryStorage()

  function effect(fn, label) {
    const cleanup = fn()
    calls.effects.push({ label, cleanup })
    return cleanup
  }

  const contextMenusScope = {
    effect,
    contextMenus: {
      register(config) {
        calls.menus.push(config)
        return () => {}
      },
    },
  }

  const configFormsScope = {
    effect,
    configForms: {
      get(namespace) {
        calls.configForms.push({ get: namespace })
        return { set: (key, value) => { calls.configForms.push({ set: [namespace, key, value] }); return Promise.resolve(true) } }
      },
      whileServed(namespaces, callback) {
        calls.configForms.push({ whileServed: namespaces })
        callback()
        return () => {}
      },
    },
    slots: {
      inject(name, generator) {
        const disposers = []
        for (const disposer of generator()) disposers.push(disposer)
        calls.configForms.push({ inject: name, disposers: disposers.length })
        return () => {}
      },
      register(config, component) {
        calls.slots.push({ config, component })
        return () => {}
      },
    },
  }

  const ctx = {
    effect,
    locale: {
      register(namespace, language, dictionary) {
        calls.locales.push({ namespace, language, dictionary })
        return () => {}
      },
      bind(namespace) {
        return (key, params) => (params === undefined ? key : `${key} ${JSON.stringify(params)}`)
      },
    },
    workspaces: {
      list: {
        getSnapshot: () => workspaces,
        subscribe(listener) {
          listeners.workspaces.add(listener)
          return () => listeners.workspaces.delete(listener)
        },
      },
      async create(options) {
        calls.createdPaths.push(options.path)
        return { workspaceId: 'created' }
      },
    },
    sessions: {
      list: {
        getSnapshot: () => sessions,
        subscribe(listener) {
          listeners.sessions.add(listener)
          return () => listeners.sessions.delete(listener)
        },
      },
    },
    layout: {
      panelInfo: {
        getSnapshot: () => panel,
        subscribe(listener) {
          listeners.panel.add(listener)
          return () => listeners.panel.delete(listener)
        },
      },
      selectPanel(id) {
        calls.selectPanel.push(id)
        panel = { activePanelId: id }
        for (const listener of [...listeners.panel]) listener()
      },
    },
    uiWorkspace: {
      openSession(id) { calls.openSession.push(id); return Promise.resolve(true) },
      startSession(id) { calls.startSession.push(id); return Promise.resolve(true) },
      openWorkspace(id, adopt) { calls.openWorkspace.push([id, adopt]); return Promise.resolve(true) },
      unarchiveSession(id) { calls.unarchiveSession.push(id); return Promise.resolve(true) },
    },
    slots: {
      snapshot: () => [],
      entries: () => [],
      subscribe: () => () => {},
      subscribeFactory: () => () => {},
      register(config, component) {
        calls.slots.push({ config, component })
        return () => {}
      },
      inject(name, callback) {
        calls.slots.push({ injected: name })
        return callback()
      },
    },
    inject(names, callback) {
      if (names.includes('contextMenus')) callback(contextMenusScope)
      if (names.includes('configForms')) callback(configFormsScope)
    },
  }

  return {
    ctx,
    calls,
    document,
    localStorage,
    getWorkspaces: () => workspaces,
    getSessions: () => sessions,
  }
}

test('client.js loads through the DSH module loader and exposes inject/apply', () => {
  const { module, requested, context } = loadBundle()
  assert.deepEqual(requested, ['react'])
  assert.deepEqual(Object.keys(module), ['inject', 'apply'])
  assert.deepEqual([...module.inject], ['slots', 'locale', 'layout', 'uiWorkspace', 'workspaces', 'sessions'])
  assert.equal(typeof module.apply, 'function')
  assert.equal(context.window.__ModuleLoader__.load !== undefined, true)
})

test('bundled apply installs styles, dictionaries, slots, menus, and settings rows', () => {
  const { module, context } = loadBundle()
  const harness = createHarness()
  context.document = harness.document
  context.localStorage = harness.localStorage
  harness.ctx.effect = (fn, label) => {
    const cleanup = fn()
    harness.calls.effects.push({ label, cleanup })
    return cleanup
  }
  const config = {
    compactNewSession: { getSnapshot: () => true, subscribe: () => () => {} },
    startupView: { getSnapshot: () => 'last', subscribe: () => () => {} },
  }

  assert.doesNotThrow(() => module.apply(harness.ctx, config))

  assert.equal(harness.calls.styles.length, 1)
  assert.equal(harness.calls.styles[0].textContent, readFileSync(stylesPath, 'utf8'))
  assert.deepEqual(harness.calls.locales.map(item => [item.namespace, item.language]), [
    ['workspace-tabs', 'en'],
    ['workspace-tabs', 'ru'],
    ['workspace-tabs', 'zh'],
  ])
  assert.deepEqual(harness.calls.slots.filter(item => item.config).map(item => item.config.name), [
    'conversation.header.leading',
    'main',
    'workspace-tabs.home.start',
    'sidebar.workspaces',
    'sidebar.session.action',
    'shell.overlay',
    'shell.overlay',
    'settings.general.item',
    'settings.general.item',
  ])
  assert.deepEqual(harness.calls.slots.filter(item => item.config && item.config.name === 'main').map(item => item.config.key), ['workspace-tabs-home'])
  assert.deepEqual(harness.calls.menus.map(item => item.id), ['workspace-tabs-tab'])
  assert.equal(harness.calls.configForms.filter(item => item.whileServed).length, 1)
  assert.deepEqual(harness.calls.effects.map(item => item.label), [
    'workspace-tabs: styles',
    'workspace-tabs: dictionaries',
    'workspace-tabs: state bridge',
    'workspace-tabs: context menu opener',
    'workspace-tabs: tab context menu',
    'workspace-tabs: settings rows',
  ])
})

test('bundled plugin bootstraps the last workspace and persists navigation', async () => {
  const { module, context } = loadBundle()
  const harness = createHarness()
  context.document = harness.document
  context.localStorage = harness.localStorage
  const config = {
    compactNewSession: { getSnapshot: () => true, subscribe: () => () => {} },
    startupView: { getSnapshot: () => 'last', subscribe: () => () => {} },
  }
  module.apply(harness.ctx, config)

  const main = harness.calls.slots.find(item => item.config?.name === 'main')
  const ui = main.config.inject()
  // Objects created inside the vm context have that realm's prototypes; copy
  // them into this realm before comparing with assert.deepEqual.
  const clone = value => JSON.parse(JSON.stringify(value))
  const state = () => clone(ui.hooks.workspaceTabs.getSnapshot())
  const dialog = () => clone(ui.hooks.tabDialog.getSnapshot())
  assert.equal(typeof ui.openTab, 'function')
  assert.equal(typeof ui.closeTab, 'function')
  assert.equal(typeof ui.openTabSettings, 'function')
  assert.deepEqual(dialog(), { workspaceId: null })

  assert.deepEqual(state().openTabs, ['a'])
  assert.equal(state().activeTab, 'a')
  assert.deepEqual(state().lastSession, { a: 's1' })
  assert.deepEqual(state().tabPrefs['default-ws'], { pinned: true, showLabel: true })
  assert.deepEqual(JSON.parse(harness.localStorage.entries.get('dsh.workspace-tabs.v1')), {
    version: 1,
    openTabs: ['a'],
    activeTab: 'a',
    lastSession: { a: 's1' },
    tabPrefs: { 'default-ws': { pinned: true, showLabel: true } },
  })

  ui.openTab('b')
  assert.deepEqual(state().openTabs, ['a', 'b'])
  assert.equal(state().activeTab, 'b')
  assert.deepEqual(harness.calls.startSession, ['b'])

  ui.setTabPinned('b', true)
  assert.deepEqual(state().openTabs, ['b', 'a'])
  assert.deepEqual(state().tabPrefs.b, { pinned: true })

  ui.openTabSettings('a')
  assert.deepEqual(dialog(), { workspaceId: 'a' })
  ui.setTabIcon('a', 'star')
  assert.deepEqual(state().tabPrefs.a, { icon: 'star' })
  ui.closeTabSettings()
  assert.deepEqual(dialog(), { workspaceId: null })

  ui.closeTab('b')
  assert.deepEqual(state().openTabs, ['a'])
  assert.equal(state().activeTab, 'a')

  ui.selectHome()
  assert.equal(state().activeTab, 'home')
  assert.deepEqual(harness.calls.selectPanel, ['workspace-tabs-home'])

  ui.openTab('a')
  assert.equal(state().activeTab, 'a')
  assert.deepEqual(harness.calls.openSession, ['s1'])

  ui.closeTab('a')
  assert.deepEqual(state().openTabs, [])
  assert.equal(state().activeTab, 'home')
  assert.deepEqual(harness.calls.selectPanel, ['workspace-tabs-home', 'workspace-tabs-home'])

  await ui.openWorkspaceFromHome('b', true)
  assert.deepEqual(harness.calls.openWorkspace, [['b', true]])
  assert.deepEqual(state().openTabs, ['b'])
  assert.equal(state().activeTab, 'b')

  ui.openTab('missing')
  assert.equal(state().activeTab, 'home')
  assert.ok(harness.calls.selectPanel.length >= 3)

  ui.openTabSettings('b')
  const menu = harness.calls.menus[0]
  const actions = menu.resolve({ workspaceId: 'b' })
  assert.deepEqual(Array.from(actions, action => action.id), ['settings', 'pin', 'show-title', 'close'])
  ui.closeTab('b')
  assert.deepEqual(dialog(), { workspaceId: null })

  for (const effect of [...harness.calls.effects].reverse()) {
    assert.doesNotThrow(() => effect.cleanup?.())
  }
})
