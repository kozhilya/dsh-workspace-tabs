import React, { h } from '../react.js'
import { SearchIcon } from './icons.js'

export function SearchField({ value, onChange, placeholder, ariaLabel, inputRef }) {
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
