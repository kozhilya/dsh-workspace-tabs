import test from 'node:test'
import assert from 'node:assert/strict'

import { STORAGE_KEY } from '../src/constants.js'
import {
  createStore,
  emptyState,
  loadState,
  normalizeTabOrder,
  sameState,
  saveState,
} from '../src/lib/state.js'

function withLocalStorage(storage, run) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  if (storage === undefined) delete globalThis.localStorage
  else Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: storage })
  try {
    return run()
  } finally {
    if (descriptor === undefined) delete globalThis.localStorage
    else Object.defineProperty(globalThis, 'localStorage', descriptor)
  }
}

function memoryStorage(initial = {}) {
  const entries = new Map(Object.entries(initial))
  return {
    entries,
    getItem: key => (entries.has(key) ? entries.get(key) : null),
    setItem: (key, value) => { entries.set(key, String(value)) },
    removeItem: key => { entries.delete(key) },
  }
}

test('createStore notifies subscribers and ignores a same-reference write', () => {
  const first = { value: 1 }
  const second = { value: 2 }
  const store = createStore(first)
  const calls = []
  const unsubscribe = store.subscribe(() => { calls.push(store.getSnapshot()) })

  store.set(first)
  assert.deepEqual(calls, [])
  store.set(second)
  assert.deepEqual(calls, [second])
  unsubscribe()
  store.set(first)
  assert.deepEqual(calls, [second])
})

test('normalizeTabOrder keeps pinned tabs first and preserves relative order in each group', () => {
  const prefs = { b: { pinned: true }, d: { pinned: true } }
  assert.deepEqual(normalizeTabOrder(['a', 'b', 'c', 'd'], prefs), ['b', 'd', 'a', 'c'])
  assert.deepEqual(normalizeTabOrder([], prefs), [])
  assert.deepEqual(normalizeTabOrder(['a', 'c'], {}), ['a', 'c'])
})

test('sameState compares openTabs, lastSession, and tab preferences by value', () => {
  const state = { openTabs: ['a', 'b'], activeTab: 'a', lastSession: { a: 's1' }, tabPrefs: { a: { icon: 'code' } } }
  const copy = structuredClone(state)
  assert.equal(sameState(state, copy), true)
  copy.tabPrefs.a.icon = 'star'
  assert.equal(sameState(state, copy), false)
  copy.tabPrefs.a.icon = 'code'
  copy.openTabs.push('c')
  assert.equal(sameState(state, copy), false)
  assert.deepEqual(emptyState(), { openTabs: [], activeTab: null, lastSession: {}, tabPrefs: {} })
})

test('loadState returns empty defaults without storage or with a foreign version', () => {
  assert.deepEqual(withLocalStorage(undefined, () => loadState()), emptyState())
  assert.deepEqual(withLocalStorage(memoryStorage(), () => loadState()), emptyState())
  assert.deepEqual(
    withLocalStorage(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ version: 2, openTabs: ['a'] }) }), () => loadState()),
    emptyState(),
  )
  assert.deepEqual(withLocalStorage(memoryStorage({ [STORAGE_KEY]: '{not json' }), () => loadState()), emptyState())
})

test('loadState sanitizes persisted tabs, sessions, and tab preferences', () => {
  const persisted = {
    version: 1,
    openTabs: ['b', 'a', 'b', 7, 'c'],
    activeTab: 'b',
    lastSession: { a: 's1', b: 12 },
    tabPrefs: {
      a: { pinned: true },
      b: { icon: 'code', customIcon: 'C:\\icons\\app.ico' },
      c: { icon: 'not-an-icon', customIcon: 'relative/path', showLabel: true },
      d: 'broken',
      e: { pinned: 'yes' },
    },
  }
  const state = withLocalStorage(
    memoryStorage({ [STORAGE_KEY]: JSON.stringify(persisted) }),
    () => loadState(),
  )
  assert.deepEqual(state.openTabs, ['a', 'b', 'c'])
  assert.equal(state.activeTab, 'b')
  assert.deepEqual(state.lastSession, { a: 's1' })
  assert.deepEqual(state.tabPrefs, {
    a: { pinned: true },
    b: { icon: 'code', customIcon: 'C:\\icons\\app.ico' },
    c: { showLabel: true },
  })
})

test('saveState writes the versioned snapshot and tolerates blocked storage', () => {
  const storage = memoryStorage()
  const state = {
    openTabs: ['a'],
    activeTab: 'a',
    lastSession: { a: 's1' },
    tabPrefs: { a: { pinned: true, showLabel: true } },
  }
  withLocalStorage(storage, () => saveState(state))
  assert.deepEqual(JSON.parse(storage.entries.get(STORAGE_KEY)), { version: 1, ...state })

  const blocked = {
    getItem: () => { throw new Error('blocked') },
    setItem: () => { throw new Error('full') },
    removeItem: () => { throw new Error('blocked') },
  }
  assert.doesNotThrow(() => withLocalStorage(blocked, () => {
    saveState(state)
    assert.deepEqual(loadState(), emptyState())
  }))
  assert.doesNotThrow(() => withLocalStorage(undefined, () => saveState(state)))
})
