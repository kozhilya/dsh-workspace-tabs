import test from 'node:test'
import assert from 'node:assert/strict'

import { createStore, sameState } from '../src/lib/state.js'
import { createTabActions } from '../src/plugin/tab-actions.js'

function setup(overrides = {}) {
  const store = createStore({
    openTabs: ['a', 'b', 'c', 'd'],
    activeTab: 'a',
    lastSession: {},
    tabPrefs: { a: { pinned: true }, b: { pinned: true }, c: {}, d: {} },
    ...overrides,
  })
  const dialogStore = createStore({ workspaceId: null })
  const setState = (patch) => {
    const current = store.getSnapshot()
    const next = { ...current, ...patch }
    if (sameState(current, next)) return
    store.set(next)
  }
  const actions = createTabActions({ store, dialogStore, setState })
  return { store, dialogStore, actions }
}

test('insertTab adds regular tabs at the end and pinned tabs at the group boundary', () => {
  const { actions } = setup()
  const tabs = ['a', 'b', 'c']
  const prefs = { a: { pinned: true }, b: { pinned: true }, c: {} }
  assert.equal(actions.insertTab(tabs, 'a', prefs), tabs)
  assert.deepEqual(actions.insertTab(tabs, 'x', prefs), ['a', 'b', 'c', 'x'])
  assert.deepEqual(actions.insertTab(tabs, 'x', { ...prefs, x: { pinned: true } }), ['a', 'b', 'x', 'c'])
  assert.deepEqual(actions.insertTab(['a', 'b'], 'x', { ...prefs, x: { pinned: true } }), ['a', 'b', 'x'])
  assert.deepEqual(actions.insertTab(tabs, 'x', { ...prefs, x: { pinned: false } }, true), ['a', 'b', 'x', 'c'])
})

test('setTabPinned keeps pinned tabs in a stable prefix and unpinning rejoins the regular group', () => {
  const { store, actions } = setup({
    openTabs: ['a', 'b', 'c', 'd'],
    tabPrefs: { a: { pinned: true }, b: {}, c: {}, d: {} },
  })
  actions.setTabPinned('c', true)
  assert.deepEqual(store.getSnapshot().openTabs, ['a', 'c', 'b', 'd'])
  assert.deepEqual(store.getSnapshot().tabPrefs.c, { pinned: true })

  actions.setTabPinned('a', false)
  assert.deepEqual(store.getSnapshot().openTabs, ['c', 'a', 'b', 'd'])
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { pinned: false })

  const before = store.getSnapshot()
  actions.setTabPinned('a', false)
  assert.equal(store.getSnapshot(), before)
  actions.setTabPinned('closed', true)
  assert.equal(store.getSnapshot(), before)
})

test('moveTab reorders only inside one pinned/regular group', () => {
  const { store, actions } = setup({
    openTabs: ['a', 'b', 'c', 'd'],
    tabPrefs: { a: { pinned: true }, b: { pinned: true }, c: {}, d: {} },
  })
  actions.moveTab('d', 'c', 'before')
  assert.deepEqual(store.getSnapshot().openTabs, ['a', 'b', 'd', 'c'])

  actions.moveTab('a', 'b', 'after')
  assert.deepEqual(store.getSnapshot().openTabs, ['b', 'a', 'd', 'c'])

  const before = store.getSnapshot()
  actions.moveTab('c', 'a', 'after')
  actions.moveTab('a', 'c', 'after')
  actions.moveTab('a', 'a', 'after')
  actions.moveTab('closed', 'a', 'after')
  actions.moveTab('a', 'closed', 'after')
  assert.equal(store.getSnapshot(), before)
})

test('moveTabBy moves one step inside the group and stops at its edges', () => {
  const { store, actions } = setup({
    openTabs: ['a', 'b', 'c', 'd'],
    tabPrefs: { a: { pinned: true }, b: { pinned: true }, c: {}, d: {} },
  })
  actions.moveTabBy('c', 1)
  assert.deepEqual(store.getSnapshot().openTabs, ['a', 'b', 'd', 'c'])
  actions.moveTabBy('c', 1)
  assert.deepEqual(store.getSnapshot().openTabs, ['a', 'b', 'd', 'c'])
  actions.moveTabBy('c', -1)
  assert.deepEqual(store.getSnapshot().openTabs, ['a', 'b', 'c', 'd'])

  const before = store.getSnapshot()
  actions.moveTabBy('b', 1)
  actions.moveTabBy('a', -1)
  actions.moveTabBy('closed', 1)
  assert.equal(store.getSnapshot(), before)

  actions.moveTabBy('a', 1)
  assert.deepEqual(store.getSnapshot().openTabs, ['b', 'a', 'c', 'd'])
})

test('icon actions validate input, replace the previous kind of icon, and clear empty preferences', () => {
  const { store, actions } = setup({ openTabs: ['a', 'b'], tabPrefs: { a: {}, b: {} } })
  actions.setTabIcon('a', 'not-an-icon')
  assert.deepEqual(store.getSnapshot().tabPrefs.a, {})
  actions.setTabIcon('a', 'star')
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { icon: 'star' })

  actions.setTabCustomIcon('a', 'javascript:alert(1)')
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { icon: 'star' })
  assert.equal(actions.setTabCustomIcon('a', 'relative/icon.png'), false)
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { icon: 'star' })
  assert.equal(actions.setTabCustomIcon('closed', 'C:\\icons\\app.ico'), false)

  assert.equal(actions.setTabCustomIcon('a', '  C:\\icons\\app.ico  '), true)
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { customIcon: 'C:\\icons\\app.ico' })
  actions.setTabIcon('a', 'rocket')
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { icon: 'rocket' })
  actions.setTabCustomIcon('a', 'https://example.com/icon.png')
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { customIcon: 'https://example.com/icon.png' })
  assert.equal(actions.setTabCustomIcon('a', undefined), true)
  assert.equal(store.getSnapshot().tabPrefs.a, undefined)
})

test('setTabShowLabel stores the explicit boolean for open tabs only', () => {
  const { store, actions } = setup({ openTabs: ['a', 'b'], tabPrefs: { a: {}, b: {} } })
  actions.setTabShowLabel('a', true)
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { showLabel: true })
  actions.setTabShowLabel('a', true)
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { showLabel: true })
  actions.setTabShowLabel('a', false)
  assert.deepEqual(store.getSnapshot().tabPrefs.a, { showLabel: false })
  actions.setTabShowLabel('closed', true)
  assert.equal(store.getSnapshot().tabPrefs.closed, undefined)
})

test('tab settings dialog opens for open tabs only and closes cleanly', () => {
  const { dialogStore, actions } = setup()
  actions.openTabSettings('closed')
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: null })
  actions.openTabSettings('b')
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: 'b' })
  actions.openTabSettings('b')
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: 'b' })
  actions.openTabSettings('a')
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: 'a' })
  actions.closeTabSettings()
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: null })
  actions.closeTabSettings()
  assert.deepEqual(dialogStore.getSnapshot(), { workspaceId: null })
})
