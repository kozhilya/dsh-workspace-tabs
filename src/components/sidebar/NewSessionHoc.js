import React, { h } from '../../react.js'

export function NewSessionHoc(props) {
  const { useCompactNewSession } = props
  const compact = useCompactNewSession(value => value ?? true)
  return compact ? null : props.children
}
