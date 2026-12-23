window.__ModuleLoader__.load({
  id: 'dsh-workspace-tabs',
  factory(require) {
    const React = require('react')
    const {
      useCallback, useEffect, useMemo, useRef, useState,
    } = React
    const h = React.createElement

    const NS = 'workspace-tabs'
    const SETTINGS_NS = 'dsh-workspace-tabs'
    const HOME_PANEL_ID = 'workspace-tabs-home'
    const STORAGE_KEY = 'dsh.workspace-tabs.v1'
    const EMPTY_STATE = Object.freeze({ openTabs: [], activeTab: null, lastSession: {} })

    const CSS = `
.dswt-tabs-header { min-width: 0; max-width: min(48vw, 540px); }
.dswt-tabs { display: flex; align-items: flex-end; gap: 2px; min-width: 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
.dswt-tabs::-webkit-scrollbar { display: none; }
.dswt-tabWrap { display: inline-flex; align-items: center; min-width: 0; flex: 0 0 auto; border-radius: 8px; }
.dswt-tabWrapActive { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-tab { display: inline-flex; align-items: center; gap: 6px; height: 30px; min-width: 0; max-width: 190px; padding: 0 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
.dswt-tab:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dswt-tabActive { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); box-shadow: inset 0 -2px 0 var(--dsw-alias-brand-primary); }
.dswt-tabTitle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dswt-tabClose { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; padding: 0; margin-left: -6px; border: 0; border-radius: 5px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.dswt-tabClose:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dswt-sidebar { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; box-sizing: border-box; }
.dswt-sidebar:not(.dswt-rail) { flex: none; max-height: 100cqh; }
.dswt-rail { flex: 1; flex-direction: column; align-items: center; gap: 2px; padding-top: 4px; }
.dswt-railButton { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; padding: 0; border: 0; border-radius: 10px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.dswt-railButton:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dswt-newSession { display: flex; flex: none; align-items: center; justify-content: center; gap: 6px; height: 30px; margin: 0 10px 4px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
.dswt-newSession:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-rail .dswt-newSession { width: 36px; height: 36px; margin: 0; padding: 0; border-color: transparent; background: transparent; }
.dswt-newSessionLabel { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dswt-sectionHeader { display: flex; flex: none; align-items: center; gap: 6px; min-height: 36px; padding: 0 10px; }
.dswt-sectionTitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; line-height: 18px; }
.dswt-iconButton { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 7px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.dswt-iconButton:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dswt-iconButton:disabled { opacity: 0.5; cursor: default; }
.dswt-searchRow { display: flex; flex: none; align-items: center; gap: 6px; padding: 0 10px 6px; }
.dswt-search { display: flex; flex: 1; align-items: center; gap: 6px; min-width: 0; height: 30px; padding: 0 8px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
.dswt-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
.dswt-searchInput { flex: 1; min-width: 0; padding: 0; border: 0; outline: none; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; }
.dswt-searchInput::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.75; }
.dswt-listArea { flex: 1; min-height: 0; overflow-x: hidden; overflow-y: auto; padding: 0 6px 8px; }
.dswt-row { display: flex; align-items: center; gap: 6px; box-sizing: border-box; min-height: 32px; padding: 4px 6px; border-radius: 8px; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 18px; cursor: pointer; }
.dswt-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-rowSelected { background: var(--dsw-alias-interactive-bg-hover); box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary); }
.dswt-rowArchived { color: var(--dsw-alias-label-secondary); opacity: 0.75; }
.dswt-rowTitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dswt-rowTime { flex: none; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-restore { flex: none; height: 22px; padding: 0 6px; border: 0; border-radius: 6px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-brand-primary); font: inherit; font-size: 11px; line-height: 18px; cursor: pointer; }
.dswt-restore:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-wsRow { display: flex; flex-direction: column; gap: 2px; box-sizing: border-box; width: 100%; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dswt-wsRow:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-wsTitleRow { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dswt-wsTitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 18px; }
.dswt-wsPath { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-badge { flex: none; padding: 1px 5px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 14px; }
.dswt-badgeOpen { color: var(--dsw-alias-brand-primary); }
.dswt-notice { display: flex; flex: none; margin: 0 10px 6px; padding: 6px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-noticeError { color: var(--dsw-alias-state-error-primary); }
.dswt-empty { padding: 18px 12px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; text-align: center; }
.dswt-home { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--dsw-alias-bg-base); }
.dswt-homeTabs { display: flex; flex: none; align-items: center; box-sizing: border-box; padding: calc(var(--dsh-frame-top-clearance, 0px) + 10px) 20px 0; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.dswt-homeContent { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 24px; }
.dswt-homeTop { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 14px; }
.dswt-homeHeading { flex: 1; min-width: 180px; display: flex; flex-direction: column; gap: 2px; }
.dswt-homeTitle { margin: 0; color: var(--dsw-alias-label-primary); font-size: 18px; font-weight: 600; line-height: 24px; }
.dswt-homeSubtitle { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dswt-homeSearch { flex: 0 1 280px; min-width: 150px; }
.dswt-primaryButton { display: inline-flex; flex: none; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
.dswt-primaryButton:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-primaryButton:disabled { opacity: 0.6; cursor: default; }
.dswt-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
.dswt-card { display: flex; flex-direction: column; gap: 6px; box-sizing: border-box; width: 100%; padding: 12px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dswt-card:hover { background: var(--dsw-alias-interactive-bg-hover); border-color: var(--dsw-alias-border-l2); }
.dswt-cardTitle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; font-weight: 600; line-height: 20px; }
.dswt-cardPath { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-cardFooter { display: flex; align-items: center; gap: 6px; margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-settingsRow { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding: 16px 0; border-bottom: 0.5px solid var(--dsw-alias-border-l2); }
.dswt-settingsText { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.dswt-settingsTitle { color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 20px; }
.dswt-settingsDescription { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dswt-settingsError { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.dswt-segment { display: inline-flex; flex: none; gap: 2px; padding: 2px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); }
.dswt-segmentButton { height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
.dswt-segmentButtonActive { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2); }
.dswt-segmentButton:disabled { opacity: 0.6; cursor: default; }
.dswt-switch { position: relative; flex: none; width: 38px; height: 22px; padding: 0; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover); cursor: pointer; }
.dswt-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.dswt-switch:disabled { opacity: 0.6; cursor: default; }
.dswt-switchKnob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--dsw-alias-bg-base); transition: transform 120ms ease; }
.dswt-switch[aria-checked="true"] .dswt-switchKnob { transform: translateX(16px); }
:where(.dswt-tabs, .dswt-sidebar, .dswt-home, .dswt-settingsRow) :focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
@media (prefers-reduced-motion: reduce) { .dswt-switchKnob { transition: none; } }
`

    const en = {
      home: 'Home',
      newSession: 'New session',
      workspaces: 'Workspaces',
      homeSubtitle: 'Pick a workspace to open it as a tab.',
      sessions: 'Sessions',
      searchWorkspaces: 'Search workspaces',
      searchSessions: 'Search sessions',
      search: 'Search',
      addWorkspace: 'Add workspace',
      addWorkspaceFailed: 'Could not add the workspace.',
      loading: 'Loading…',
      noWorkspaces: 'No workspaces yet.',
      noWorkspacesMatch: 'No workspaces match your search.',
      noSessions: 'No sessions in this workspace.',
      noSessionsMatch: 'No sessions match your search.',
      showArchived: 'Show archived',
      hideArchived: 'Hide archived',
      restore: 'Restore',
      restoreFailed: 'Could not restore the session.',
      archivedNotice: 'Archived sessions cannot be opened. Restore the session first.',
      archivedHidden: 'Archived sessions are hidden ({n}).',
      untitled: 'Untitled session',
      defaultWorkspace: 'Workspace',
      sessionsCount: 'Sessions: {n}',
      open: 'Open',
      tabsLabel: 'Workspace tabs',
      closeTab: 'Close {name}',
      timeNow: 'now',
      timeMinutes: '{n}m',
      timeHours: '{n}h',
      timeDays: '{n}d',
      'settings.startup.title': 'Startup tab',
      'settings.startup.description': 'Open the last active tab or Home when DSH starts.',
      'settings.startup.last': 'Last active tab',
      'settings.startup.home': 'Home',
      'settings.compact.title': 'Compact New session button',
      'settings.compact.description': 'Hide the top New session button and show a smaller one under the plugin shortcuts in the sidebar.',
      'settings.saveFailed': 'Could not save the setting.',
    }

    const ru = {
      home: 'Домашняя',
      newSession: 'Новая сессия',
      workspaces: 'Рабочие пространства',
      homeSubtitle: 'Выберите рабочее пространство, чтобы открыть его во вкладке.',
      sessions: 'Сеансы',
      searchWorkspaces: 'Поиск рабочих пространств',
      searchSessions: 'Поиск сеансов',
      search: 'Поиск',
      addWorkspace: 'Добавить рабочее пространство',
      addWorkspaceFailed: 'Не удалось добавить рабочее пространство.',
      loading: 'Загрузка…',
      noWorkspaces: 'Рабочих пространств пока нет.',
      noWorkspacesMatch: 'Ни одно рабочее пространство не подходит под запрос.',
      noSessions: 'В этом рабочем пространстве нет сеансов.',
      noSessionsMatch: 'Под запрос не попали сеансы.',
      showArchived: 'Показать архивные',
      hideArchived: 'Скрыть архивные',
      restore: 'Восстановить',
      restoreFailed: 'Не удалось восстановить сеанс.',
      archivedNotice: 'Архивный сеанс нельзя открыть. Сначала восстановите его.',
      archivedHidden: 'Архивные сеансы скрыты ({n}).',
      untitled: 'Сеанс без названия',
      defaultWorkspace: 'Рабочее пространство',
      sessionsCount: 'Сеансов: {n}',
      open: 'Открыто',
      tabsLabel: 'Вкладки рабочих пространств',
      closeTab: 'Закрыть {name}',
      timeNow: 'сейчас',
      timeMinutes: '{n} мин',
      timeHours: '{n} ч',
      timeDays: '{n} д',
      'settings.startup.title': 'Вкладка при запуске',
      'settings.startup.description': 'Открывать последнюю активную вкладку или «Домашнюю» при запуске DSH.',
      'settings.startup.last': 'Последняя вкладка',
      'settings.startup.home': 'Домашняя',
      'settings.compact.title': 'Компактная кнопка «Новая сессия»',
      'settings.compact.description': 'Скрыть верхнюю кнопку «Новая сессия» и показать меньшую под списком плагинов в левой панели.',
      'settings.saveFailed': 'Не удалось сохранить настройку.',
    }

    const zh = {
      home: '主页',
      newSession: '新建会话',
      workspaces: '工作区',
      homeSubtitle: '选择工作区，将其作为标签页打开。',
      sessions: '会话',
      searchWorkspaces: '搜索工作区',
      searchSessions: '搜索会话',
      search: '搜索',
      addWorkspace: '添加工作区',
      addWorkspaceFailed: '无法添加工作区。',
      loading: '加载中…',
      noWorkspaces: '还没有工作区。',
      noWorkspacesMatch: '没有匹配的工作区。',
      noSessions: '此工作区中没有会话。',
      noSessionsMatch: '没有匹配的会话。',
      showArchived: '显示已归档',
      hideArchived: '隐藏已归档',
      restore: '恢复',
      restoreFailed: '无法恢复会话。',
      archivedNotice: '已归档的会话无法打开，请先恢复。',
      archivedHidden: '已隐藏 {n} 个已归档会话。',
      untitled: '未命名会话',
      defaultWorkspace: '工作区',
      sessionsCount: '会话：{n}',
      open: '已打开',
      tabsLabel: '工作区标签页',
      closeTab: '关闭 {name}',
      timeNow: '刚刚',
      timeMinutes: '{n}分钟',
      timeHours: '{n}小时',
      timeDays: '{n}天',
      'settings.startup.title': '启动时标签页',
      'settings.startup.description': '启动 DSH 时打开上次活动的标签页或主页。',
      'settings.startup.last': '上次的标签页',
      'settings.startup.home': '主页',
      'settings.compact.title': '紧凑的“新建会话”按钮',
      'settings.compact.description': '隐藏顶部“新建会话”按钮，并在左侧栏的插件快捷入口下方显示更小的按钮。',
      'settings.saveFailed': '无法保存设置。',
    }

    function cx(...values) { return values.filter(Boolean).join(' ') }

    function basename(path) {
      const value = String(path ?? '').replace(/[\\/]+$/, '')
      const index = Math.max(value.lastIndexOf('/'), value.lastIndexOf('\\'))
      return value.slice(index + 1) || value
    }

    function workspaceTitle(workspace, t) {
      const title = workspace.title || basename(workspace.path)
      return title === 'default-workspace' ? t('defaultWorkspace') : title
    }

    function findWorkspace(workspaces, sessionId) {
      const id = typeof sessionId === 'string' ? sessionId : undefined
      if (id === undefined) return undefined
      return workspaces.items.find(item => item.sessionIds.includes(id))
    }

    function currentSessionId(list) {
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

    function createStore(initial) {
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

    function sameState(left, right) {
      return left.activeTab === right.activeTab
        && sameArray(left.openTabs, right.openTabs)
        && sameMap(left.lastSession, right.lastSession)
    }

    function loadState() {
      try {
        if (typeof localStorage === 'undefined') return { ...EMPTY_STATE }
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw === null) return { ...EMPTY_STATE }
        const parsed = JSON.parse(raw)
        if (parsed === null || typeof parsed !== 'object' || parsed.version !== 1) return { ...EMPTY_STATE }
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
        return { openTabs, activeTab, lastSession }
      } catch (_error) {
        return { ...EMPTY_STATE }
      }
    }

    function saveState(state) {
      try {
        if (typeof localStorage === 'undefined') return
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          version: 1,
          openTabs: state.openTabs,
          activeTab: state.activeTab,
          lastSession: state.lastSession,
        }))
      } catch (_error) {
        // A full or blocked storage must not break navigation.
      }
    }

    function iconProps(size) {
      return {
        width: size, height: size, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      }
    }

    function HomeIcon({ size = 16 }) {
      return h('svg', iconProps(size), h('path', { d: 'M3.5 9.5 10 4l6.5 5.5' }), h('path', { d: 'M5.5 8.5V16h9V8.5' }))
    }

    function PlusIcon({ size = 16 }) {
      return h('svg', iconProps(size), h('path', { d: 'M10 4v12' }), h('path', { d: 'M4 10h12' }))
    }

    function SearchIcon({ size = 16 }) {
      return h('svg', iconProps(size), h('circle', { cx: 9, cy: 9, r: 5 }), h('path', { d: 'M13 13l3.5 3.5' }))
    }

    function CloseIcon({ size = 12 }) {
      return h('svg', iconProps(size), h('path', { d: 'M5 5l10 10' }), h('path', { d: 'M15 5 5 15' }))
    }

    function ArchiveIcon({ size = 16 }) {
      return h('svg', iconProps(size),
        h('rect', { x: 3, y: 5, width: 14, height: 11, rx: 2 }),
        h('path', { d: 'M3 8.5h14' }),
        h('path', { d: 'M8 11.5h4' }))
    }

    function relativeTimeLabel(updatedAt, t) {
      if (typeof updatedAt !== 'number' || !Number.isFinite(updatedAt)) return ''
      const seconds = Math.max(0, Math.floor((Date.now() - updatedAt) / 1000))
      if (seconds < 60) return t('timeNow')
      const minutes = Math.floor(seconds / 60)
      if (minutes < 60) return t('timeMinutes', { n: minutes })
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return t('timeHours', { n: hours })
      return t('timeDays', { n: Math.floor(hours / 24) })
    }

    function SearchField({ value, onChange, placeholder, ariaLabel, inputRef }) {
      return h('div', { className: 'dswt-search' },
        h(SearchIcon, { size: 14 }),
        h('input', {
          ref: inputRef,
          className: 'dswt-searchInput',
          type: 'search',
          value,
          placeholder,
          'aria-label': ariaLabel,
          onChange: event => { onChange(event.target.value) },
        }))
    }

    function TabBar(props) {
      const {
        useWorkspaceTabs, useWorkspaces, usePanelInfo, openTab, closeTab, selectHome, t,
      } = props
      const state = useWorkspaceTabs(snapshot => snapshot)
      const workspaces = useWorkspaces(snapshot => snapshot.items)
      const panelId = usePanelInfo(info => info.activePanelId)
      const activeTab = panelId === HOME_PANEL_ID ? 'home' : (state.activeTab ?? 'home')
      const openTabs = state.openTabs.filter(id => workspaces.some(workspace => workspace.workspaceId === id))

      const moveFocus = (event, id) => {
        const list = event.currentTarget.closest('.dswt-tabs')
        if (list === null) return
        const tabs = Array.from(list.querySelectorAll('[role="tab"]'))
        const index = tabs.indexOf(event.currentTarget)
        if (index < 0) return
        let next = index
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
        else if (event.key === 'Home') next = 0
        else if (event.key === 'End') next = tabs.length - 1
        else return
        event.preventDefault()
        tabs[next]?.focus()
      }

      const onTabKeyDown = (event, id) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
          moveFocus(event, id)
          return
        }
        if ((event.key === 'Delete' || event.key === 'Backspace') && id !== 'home') {
          event.preventDefault()
          closeTab(id)
        }
      }

      const homeActive = activeTab === 'home'
      return h('div', { className: 'dswt-tabs', role: 'tablist', 'aria-label': t('tabsLabel') },
        h('div', { className: 'dswt-tabWrap' },
          h('button', {
            type: 'button', role: 'tab', className: cx('dswt-tab', homeActive && 'dswt-tabActive'),
            'aria-selected': homeActive, tabIndex: homeActive ? 0 : -1,
            title: t('home'), onClick: () => { selectHome() }, onKeyDown: event => { onTabKeyDown(event, 'home') },
          }, h(HomeIcon, { size: 14 }), h('span', { className: 'dswt-tabTitle' }, t('home')))),
        openTabs.map((id) => {
          const workspace = workspaces.find(item => item.workspaceId === id)
          if (workspace === undefined) return null
          const title = workspaceTitle(workspace, t)
          const active = activeTab === id
          return h('div', { key: id, className: cx('dswt-tabWrap', active && 'dswt-tabWrapActive') },
            h('button', {
              type: 'button', role: 'tab', className: cx('dswt-tab', active && 'dswt-tabActive'),
              'aria-selected': active, tabIndex: active ? 0 : -1, title,
              onClick: () => { openTab(id) },
              onKeyDown: event => { onTabKeyDown(event, id) },
              onAuxClick: (event) => { if (event.button === 1) { event.preventDefault(); closeTab(id) } },
            }, h('span', { className: 'dswt-tabTitle' }, title)),
            h('button', {
              type: 'button', className: 'dswt-tabClose', 'aria-label': t('closeTab', { name: title }), title: t('closeTab', { name: title }),
              tabIndex: 0,
              onClick: (event) => { event.stopPropagation(); closeTab(id) },
            }, h(CloseIcon, { size: 12 })))
        }))
    }

    function HeaderTabBar(props) {
      return h('div', { className: 'dswt-tabs-header' }, h(TabBar, props))
    }

    function SessionRow(props) {
      const {
        row, archived, current, t, openSession, useSessionAccess, unarchiveSession,
        onArchivedClick, onRestoreFailed,
      } = props
      const canRestore = useSessionAccess(row.id, 'workspace/unarchiveSession')
      const title = row.blank ? t('newSession') : (row.title || t('untitled'))
      const open = () => {
        if (archived) onArchivedClick()
        else openSession(row.id)
      }
      return h('div', {
        className: cx('dswt-row', current && !archived && 'dswt-rowSelected', archived && 'dswt-rowArchived'),
        role: 'treeitem',
        'aria-selected': current && !archived,
        'aria-description': archived ? t('archivedNotice') : undefined,
        tabIndex: 0,
        title: archived ? t('archivedNotice') : title,
        onClick: open,
        onKeyDown: (event) => {
          if (event.target !== event.currentTarget) return
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          open()
        },
      },
      h('span', { className: 'dswt-rowTitle' }, title),
      !row.blank && h('span', { className: 'dswt-rowTime' }, relativeTimeLabel(row.updatedAt, t)),
      archived && canRestore && h('button', {
        type: 'button', className: 'dswt-restore', title: t('restore'),
        onClick: (event) => {
          event.stopPropagation()
          Promise.resolve(unarchiveSession(row.id)).catch(() => { onRestoreFailed() })
        },
      }, t('restore')))
    }

    function SearchBoxRow(props) {
      const {
        query, setQuery, placeholder, ariaLabel, inputRef, archived, showArchived, onToggleArchived, t,
      } = props
      return h('div', { className: 'dswt-searchRow' },
        h(SearchField, { value: query, onChange: setQuery, placeholder, ariaLabel, inputRef }),
        archived && h('button', {
          type: 'button', className: 'dswt-iconButton',
          'aria-label': showArchived ? t('hideArchived') : t('showArchived'),
          'aria-pressed': showArchived,
          title: showArchived ? t('hideArchived') : t('showArchived'),
          onClick: onToggleArchived,
        }, h(ArchiveIcon, { size: 16 })))
    }

    function HomeSidebarContent(props) {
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

    function WorkspaceSidebarContent(props) {
      const {
        workspace, sessions, snapshot, query, setQuery, inputRef, showArchived, setShowArchived,
        current, t, openSession, unarchiveSession, useSessionAccess, selectHome, setNotice,
        bindScrollerRef,
      } = props
      const archived = useMemo(() => new Set(snapshot.archivedSessionIds), [snapshot.archivedSessionIds])
      const pinnedIndex = useMemo(() => {
        const map = new Map()
        snapshot.pinnedSessionIds.forEach((id, index) => map.set(id, index))
        return map
      }, [snapshot.pinnedSessionIds])
      const orderIndex = useMemo(() => {
        const map = new Map()
        workspace.sessionIds.forEach((id, index) => map.set(id, index))
        return map
      }, [workspace.sessionIds])
      const normalized = query.trim().toLowerCase()

      const candidates = workspace.sessionIds
        .map(id => sessions.byId[id])
        .filter(row => row !== undefined)
        .filter(row => !row.blank || row.id === current)
      const visible = candidates
        .filter(row => showArchived || !archived.has(row.id))
        .filter((row) => {
          if (normalized === '') return true
          const title = row.title || t('untitled')
          return title.toLowerCase().includes(normalized) || row.id.toLowerCase().includes(normalized)
        })
        .sort((left, right) => {
          const leftPinned = pinnedIndex.get(left.id)
          const rightPinned = pinnedIndex.get(right.id)
          if (leftPinned !== undefined && rightPinned !== undefined) return leftPinned - rightPinned
          if (leftPinned !== undefined) return -1
          if (rightPinned !== undefined) return 1
          return (orderIndex.get(left.id) ?? 0) - (orderIndex.get(right.id) ?? 0)
        })

      const archivedCount = candidates.filter(row => archived.has(row.id)).length
      const visibleCandidates = candidates.filter(row => showArchived || !archived.has(row.id))
      return h(React.Fragment, null,
        h('div', { className: 'dswt-sectionHeader' },
          h('button', {
            type: 'button', className: 'dswt-iconButton', 'aria-label': t('home'), title: t('home'),
            onClick: () => { selectHome() },
          }, h(HomeIcon, { size: 16 })),
          h('span', { className: 'dswt-sectionTitle' }, workspaceTitle(workspace, t))),
        h(SearchBoxRow, {
          query, setQuery, placeholder: t('searchSessions'), ariaLabel: t('searchSessions'), inputRef,
          archived: archivedCount > 0, showArchived, onToggleArchived: () => { setShowArchived(value => !value) }, t,
        }),
        h('div', { ref: bindScrollerRef, className: 'dswt-listArea', role: 'tree', 'aria-label': t('sessions') },
          candidates.length === 0
            ? h('div', { className: 'dswt-empty' }, t('noSessions'))
            : visibleCandidates.length === 0 && archivedCount > 0 && !showArchived
              ? h('div', { className: 'dswt-empty' }, t('archivedHidden', { n: archivedCount }))
              : visible.length === 0
                ? h('div', { className: 'dswt-empty' }, t('noSessionsMatch'))
              : visible.map(row => h(SessionRow, {
                key: row.id,
                row,
                archived: archived.has(row.id),
                current: row.id === current,
                t,
                openSession,
                useSessionAccess,
                unarchiveSession,
                onArchivedClick: () => { setNotice(t('archivedNotice')) },
                onRestoreFailed: () => { setNotice(t('restoreFailed')) },
              }))))
    }

    function SidebarBrowser(props) {
      const {
        wide, expandSidebar, useWorkspaceTabs, useCompactNewSession,
        useWorkspaces, useSessions, usePanelInfo, useRemoteAccess, useDirectoryFlow,
        useSectionScroller, renderFactorySlot, t, openTab, selectHome, openSession, startNewSession, addWorkspace, unarchiveSession,
      } = props
      const state = useWorkspaceTabs(snapshot => snapshot)
      const snapshot = useWorkspaces(value => value)
      const sessions = useSessions(value => value)
      const panelId = usePanelInfo(info => info.activePanelId)
      const compact = useCompactNewSession(value => value ?? true)
      const canCreate = useRemoteAccess('session/create')
      const directoryFlowAvailable = useDirectoryFlow(occupied => occupied)
      const scroller = useSectionScroller()
      const [query, setQuery] = useState('')
      const [showArchived, setShowArchived] = useState(false)
      const [notice, setNotice] = useState(null)
      const [error, setError] = useState(null)
      const [flowOpen, setFlowOpen] = useState(false)
      const [pickingFolder, setPickingFolder] = useState(false)
      const [searchRequested, setSearchRequested] = useState(false)
      const inputRef = useRef(null)

      const activeTab = panelId === HOME_PANEL_ID ? 'home' : (state.activeTab ?? 'home')
      const activeWorkspace = activeTab === 'home'
        ? undefined
        : snapshot.items.find(item => item.workspaceId === activeTab)
      const mode = activeWorkspace === undefined ? 'home' : 'workspace'
      const current = currentSessionId(sessions)

      useEffect(() => {
        setQuery('')
        setShowArchived(false)
        setNotice(null)
        setError(null)
        setFlowOpen(false)
        setPickingFolder(false)
      }, [mode, activeWorkspace?.workspaceId])

      useEffect(() => {
        if (!wide || !searchRequested) return
        setSearchRequested(false)
        inputRef.current?.focus()
      }, [wide, searchRequested])

      useEffect(() => {
        if (notice === null) return
        const timer = setTimeout(() => { setNotice(null) }, 5000)
        return () => { clearTimeout(timer) }
      }, [notice])

      const onAddWorkspace = useCallback(() => {
        if (pickingFolder || !directoryFlowAvailable) return
        setError(null)
        setFlowOpen(true)
      }, [directoryFlowAvailable, pickingFolder])
      const onPicked = useCallback((path) => {
        setPickingFolder(true)
        Promise.resolve()
          .then(() => addWorkspace(path))
          .then(() => { setFlowOpen(false) })
          .catch(() => { setFlowOpen(false); setError(t('addWorkspaceFailed')) })
          .finally(() => { setPickingFolder(false) })
      }, [addWorkspace, t])

      if (!wide) {
        return h('div', { className: 'dswt-sidebar dswt-rail' },
          compact && canCreate && h('button', {
            type: 'button', className: 'dswt-railButton', 'aria-label': t('newSession'), title: t('newSession'),
            onClick: () => { startNewSession(mode === 'workspace' ? activeWorkspace.workspaceId : undefined) },
          }, h(PlusIcon, { size: 18 })),
          h('button', {
            type: 'button', className: 'dswt-railButton', 'aria-label': t('home'), title: t('home'),
            onClick: () => { selectHome() },
          }, h(HomeIcon, { size: 18 })),
          h('button', {
            type: 'button', className: 'dswt-railButton', 'aria-label': t('search'), title: t('search'),
            onClick: () => { setSearchRequested(true); expandSidebar?.() },
          }, h(SearchIcon, { size: 18 })),
          mode === 'home' && directoryFlowAvailable && h('button', {
            type: 'button', className: 'dswt-railButton', 'aria-label': t('addWorkspace'), title: t('addWorkspace'),
            disabled: pickingFolder, onClick: onAddWorkspace,
          }, h(PlusIcon, { size: 18 })),
          directoryFlowAvailable && renderFactorySlot('directory.browser', {
            open: flowOpen,
            busy: pickingFolder,
            onPicked,
            onCancel: () => { setFlowOpen(false) },
            onError: () => { setFlowOpen(false); setError(t('addWorkspaceFailed')) },
          }, { fallback: null }))
      }

      return h('div', { className: 'dswt-sidebar' },
        compact && canCreate && h('button', {
          type: 'button', className: 'dswt-newSession', title: t('newSession'),
          onClick: () => { startNewSession(mode === 'workspace' ? activeWorkspace.workspaceId : undefined) },
        }, h(PlusIcon, { size: 14 }), h('span', { className: 'dswt-newSessionLabel' }, t('newSession'))),
        error !== null && h('div', { className: 'dswt-notice dswt-noticeError', role: 'alert' }, error),
        notice !== null && h('div', { className: 'dswt-notice', role: 'status' }, notice),
        directoryFlowAvailable && renderFactorySlot('directory.browser', {
          open: flowOpen,
          busy: pickingFolder,
          onPicked,
          onCancel: () => { setFlowOpen(false) },
          onError: () => { setFlowOpen(false); setError(t('addWorkspaceFailed')) },
        }, { fallback: null }),
        mode === 'home'
          ? h(HomeSidebarContent, {
            snapshot, state, query, setQuery, inputRef, onAddWorkspace, busyAdd: pickingFolder, openTab, t,
            directoryFlowAvailable, bindScrollerRef: scroller.bindScrollerRef,
          })
          : h(WorkspaceSidebarContent, {
            workspace: activeWorkspace, sessions, snapshot, query, setQuery, inputRef,
            showArchived, setShowArchived, current, t, openSession, unarchiveSession,
            useSessionAccess: props.useSessionAccess, selectHome, setNotice,
            bindScrollerRef: scroller.bindScrollerRef,
          }))
    }

    function NewSessionHoc(props) {
      const { useCompactNewSession } = props
      const compact = useCompactNewSession(value => value ?? true)
      return compact ? null : props.children
    }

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

    function HomePanel(props) {
      const {
        useWorkspaces, useSessions, useWorkspaceTabs, useDirectoryFlow, renderFactorySlot, t, openTab, addWorkspace,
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
                })))))
    }

    function SettingsRowText({ title, description, failed, t }) {
      return h('div', { className: 'dswt-settingsText' },
        h('div', { className: 'dswt-settingsTitle' }, title),
        h('div', { className: 'dswt-settingsDescription' }, description),
        failed && h('div', { className: 'dswt-settingsError', role: 'alert' }, t('settings.saveFailed')))
    }

    function StartupViewRow(props) {
      const { useStartupView, setStartupView, t } = props
      const value = useStartupView(current => current) ?? 'last'
      const [busy, setBusy] = useState(false)
      const [failed, setFailed] = useState(false)
      const change = useCallback((next) => {
        if (busy || next === value) return
        setFailed(false)
        setBusy(true)
        Promise.resolve()
          .then(() => setStartupView(next))
          .then((accepted) => { if (!accepted) setFailed(true) }, () => { setFailed(true) })
          .finally(() => { setBusy(false) })
      }, [busy, value, setStartupView])
      const onKeyDown = useCallback((event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
        event.preventDefault()
        const next = value === 'last' ? 'home' : 'last'
        change(next)
        const group = event.currentTarget.closest('.dswt-segment')
        const buttons = group === null ? [] : Array.from(group.querySelectorAll('[role="radio"]'))
        buttons.find(button => button.getAttribute('aria-checked') === 'true')?.focus()
      }, [change, value])
      return h('div', { className: 'dswt-settingsRow' },
        h(SettingsRowText, { title: t('settings.startup.title'), description: t('settings.startup.description'), failed, t }),
        h('div', { className: 'dswt-segment', role: 'radiogroup', 'aria-label': t('settings.startup.title') },
          h('button', {
            type: 'button', role: 'radio', 'aria-checked': value === 'last', disabled: busy,
            className: cx('dswt-segmentButton', value === 'last' && 'dswt-segmentButtonActive'),
            onClick: () => { change('last') }, onKeyDown,
          }, t('settings.startup.last')),
          h('button', {
            type: 'button', role: 'radio', 'aria-checked': value === 'home', disabled: busy,
            className: cx('dswt-segmentButton', value === 'home' && 'dswt-segmentButtonActive'),
            onClick: () => { change('home') }, onKeyDown,
          }, t('settings.startup.home'))))
    }

    function CompactNewSessionRow(props) {
      const { useCompactNewSession, setCompactNewSession, t } = props
      const value = useCompactNewSession(current => current) ?? true
      const [busy, setBusy] = useState(false)
      const [failed, setFailed] = useState(false)
      const change = useCallback((next) => {
        if (busy || next === value) return
        setFailed(false)
        setBusy(true)
        Promise.resolve()
          .then(() => setCompactNewSession(next))
          .then((accepted) => { if (!accepted) setFailed(true) }, () => { setFailed(true) })
          .finally(() => { setBusy(false) })
      }, [busy, value, setCompactNewSession])
      return h('div', { className: 'dswt-settingsRow' },
        h(SettingsRowText, { title: t('settings.compact.title'), description: t('settings.compact.description'), failed, t }),
        h('button', {
          type: 'button', role: 'switch', 'aria-checked': value, 'aria-label': t('settings.compact.title'),
          className: 'dswt-switch', disabled: busy, onClick: () => { change(!value) },
        }, h('span', { className: 'dswt-switchKnob' })))
    }

    function apply(ctx, config) {
      ctx.effect(() => {
        const style = document.createElement('style')
        style.textContent = CSS
        document.head.appendChild(style)
        return () => { style.remove() }
      }, 'workspace-tabs: styles')

      ctx.effect(() => {
        const enDisposer = ctx.locale.register(NS, 'en', en)
        const ruDisposer = ctx.locale.register(NS, 'ru', ru)
        const zhDisposer = ctx.locale.register(NS, 'zh', zh)
        return () => { enDisposer(); ruDisposer(); zhDisposer() }
      }, 'workspace-tabs: dictionaries')

      const fallbackCompact = { getSnapshot: () => true, subscribe: () => () => {} }
      const fallbackStartup = { getSnapshot: () => 'last', subscribe: () => () => {} }
      const compactRef = config?.compactNewSession ?? fallbackCompact
      const startupRef = config?.startupView ?? fallbackStartup

      const store = createStore(loadState())
      const setState = (patch) => {
        const current = store.getSnapshot()
        const next = { ...current, ...patch }
        if (sameState(current, next)) return
        store.set(next)
        saveState(next)
      }

      const getWorkspaces = () => ctx.workspaces.list.getSnapshot()
      const getSessions = () => ctx.sessions.list.getSnapshot()
      let homePanelReady = false
      const showHomePanel = () => {
        if (!homePanelReady) return
        try {
          ctx.layout.selectPanel(HOME_PANEL_ID)
        } catch (_error) {
          // The main panel declaration can be temporarily unavailable during composition swaps.
        }
      }

      const recordCurrent = (workspaces, sessions, current) => {
        if (current === undefined) return
        const workspace = findWorkspace(workspaces, current)
        if (workspace === undefined) return
        const state = store.getSnapshot()
        if (state.lastSession[workspace.workspaceId] === current) return
        setState({ lastSession: { ...state.lastSession, [workspace.workspaceId]: current } })
      }

      const setActiveWorkspace = (workspaceId) => {
        const current = store.getSnapshot()
        const openTabs = current.openTabs.includes(workspaceId) ? current.openTabs : [...current.openTabs, workspaceId]
        setState({ openTabs, activeTab: workspaceId })
      }

      const openWorkspaceTab = (workspaceId) => {
        const workspaces = getWorkspaces()
        const workspace = workspaces.items.find(item => item.workspaceId === workspaceId)
        if (workspace === undefined) {
          setState({ activeTab: 'home' })
          showHomePanel()
          return
        }
        setActiveWorkspace(workspaceId)
        const sessions = getSessions()
        const current = currentSessionId(sessions)
        const remembered = store.getSnapshot().lastSession[workspaceId]
        const valid = remembered !== undefined
          && workspace.sessionIds.includes(remembered)
          && !workspaces.archivedSessionIds.includes(remembered)
          && sessions.byId[remembered] !== undefined
        const alreadyThere = valid
          && remembered === current
          && store.getSnapshot().activeTab === workspaceId
          && ctx.layout.panelInfo.getSnapshot().activePanelId === null
        if (alreadyThere) return
        if (valid) {
          setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: remembered } })
          ctx.uiWorkspace.openSession(remembered)
          return
        }
        if (current !== undefined && workspace.sessionIds.includes(current) && !workspaces.archivedSessionIds.includes(current)) {
          setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: current } })
          ctx.uiWorkspace.openSession(current)
          return
        }
        ctx.uiWorkspace.startSession(workspaceId)
      }

      const selectHome = () => {
        setState({ activeTab: 'home' })
        showHomePanel()
      }

      const openSession = (sessionId) => {
        ctx.uiWorkspace.openSession(sessionId)
      }

      const startNewSession = (workspaceId) => {
        ctx.uiWorkspace.startSession(workspaceId)
      }

      const addWorkspace = async (path) => {
        if (typeof path !== 'string') return undefined
        return ctx.workspaces.create({ path })
      }

      const unarchiveSession = (sessionId) => ctx.uiWorkspace.unarchiveSession(sessionId)

      const closeTab = (workspaceId) => {
        const current = store.getSnapshot()
        const index = current.openTabs.indexOf(workspaceId)
        if (index < 0) return
        const openTabs = current.openTabs.filter(id => id !== workspaceId)
        if (current.activeTab !== workspaceId) {
          setState({ openTabs })
          return
        }
        const next = current.openTabs[index + 1] ?? current.openTabs[index - 1]
        if (next === undefined) {
          setState({ openTabs, activeTab: 'home' })
          showHomePanel()
          return
        }
        setState({ openTabs, activeTab: next })
        openWorkspaceTab(next)
      }

      let bootstrapped = false
      let bootTimer = null
      let lastSeenCurrent

      const reconcileWorkspaces = (workspaces) => {
        const ids = new Set(workspaces.items.map(item => item.workspaceId))
        const current = store.getSnapshot()
        const openTabs = current.openTabs.filter(id => ids.has(id))
        const lastSession = {}
        for (const [workspaceId, sessionId] of Object.entries(current.lastSession)) {
          if (ids.has(workspaceId)) lastSession[workspaceId] = sessionId
        }
        let activeTab = current.activeTab
        const activeRemoved = activeTab !== null && activeTab !== 'home' && !ids.has(activeTab)
        if (activeRemoved) activeTab = 'home'
        setState({ openTabs, lastSession, activeTab })
        return activeRemoved
      }

      const bootstrap = (workspaces, sessions, current) => {
        if (bootstrapped) return
        bootstrapped = true
        if (bootTimer !== null) {
          clearTimeout(bootTimer)
          bootTimer = null
        }
        const startup = startupRef.getSnapshot() ?? 'last'
        const saved = store.getSnapshot()
        if (startup === 'home') {
          lastSeenCurrent = current
          recordCurrent(workspaces, sessions, current)
          setState({ activeTab: 'home' })
          showHomePanel()
          return
        }
        if (saved.activeTab === 'home') {
          lastSeenCurrent = current
          recordCurrent(workspaces, sessions, current)
          setState({ activeTab: 'home' })
          showHomePanel()
          return
        }
        if (saved.activeTab !== null && workspaces.items.some(item => item.workspaceId === saved.activeTab)) {
          lastSeenCurrent = current
          openWorkspaceTab(saved.activeTab)
          return
        }
        if (current !== undefined) {
          const workspace = findWorkspace(workspaces, current)
          if (workspace !== undefined) {
            lastSeenCurrent = current
            setActiveWorkspace(workspace.workspaceId)
            recordCurrent(workspaces, sessions, current)
            return
          }
        }
        lastSeenCurrent = current
        setState({ activeTab: 'home' })
        showHomePanel()
      }

      const maybeBootstrap = () => {
        if (bootstrapped) return
        const workspaces = getWorkspaces()
        const sessions = getSessions()
        if (workspaces.phase !== 'ready' || sessions.phase !== 'ready') return
        const current = currentSessionId(sessions)
        if (current !== undefined) {
          bootstrap(workspaces, sessions, current)
          return
        }
        if (bootTimer === null) {
          bootTimer = setTimeout(() => {
            bootTimer = null
            if (bootstrapped) return
            const latest = getSessions()
            bootstrap(getWorkspaces(), latest, currentSessionId(latest))
          }, 3000)
        }
      }

      const syncCurrent = (workspaces, sessions, force = false) => {
        const current = currentSessionId(sessions)
        if (current === lastSeenCurrent) return
        if (current === undefined) {
          lastSeenCurrent = current
          return
        }
        recordCurrent(workspaces, sessions, current)
        const workspace = findWorkspace(workspaces, current)
        if (workspace === undefined) {
          lastSeenCurrent = current
          return
        }
        if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null && !force) return
        lastSeenCurrent = current
        if (store.getSnapshot().activeTab !== workspace.workspaceId) {
          setActiveWorkspace(workspace.workspaceId)
        }
      }

      const onListsChanged = () => {
        const workspaces = getWorkspaces()
        const sessions = getSessions()
        if (workspaces.phase === 'ready') {
          const activeRemoved = reconcileWorkspaces(workspaces)
          if (activeRemoved && bootstrapped) showHomePanel()
        }
        if (!bootstrapped) {
          maybeBootstrap()
          return
        }
        if (workspaces.phase === 'ready' && sessions.phase === 'ready') syncCurrent(workspaces, sessions)
      }

      ctx.effect(() => {
        const disposeWorkspaces = ctx.workspaces.list.subscribe(onListsChanged)
        const disposeSessions = ctx.sessions.list.subscribe(onListsChanged)
        const disposePanel = ctx.layout.panelInfo.subscribe(() => {
          const activePanel = ctx.layout.panelInfo.getSnapshot().activePanelId
          if (activePanel === HOME_PANEL_ID && store.getSnapshot().activeTab !== 'home') {
            setState({ activeTab: 'home' })
          }
          if (activePanel === null && bootstrapped) {
            const workspaces = getWorkspaces()
            const sessions = getSessions()
            if (workspaces.phase === 'ready' && sessions.phase === 'ready') syncCurrent(workspaces, sessions, true)
          }
        })
        maybeBootstrap()
        return () => {
          disposeWorkspaces()
          disposeSessions()
          disposePanel()
          if (bootTimer !== null) {
            clearTimeout(bootTimer)
            bootTimer = null
          }
        }
      }, 'workspace-tabs: state bridge')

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
        hooks: { workspaceTabs: store, compactNewSession: compactRef, directoryFlow: directoryFlowSource },
        openTab: openWorkspaceTab,
        closeTab,
        selectHome,
        openSession,
        startNewSession,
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
        }, HomePanel)
        homePanelReady = true
        if (bootstrapped && store.getSnapshot().activeTab === 'home') showHomePanel()
        return () => {
          homePanelReady = false
          dispose()
        }
      })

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

    return {
      inject: ['slots', 'locale', 'layout', 'uiWorkspace', 'workspaces', 'sessions'],
      apply,
    }
  },
})
