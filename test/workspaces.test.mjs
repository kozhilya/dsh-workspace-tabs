import test from 'node:test'
import assert from 'node:assert/strict'

import {
  currentSessionId,
  customIconImageUrl,
  defaultTabIcon,
  findWorkspace,
  isDefaultWorkspace,
  normalizeCustomIcon,
  tabIconName,
  workspaceTitle,
} from '../src/lib/workspaces.js'

test('normalizeCustomIcon accepts absolute paths and http(s) URLs only', () => {
  assert.equal(normalizeCustomIcon('  C:\\icons\\app.ico  '), 'C:\\icons\\app.ico')
  assert.equal(normalizeCustomIcon('/home/me/icon.svg'), '/home/me/icon.svg')
  assert.equal(normalizeCustomIcon('\\\\server\\share\\icon.png'), '\\\\server\\share\\icon.png')
  assert.equal(normalizeCustomIcon('https://example.com/icon.png'), 'https://example.com/icon.png')
  assert.equal(normalizeCustomIcon('http://example.com/a b.png'), 'http://example.com/a%20b.png')

  assert.equal(normalizeCustomIcon('relative/icon.png'), undefined)
  assert.equal(normalizeCustomIcon('file:///tmp/icon.png'), undefined)
  assert.equal(normalizeCustomIcon('javascript:alert(1)'), undefined)
  assert.equal(normalizeCustomIcon('https://'), undefined)
  assert.equal(normalizeCustomIcon('C:\\bad\nname.png'), undefined)
  assert.equal(normalizeCustomIcon(''), undefined)
  assert.equal(normalizeCustomIcon(42), undefined)
  assert.equal(normalizeCustomIcon(`C:\\${'a'.repeat(4096)}`), undefined)
})

test('customIconImageUrl keeps remote URLs and routes local paths through DSH api/file', () => {
  assert.equal(customIconImageUrl('https://example.com/icon.png'), 'https://example.com/icon.png')

  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'document')
  try {
    globalThis.document = { baseURI: 'http://127.0.0.1:64736/app/' }
    assert.equal(
      customIconImageUrl('C:\\icons\\app.ico'),
      'http://127.0.0.1:64736/app/api/file?path=C%3A%5Cicons%5Capp.ico',
    )
    assert.equal(customIconImageUrl('relative.png'), undefined)
  } finally {
    if (descriptor === undefined) delete globalThis.document
    else Object.defineProperty(globalThis, 'document', descriptor)
  }
})

test('workspace titles and default icons recognize the automatic workspace', () => {
  const t = key => `[${key}]`
  const byTitle = { title: 'default-workspace', path: 'C:\\work\\whatever' }
  const byPath = { title: '', path: '/home/me/default-workspace/' }
  const regular = { title: 'Project', path: 'C:\\work\\project' }

  assert.equal(workspaceTitle(byTitle, t), '[defaultWorkspace]')
  assert.equal(workspaceTitle(byPath, t), '[defaultWorkspace]')
  assert.equal(workspaceTitle(regular, t), 'Project')
  assert.equal(workspaceTitle({ title: '', path: 'C:\\work\\last\\' }, t), 'last')
  assert.equal(isDefaultWorkspace(byTitle), true)
  assert.equal(isDefaultWorkspace(byPath), true)
  assert.equal(isDefaultWorkspace(regular), false)
  assert.equal(isDefaultWorkspace(undefined), false)
  assert.equal(defaultTabIcon(byTitle), 'house')
  assert.equal(defaultTabIcon(regular), 'folder')
})

test('tabIconName keeps valid built-in choices and falls back to the workspace default', () => {
  const workspace = { title: 'Project', path: 'C:\\project' }
  assert.equal(tabIconName(workspace, { icon: 'rocket' }), 'rocket')
  assert.equal(tabIconName(workspace, { icon: 'not-an-icon' }), 'folder')
  assert.equal(tabIconName(workspace, {}), 'folder')
  assert.equal(tabIconName(workspace, undefined), 'folder')
  assert.equal(tabIconName({ title: 'default-workspace', path: 'C:\\x' }, { icon: 'sliders' }), 'house')
})

test('findWorkspace and currentSessionId follow the main-view session', () => {
  const workspaces = {
    items: [
      { workspaceId: 'w1', sessionIds: ['s1'] },
      { workspaceId: 'w2', sessionIds: ['s2'] },
    ],
  }
  assert.equal(findWorkspace(workspaces, 's2').workspaceId, 'w2')
  assert.equal(findWorkspace(workspaces, 'missing'), undefined)
  assert.equal(findWorkspace(workspaces, undefined), undefined)

  const list = {
    byId: {
      main: { id: 'main', retainedBy: { mainView: 1 } },
      child: { id: 'child', retainedBy: { mainView: 2 }, origin: 'subagent', parentId: 'main' },
      hidden: { id: 'hidden', retainedBy: {} },
      blank: { id: 'blank' },
    },
  }
  assert.equal(currentSessionId(list), 'main')
  assert.equal(currentSessionId({ byId: { blank: { id: 'blank' } } }), undefined)

  const nested = {
    byId: {
      root: { id: 'root', retainedBy: {} },
      side: { id: 'side', retainedBy: { mainView: 1 }, origin: 'side', parentId: 'parent' },
      parent: { id: 'parent', retainedBy: {}, origin: 'subagent', parentId: 'root' },
    },
  }
  assert.equal(currentSessionId(nested), 'root')
})
