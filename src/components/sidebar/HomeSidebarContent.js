import React, { h } from '../../react.js'
import { workspaceTitle } from '../../lib/workspaces.js'
import { PlusIcon } from '../icons.js'
import { SearchField } from '../SearchField.js'

export function HomeSidebarContent(props) {
  const {
    snapshot, state, query, setQuery, inputRef, onAddWorkspace, busyAdd, openTab, t,
    directoryFlowAvailable, bindScrollerRef,
  } = props
  const normalized = query.trim().toLowerCase()
  const items = snapshot.items.filter((item) => {
    if (normalized === '') return true
    return workspaceTitle(item, t).toLowerCase().includes(normalized) || item.path.toLowerCase().includes(normalized)
  })
  const openTabs = new Set(state.openTabs)
  return h(React.Fragment, null,
    h('div', { className: 'dswt-sectionHeader' },
      h('span', { className: 'dswt-sectionTitle' }, t('workspaces')),
      directoryFlowAvailable && h('button', {
        type: 'button', className: 'dswt-iconButton', 'aria-label': t('addWorkspace'), title: t('addWorkspace'),
        disabled: busyAdd, onClick: onAddWorkspace,
      }, h(PlusIcon, { size: 16 }))),
    h('div', { className: 'dswt-searchRow' },
      h(SearchField, { value: query, onChange: setQuery, placeholder: t('searchWorkspaces'), ariaLabel: t('searchWorkspaces'), inputRef })),
    h('div', { ref: bindScrollerRef, className: 'dswt-listArea' },
      snapshot.phase !== 'ready'
        ? h('div', { className: 'dswt-empty' }, t('loading'))
        : snapshot.items.length === 0
          ? h('div', { className: 'dswt-empty' }, t('noWorkspaces'))
          : items.length === 0
            ? h('div', { className: 'dswt-empty' }, t('noWorkspacesMatch'))
            : items.map(item => h('button', {
              key: item.workspaceId, type: 'button', className: 'dswt-wsRow', onClick: () => { openTab(item.workspaceId) },
            },
            h('span', { className: 'dswt-wsTitleRow' },
              h('span', { className: 'dswt-wsTitle' }, workspaceTitle(item, t)),
              openTabs.has(item.workspaceId) && h('span', { className: 'dswt-badge dswt-badgeOpen' }, t('open'))),
            h('span', { className: 'dswt-wsPath' }, item.path)))))
}
