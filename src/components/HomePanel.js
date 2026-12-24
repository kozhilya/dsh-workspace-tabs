import React, { h, useMemo, useRef, useState } from '../react.js'
import { workspaceTitle } from '../lib/workspaces.js'
import { PlusIcon } from './icons.js'
import { SearchField } from './SearchField.js'
import { TabBar } from './TabBar.js'

function HomeWorkspaceCard({ workspace, sessions, archived, openTabs, t, openTab }) {
  const sessionCount = workspace.sessionIds.filter(id => sessions.byId[id] !== undefined && !archived.has(id)).length
  return h('button', {
    type: 'button', className: 'dswt-card', title: workspaceTitle(workspace, t),
    onClick: () => { openTab(workspace.workspaceId) },
  },
  h('span', { className: 'dswt-cardTitle' }, workspaceTitle(workspace, t)),
  h('span', { className: 'dswt-cardPath' }, workspace.path),
  h('span', { className: 'dswt-cardFooter' },
    h('span', null, t('sessionsCount', { n: sessionCount })),
    openTabs.has(workspace.workspaceId) && h('span', { className: 'dswt-badge dswt-badgeOpen' }, t('open'))))
}

export function HomeStart(props) {
  const { renderFactorySlot, openWorkspaceFromHome } = props
  return renderFactorySlot('conversation.content', {
    variant: 'embedded',
    phase: 'hero',
    hero: true,
    onWorkspaceSelected: openWorkspaceFromHome,
  }, { fallback: null })
}

export function HomePanel(props) {
  const {
    useWorkspaces, useSessions, useWorkspaceTabs, useDirectoryFlow, renderFactorySlot, renderSlot, SessionProvider,
    t, openTab, addWorkspace,
  } = props
  const snapshot = useWorkspaces(value => value)
  const directoryFlowAvailable = useDirectoryFlow(occupied => occupied)
  const flowAnchorRef = useRef(null)
  const [flowOpen, setFlowOpen] = useState(false)
  const [pickingFolder, setPickingFolder] = useState(false)
  const sessions = useSessions(value => value)
  const state = useWorkspaceTabs(snapshot => snapshot)
  const [query, setQuery] = useState('')
  const [error, setError] = useState(null)
  const archived = useMemo(() => new Set(snapshot.archivedSessionIds), [snapshot.archivedSessionIds])
  const openTabs = useMemo(() => new Set(state.openTabs), [state.openTabs])
  const normalized = query.trim().toLowerCase()
  const items = snapshot.items.filter((item) => {
    if (normalized === '') return true
    return workspaceTitle(item, t).toLowerCase().includes(normalized) || item.path.toLowerCase().includes(normalized)
  })
  const onAdd = () => {
    if (!directoryFlowAvailable) return
    setError(null)
    setFlowOpen(true)
  }
  const onPicked = (path) => {
    setPickingFolder(true)
    Promise.resolve()
      .then(() => addWorkspace(path))
      .then(() => { setFlowOpen(false) })
      .catch(() => { setFlowOpen(false); setError(t('addWorkspaceFailed')) })
      .finally(() => { setPickingFolder(false) })
  }
  return h('div', { className: 'dswt-home' },
    h('div', { className: 'dswt-homeTabs' }, h(TabBar, props)),
    h('div', { className: 'dswt-homeContent' },
      h('div', { className: 'dswt-homeTop' },
        h('div', { className: 'dswt-homeHeading' },
          h('h1', { className: 'dswt-homeTitle' }, t('workspaces')),
          h('div', { className: 'dswt-homeSubtitle' }, t('homeSubtitle'))),
        h('div', { className: 'dswt-homeSearch' },
          h(SearchField, { value: query, onChange: setQuery, placeholder: t('searchWorkspaces'), ariaLabel: t('searchWorkspaces') })),
        directoryFlowAvailable && h('button', {
          ref: flowAnchorRef, type: 'button', className: 'dswt-primaryButton', disabled: pickingFolder, onClick: onAdd,
        }, h(PlusIcon, { size: 14 }), t('addWorkspace'))),
      directoryFlowAvailable && h(React.Fragment, null,
        renderFactorySlot('directory.browser', {
          open: flowOpen,
          busy: pickingFolder,
          onPicked,
          onCancel: () => { setFlowOpen(false) },
          onError: () => { setFlowOpen(false); setError(t('addWorkspaceFailed')) },
        }, { fallback: null })),
      error !== null && h('div', { className: 'dswt-notice dswt-noticeError', role: 'alert' }, error),
      snapshot.phase !== 'ready'
        ? h('div', { className: 'dswt-empty' }, t('loading'))
        : snapshot.items.length === 0
          ? h('div', { className: 'dswt-empty' }, t('noWorkspaces'))
          : items.length === 0
            ? h('div', { className: 'dswt-empty' }, t('noWorkspacesMatch'))
            : h('div', { className: 'dswt-cards' }, items.map(workspace => h(HomeWorkspaceCard, {
              key: workspace.workspaceId, workspace, sessions, archived, openTabs, t, openTab,
            }))),
      h('div', { className: 'dswt-homeStart' },
        SessionProvider !== undefined && renderSlot !== undefined
          ? h(SessionProvider, { session: undefined, empty: () => renderSlot('workspace-tabs.home.start', {}) })
          : null)))
}
