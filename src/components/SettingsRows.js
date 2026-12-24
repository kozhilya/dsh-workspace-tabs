import React, { h, useCallback, useState } from '../react.js'
import { cx } from '../lib/cx.js'

function SettingsRowText({ title, description, failed, t }) {
  return h('div', { className: 'dswt-settingsText' },
    h('div', { className: 'dswt-settingsTitle' }, title),
    h('div', { className: 'dswt-settingsDescription' }, description),
    failed && h('div', { className: 'dswt-settingsError', role: 'alert' }, t('settings.saveFailed')))
}

export function StartupViewRow(props) {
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

export function CompactNewSessionRow(props) {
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
