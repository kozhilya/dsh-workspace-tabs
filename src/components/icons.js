import React, { h, useState } from '../react.js'
import { ICON_SHAPES } from '../icons/catalog.js'
import { customIconImageUrl, tabIconName } from '../lib/workspaces.js'

function iconProps(size) {
  return {
    width: size, height: size, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
  }
}

export function TabIcon({ name, size = 16 }) {
  const shapes = ICON_SHAPES[name] ?? ICON_SHAPES.folder
  return h('svg', iconProps(size), shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })))
}

/**
 * Image for a custom tab icon. A failed or unusable source shows the
 * built-in fallback instead, so the tab always has a recognizable glyph.
 */
export function CustomIconImage({ value, size = 16, className = 'dswt-tabCustomIcon', fallback, onError, onLoad }) {
  const src = customIconImageUrl(value)
  // Track the source that failed rather than a boolean. A new source must
  // get its own attempt even before an effect can reset state.
  const [failedSource, setFailedSource] = useState(null)
  if (src !== undefined && failedSource !== src) {
    return h('img', {
      className,
      src,
      alt: '',
      width: size,
      height: size,
      draggable: false,
      decoding: 'async',
      referrerPolicy: 'no-referrer',
      onLoad: onLoad === undefined ? undefined : () => { onLoad() },
      onError: () => {
        setFailedSource(src)
        if (onError !== undefined) onError()
      },
    })
  }
  return fallback === undefined ? null : fallback
}

/**
 * Leading glyph for a workspace tab. Built-in icons keep their stroke
 * artwork; a custom disk path or http(s) URL renders as an img.
 */
export function TabGlyph({ workspace, prefs, fallbackName, size = 16 }) {
  const fallback = h(TabIcon, { name: fallbackName ?? tabIconName(workspace, prefs), size })
  if (typeof prefs?.customIcon !== 'string') return fallback
  return h(CustomIconImage, {
    value: prefs.customIcon,
    size,
    className: 'dswt-tabCustomIcon',
    fallback,
  })
}

const DEEPSEEK_LOGO_PATH = [
  "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.406",
  "1 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.561",
  "1 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.883",
  "21 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6",
  "841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14",
  ".4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6",
  ".24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96",
  "338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 ",
  "9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76",
  "184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z",
].join('')
const DEEPSEEK_LOGO_WIDTH = 23.16
const DEEPSEEK_LOGO_HEIGHT = 17.04

/** The official DeepSeek fish mark, taken from DSH's own FishLogo artwork. */
export function DeepSeekIcon({ size = 17 }) {
  return h('svg', {
    width: size,
    height: (size * DEEPSEEK_LOGO_HEIGHT) / DEEPSEEK_LOGO_WIDTH,
    viewBox: `0 0 ${DEEPSEEK_LOGO_WIDTH} ${DEEPSEEK_LOGO_HEIGHT}`,
    fill: 'none',
    'aria-hidden': true,
    focusable: 'false',
    className: 'dswt-deepseekMark',
  }, h('path', { d: DEEPSEEK_LOGO_PATH, fill: 'currentColor' }))
}

/** Official DSH pin glyph, taken from the product icon artwork (viewBox 0 0 16 16). */
export function PinIcon({ size = 10 }) {
  return h('svg', {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1,
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
    className: 'dswt-pinMark',
  },
  h('path', { d: 'M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z', fill: 'currentColor' }),
  h('path', { d: 'M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z', fill: 'currentColor' }))
}

export function HomeIcon({ size = 16 }) {
  return h('svg', iconProps(size), h('path', { d: 'M3.5 9.5 10 4l6.5 5.5' }), h('path', { d: 'M5.5 8.5V16h9V8.5' }))
}

export function PlusIcon({ size = 16 }) {
  return h('svg', iconProps(size), h('path', { d: 'M10 4v12' }), h('path', { d: 'M4 10h12' }))
}

export function SearchIcon({ size = 16 }) {
  return h('svg', iconProps(size), h('circle', { cx: 9, cy: 9, r: 5 }), h('path', { d: 'M13 13l3.5 3.5' }))
}

export function CloseIcon({ size = 12 }) {
  return h('svg', iconProps(size), h('path', { d: 'M5 5l10 10' }), h('path', { d: 'M15 5 5 15' }))
}

export function ArchiveIcon({ size = 16 }) {
  return h('svg', iconProps(size),
    h('rect', { x: 3, y: 5, width: 14, height: 11, rx: 2 }),
    h('path', { d: 'M3 8.5h14' }),
    h('path', { d: 'M8 11.5h4' }))
}

/** Stock-style archive/ unarchive / pin / ellipsis action glyphs (viewBox 0 0 16 16). */
function actionIconProps(size) {
  return {
    width: size, height: size, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
  }
}

export function RowArchiveIcon({ size = 14 }) {
  return h('svg', actionIconProps(size),
    h('path', { d: 'M13.5 2.5H2.5C1.94772 2.5 1.5 2.94772 1.5 3.5V4.5C1.5 5.05228 1.94772 5.5 2.5 5.5H13.5C14.0523 5.5 14.5 5.05228 14.5 4.5V3.5C14.5 2.94772 14.0523 2.5 13.5 2.5Z' }),
    h('path', { d: 'M2.5 5.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V5.5' }),
    h('path', { d: 'M6.5 9.5H9.5' }))
}

export function RowUnarchiveIcon({ size = 14 }) {
  return h('svg', actionIconProps(size),
    h('path', { d: 'M3.5 2.5h9c.55 0 1 .45 1 1v1.3c0 .55-.45 1-1 1h-9c-.55 0-1-.45-1-1V3.5c0-.55.45-1 1-1Z' }),
    h('path', { d: 'M2.5 5.8v7c0 .55.45 1 1 1h9c.55 0 1-.45 1-1v-7' }),
    h('path', { d: 'M8 11.8V7.8M6.1 9.5 8 7.6l1.9 1.9' }))
}

export function RowPinIcon({ size = 14, filled = false }) {
  return h('svg', { ...actionIconProps(size), fill: filled ? 'currentColor' : 'none' },
    h('path', { d: 'M9.97 1.71 13.16 3.94 10.9 8.12 11.52 11.61 10.72 12.74 2.53 7.01 3.32 5.87 6.81 5.26 9.97 1.71Z', fill: filled ? 'currentColor' : 'none' }),
    h('path', { d: 'M6.05 9.48C6.27 9.16 6.71 9.08 7.02 9.3C7.33 9.52 7.41 9.96 7.19 10.27L3.99 14.47L3.21 13.93L6.05 9.48Z', fill: 'currentColor' }))
}
