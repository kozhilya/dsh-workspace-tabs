import React, { h, useEffect, useRef, useState } from '../react.js'
import { TAB_ICON_IDS, TAB_ICON_SET, iconLabel } from '../icons/catalog.js'
import { cx } from '../lib/cx.js'
import { defaultTabIcon, normalizeCustomIcon, tabIconName, workspaceTitle } from '../lib/workspaces.js'
import { CloseIcon, CustomIconImage, TabIcon } from './icons.js'

function useTabDialogLayer(dialogRef, onClose) {
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog === null || typeof document === 'undefined') return undefined
    const previous = document.activeElement
    const focusable = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
    const initial = dialog.querySelector('[data-tab-dialog-autofocus]') ?? dialog.querySelector(focusable) ?? dialog
    if (!dialog.contains(document.activeElement)) initial.focus({ preventScroll: true })
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return
      if (event.key === 'Escape' && !event.shiftKey) {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const items = Array.from(dialog.querySelectorAll(focusable)).filter(item => !item.closest('[inert], [hidden]'))
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (active === dialog || !dialog.contains(active)) {
        event.preventDefault()
        const target = event.shiftKey ? last : first
        target.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [dialogRef, onClose])
}

function TabSettingsDialog(props) {
  const { workspace, prefs, t, onClose, setTabIcon, setTabCustomIcon, setTabPinned, setTabShowLabel } = props
  const dialogRef = useRef(null)
  useTabDialogLayer(dialogRef, onClose)
  const title = workspaceTitle(workspace, t)
  const currentIcon = typeof prefs.icon === 'string' && TAB_ICON_SET.has(prefs.icon) ? prefs.icon : null
  const currentCustomIcon = typeof prefs.customIcon === 'string' ? prefs.customIcon : null
  const pinned = prefs.pinned === true
  const showLabel = prefs.showLabel === true
  const previewIcon = tabIconName(workspace, prefs)
  const [customDraft, setCustomDraft] = useState(() => currentCustomIcon ?? '')
  const [customInvalid, setCustomInvalid] = useState(false)
  const [customLoad, setCustomLoad] = useState({ value: null, failed: false })
  const [customLoaded, setCustomLoaded] = useState(null)
  useEffect(() => {
    setCustomDraft(currentCustomIcon ?? '')
    setCustomInvalid(false)
    setCustomLoad({ value: null, failed: false })
    setCustomLoaded(null)
  }, [currentCustomIcon])
  // A load failure belongs to the image that actually failed, not to a
  // later source that replaced it.
  const customLoadFailed = currentCustomIcon !== null && customLoad.value === currentCustomIcon && customLoad.failed
  const markCustomLoadFailed = value => {
    setCustomLoad(previous => (previous.value === value && previous.failed ? previous : { value, failed: true }))
  }
  const applyCustomIcon = () => {
    const value = customDraft.trim()
    if (value === '') {
      setTabCustomIcon(workspace.workspaceId, undefined)
      setCustomInvalid(false)
      setCustomLoad({ value: null, failed: false })
      return
    }
    if (normalizeCustomIcon(value) === undefined) {
      setCustomInvalid(true)
      return
    }
    if (setTabCustomIcon(workspace.workspaceId, value) === false) {
      setCustomInvalid(true)
      return
    }
    setCustomInvalid(false)
    setCustomLoad({ value: null, failed: false })
  }
  const titleId = 'dswt-tab-settings-title'
  return h('div', { className: 'dswt-dialogRoot' },
    h('div', { className: 'dswt-dialogMask', 'aria-hidden': 'true', onClick: onClose }),
    h('div', {
      ref: dialogRef, className: 'dswt-dialog', role: 'dialog', 'aria-modal': 'true',
      'aria-labelledby': titleId, tabIndex: -1,
    },
    h('div', { className: 'dswt-dialogHeader' },
      h('h2', { id: titleId, className: 'dswt-dialogTitle' }, t('tabSettings.title')),
      h('button', {
        type: 'button', className: 'dswt-dialogClose', 'aria-label': t('close'), title: t('close'),
        onClick: onClose,
      }, h(CloseIcon, { size: 14 }))),
    h('div', { className: 'dswt-dialogBody' },
      h('div', { className: 'dswt-dialogSubject' },
        h('span', { className: 'dswt-dialogSubjectIcon' },
          currentCustomIcon !== null
            ? h(CustomIconImage, {
              value: currentCustomIcon, size: 20, className: 'dswt-previewCustomIcon',
              fallback: h(TabIcon, { name: previewIcon, size: 20 }),
              onError: () => { markCustomLoadFailed(currentCustomIcon) },
            })
            : h(TabIcon, { name: previewIcon, size: 20 })),
        h('span', { className: 'dswt-dialogSubjectText' },
          h('span', { className: 'dswt-dialogSubjectTitle' }, title),
          h('span', { className: 'dswt-dialogSubjectPath' }, workspace.path))),
      h('div', { className: 'dswt-dialogSection' },
        h('div', { className: 'dswt-dialogLabel' }, t('tabSettings.icon')),
        h('div', { className: 'dswt-iconGrid', role: 'group', 'aria-label': t('tabSettings.icon') },
          h('button', {
            type: 'button',
            className: cx('dswt-iconChoice', currentIcon === null && currentCustomIcon === null && 'dswt-iconChoiceActive'),
            'aria-pressed': currentIcon === null && currentCustomIcon === null,
            'aria-label': t('icon.default'), title: t('icon.default'),
            onClick: () => { setTabIcon(workspace.workspaceId, undefined) },
          }, h(TabIcon, { name: defaultTabIcon(workspace), size: 18 })),
          TAB_ICON_IDS.map(iconId => h('button', {
            key: iconId, type: 'button',
            className: cx('dswt-iconChoice', currentIcon === iconId && 'dswt-iconChoiceActive'),
            'aria-pressed': currentIcon === iconId,
            'aria-label': iconLabel(iconId, t), title: iconLabel(iconId, t),
            onClick: () => { setTabIcon(workspace.workspaceId, iconId) },
          }, h(TabIcon, { name: iconId, size: 18 }))))),
      h('div', { className: 'dswt-dialogSection' },
        h('div', { className: 'dswt-dialogLabel' }, t('tabSettings.customIcon')),
        currentCustomIcon !== null && h('div', { className: 'dswt-customIconPreview' },
          h('span', { className: 'dswt-customIconPreviewGlyph' },
            h(CustomIconImage, {
              value: currentCustomIcon, size: 24, className: 'dswt-previewCustomIcon dswt-previewCustomIconLarge',
              fallback: h(TabIcon, { name: previewIcon, size: 24 }),
              onError: () => { markCustomLoadFailed(currentCustomIcon) },
              onLoad: () => { setCustomLoaded(currentCustomIcon) },
            })),
          h('span', { className: 'dswt-customIconPreviewText' }, currentCustomIcon)),
        h('div', { className: 'dswt-customIconForm' },
          h('input', {
            className: 'dswt-customIconInput',
            type: 'text',
            value: customDraft,
            placeholder: t('tabSettings.customIconPlaceholder'),
            'aria-label': t('tabSettings.customIcon'),
            'aria-invalid': customInvalid,
            spellCheck: false,
            autoComplete: 'off',
            onChange: event => {
              setCustomDraft(event.target.value)
              if (customInvalid) setCustomInvalid(false)
            },
            onKeyDown: event => {
              if (event.key !== 'Enter') return
              event.preventDefault()
              applyCustomIcon()
            },
          }),
          h('button', {
            type: 'button', className: 'dswt-primaryButton', onClick: applyCustomIcon,
            title: t('tabSettings.applyCustomIcon'),
          }, t('tabSettings.applyCustomIcon'))),
        h('div', { className: 'dswt-dialogLabel' }, t('tabSettings.customIconHint')),
        customInvalid && h('div', { className: 'dswt-settingsError', role: 'alert' }, t('tabSettings.customIconInvalid')),
        customLoadFailed && h('div', { className: 'dswt-settingsError', role: 'alert' }, t('tabSettings.customIconLoadFailed')),
        !customInvalid && currentCustomIcon !== null && customLoaded !== currentCustomIcon && !customLoadFailed
          && h('div', { className: 'dswt-customIconCurrent' }, t('tabSettings.customIconLoading')),
        !customInvalid && !customLoadFailed && currentCustomIcon !== null
          && h('div', { className: 'dswt-customIconCurrent', role: 'status' },
            h('span', { className: 'dswt-customIconCurrentLabel' }, t('tabSettings.customIconCurrent')),
            ' ',
            currentCustomIcon)),
      h('div', { className: 'dswt-dialogRows' },
        h('div', { className: 'dswt-dialogRow' },
          h('div', { className: 'dswt-dialogRowText' },
            h('div', { className: 'dswt-dialogRowTitle' }, t('tabSettings.pin')),
            h('div', { className: 'dswt-dialogRowDescription' }, t('tabSettings.pinDescription'))),
          h('button', {
            type: 'button', role: 'switch', 'aria-checked': pinned, 'aria-label': t('tabSettings.pin'),
            className: 'dswt-switch', onClick: () => { setTabPinned(workspace.workspaceId, !pinned) },
          }, h('span', { className: 'dswt-switchKnob' }))),
        pinned && h('div', { className: 'dswt-dialogRow' },
          h('div', { className: 'dswt-dialogRowText' },
            h('div', { className: 'dswt-dialogRowTitle' }, t('tabSettings.showTitle')),
            h('div', { className: 'dswt-dialogRowDescription' }, t('tabSettings.showTitleDescription'))),
          h('button', {
            type: 'button', role: 'switch', 'aria-checked': showLabel, 'aria-label': t('tabSettings.showTitle'),
            className: 'dswt-switch', onClick: () => { setTabShowLabel(workspace.workspaceId, !showLabel) },
          }, h('span', { className: 'dswt-switchKnob' }))))),
    h('div', { className: 'dswt-dialogFooter' },
      h('button', {
        type: 'button', className: 'dswt-primaryButton', 'data-tab-dialog-autofocus': 'true', onClick: onClose,
      }, t('tabSettings.done')))))
}

export function TabDialogHost(props) {
  const {
    useTabDialog, useWorkspaceTabs, useWorkspaces, closeTabSettings, setTabIcon, setTabCustomIcon, setTabPinned, setTabShowLabel, t,
  } = props
  const target = useTabDialog(snapshot => snapshot)
  const state = useWorkspaceTabs(snapshot => snapshot)
  const workspaceSnapshot = useWorkspaces(snapshot => snapshot)
  const workspaceId = target === null || target === undefined ? null : target.workspaceId
  const workspace = workspaceId === null
    ? undefined
    : workspaceSnapshot.items.find(item => item.workspaceId === workspaceId)
  if (workspace === undefined) return null
  return h(TabSettingsDialog, {
    key: workspaceId,
    workspace,
    prefs: state.tabPrefs[workspaceId] ?? {},
    t,
    onClose: closeTabSettings,
    setTabIcon,
    setTabCustomIcon,
    setTabPinned,
    setTabShowLabel,
  })
}
