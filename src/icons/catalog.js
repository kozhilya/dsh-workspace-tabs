export const ICON_SHAPES = {
  folder: [['path', { d: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h3.1l1.5 2h6.4A1.5 1.5 0 0 1 17 8.5v6A1.5 1.5 0 0 1 15.5 16h-11A1.5 1.5 0 0 1 3 14.5z' }]],
  house: [
    ['path', { d: 'M3.5 9.5 10 4l6.5 5.5' }],
    ['path', { d: 'M5.5 8.5V16h9V8.5' }],
  ],
  code: [
    ['path', { d: 'M7.5 6 3.5 10l4 4' }],
    ['path', { d: 'M12.5 6l4 4-4 4' }],
    ['path', { d: 'M11 4.5l-2 11' }],
  ],
  terminal: [
    ['rect', { x: 3, y: 4, width: 14, height: 12, rx: 2 }],
    ['path', { d: 'M6.5 8l2.5 2-2.5 2' }],
    ['path', { d: 'M10.5 12.5h3' }],
  ],
  book: [
    ['path', { d: 'M10 5.5C8.5 4.6 6.3 4.4 4 5v10c2.3-.6 4.5-.4 6 .5 1.5-.9 3.7-1.1 6-.5V5c-2.3-.6-4.5-.4-6 .5z' }],
    ['path', { d: 'M10 5.5v10' }],
  ],
  briefcase: [
    ['rect', { x: 3, y: 6.5, width: 14, height: 9.5, rx: 1.5 }],
    ['path', { d: 'M7.5 6.5V5.5A1.5 1.5 0 0 1 9 4h2a1.5 1.5 0 0 1 1.5 1.5v1' }],
    ['path', { d: 'M3 10.5h14' }],
  ],
  rocket: [
    ['path', { d: 'M10 3c2.6 1.1 4 3.5 4 6.5 0 1.2-.4 2.3-1 3.2l-3 3.3-3-3.3c-.6-.9-1-2-1-3.2C6 6.5 7.4 4.1 10 3z' }],
    ['circle', { cx: 10, cy: 8, r: 1.2 }],
    ['path', { d: 'M7.5 13.5l-1.5 2.7M12.5 13.5l1.5 2.7' }],
  ],
  flask: [
    ['path', { d: 'M8 3.5h4' }],
    ['path', { d: 'M9 3.5v5.2L5.5 15a1.5 1.5 0 0 0 1.3 2h6.4a1.5 1.5 0 0 0 1.3-2L11 8.7V3.5' }],
    ['path', { d: 'M7.2 13h5.6' }],
  ],
  wrench: [
    ['path', { d: 'M14.5 4.5a3.5 3.5 0 0 0-4.3 4.3L5 14l1 1 5.2-5.2a3.5 3.5 0 0 0 4.3-4.3l-2 2-1.5-1.5 2-2z' }],
  ],
  bug: [
    ['rect', { x: 7, y: 7.5, width: 6, height: 9, rx: 3 }],
    ['path', { d: 'M7.5 10.5H4.5M7.5 13.5H4.5M12.5 10.5h3M12.5 13.5h3' }],
    ['path', { d: 'M8 7l-.8-1.5M12 7l.8-1.5' }],
  ],
  database: [
    ['ellipse', { cx: 10, cy: 5.5, rx: 5.5, ry: 2 }],
    ['path', { d: 'M4.5 5.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9' }],
    ['path', { d: 'M4.5 10c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2' }],
  ],
  cloud: [
    ['path', { d: 'M6.8 15.5h6.4a3.4 3.4 0 0 0 .6-6.75A4.4 4.4 0 0 0 5.6 7.7a3.9 3.9 0 0 0 1.2 7.8z' }],
  ],
  server: [
    ['rect', { x: 3.5, y: 4.5, width: 13, height: 4.5, rx: 1.2 }],
    ['rect', { x: 3.5, y: 11, width: 13, height: 4.5, rx: 1.2 }],
    ['path', { d: 'M6.3 6.75h.01M6.3 13.25h.01' }],
  ],
  globe: [
    ['circle', { cx: 10, cy: 10, r: 6.5 }],
    ['ellipse', { cx: 10, cy: 10, rx: 3, ry: 6.5 }],
    ['path', { d: 'M3.5 10h13' }],
  ],
  chat: [
    ['path', { d: 'M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H5.5A1.5 1.5 0 0 1 4 11.5z' }],
  ],
  mail: [
    ['rect', { x: 3, y: 5, width: 14, height: 10, rx: 1.5 }],
    ['path', { d: 'M3.8 6l6.2 4.8L16.2 6' }],
  ],
  calendar: [
    ['rect', { x: 3.5, y: 5, width: 13, height: 11, rx: 1.5 }],
    ['path', { d: 'M3.5 8.5h13M7 3.5v3M13 3.5v3' }],
  ],
  clock: [
    ['circle', { cx: 10, cy: 10, r: 6.5 }],
    ['path', { d: 'M10 6.5V10l2.5 1.5' }],
  ],
  star: [
    ['path', { d: 'M10 3.5l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z' }],
  ],
  heart: [
    ['path', { d: 'M10 16s-6-3.6-6-7.6A3.4 3.4 0 0 1 10 6.2a3.4 3.4 0 0 1 6 2.2c0 4-6 7.6-6 7.6z' }],
  ],
  bookmark: [
    ['path', { d: 'M6 3.5h8v13l-4-2.5-4 2.5z' }],
  ],
  tag: [
    ['path', { d: 'M3.5 9V4.5H8l8 8-3.5 3.5z' }],
    ['circle', { cx: 6.5, cy: 7.5, r: 0.9, fill: 'currentColor', stroke: 'none' }],
  ],
  lightbulb: [
    ['path', { d: 'M7.5 14.5h5M8 17h4' }],
    ['path', { d: 'M8.5 14.5c0-1.5-.8-2.3-1.6-3.3a4.6 4.6 0 1 1 6.2 0c-.8 1-1.6 1.8-1.6 3.3' }],
  ],
  target: [
    ['circle', { cx: 10, cy: 10, r: 6.5 }],
    ['circle', { cx: 10, cy: 10, r: 3.5 }],
    ['circle', { cx: 10, cy: 10, r: 1.1, fill: 'currentColor', stroke: 'none' }],
  ],
  palette: [
    ['path', { d: 'M10 3.5a6.5 6.5 0 1 0 0 13c1 0 1.5-.8 1.5-1.5 0-1.5 1-1.5 2-1.5h1a2 2 0 0 0 2-2c0-4.4-3-8-6.5-8z' }],
    ['circle', { cx: 6.8, cy: 8.5, r: 0.8, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 9.8, cy: 6.6, r: 0.8, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 13, cy: 8, r: 0.8, fill: 'currentColor', stroke: 'none' }],
  ],
  camera: [
    ['rect', { x: 3, y: 6.5, width: 14, height: 10, rx: 2 }],
    ['path', { d: 'M7 6.5 8 4.5h4l1 2' }],
    ['circle', { cx: 10, cy: 11.5, r: 3 }],
  ],
  music: [
    ['path', { d: 'M8 15V5.5l8-1.5v9' }],
    ['circle', { cx: 5.8, cy: 15, r: 2.2 }],
    ['circle', { cx: 13.8, cy: 13, r: 2.2 }],
  ],
  gamepad: [
    ['rect', { x: 2.5, y: 6.5, width: 15, height: 8.5, rx: 3 }],
    ['path', { d: 'M6.5 9.5v3M5 11h3' }],
    ['circle', { cx: 13.3, cy: 10.2, r: 0.7, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 15.1, cy: 12, r: 0.7, fill: 'currentColor', stroke: 'none' }],
  ],
  plane: [
    ['path', { d: 'M10 3.5c.8 0 1.3.7 1.3 1.5v3.7l5.2 2.8v1.5l-5.2-1.3v2.8l1.7 1.2v1.2L10 16.4l-3 1.5v-1.2l1.7-1.2v-2.8l-5.2 1.3v-1.5l5.2-2.8V5c0-.8.5-1.5 1.3-1.5z' }],
  ],
  graduation: [
    ['path', { d: 'M2.5 8 10 4.5 17.5 8 10 11.5z' }],
    ['path', { d: 'M6 10v3.5c0 1.4 1.8 2.5 4 2.5s4-1.1 4-2.5V10' }],
    ['path', { d: 'M17.5 8v4.5' }],
  ],
  shield: [
    ['path', { d: 'M10 3.5 4.5 5.5v4.7c0 3 2.2 5.3 5.5 6.3 3.3-1 5.5-3.3 5.5-6.3V5.5z' }],
  ],
  zap: [
    ['path', { d: 'M11 3 5.5 11H10l-1 6 5.5-8H10z' }],
  ],
  layers: [
    ['path', { d: 'M10 3.5 3.5 7 10 10.5 16.5 7z' }],
    ['path', { d: 'M3.5 10.5 10 14l6.5-3.5' }],
    ['path', { d: 'M3.5 13.5 10 17l6.5-3.5' }],
  ],
  git: [
    ['circle', { cx: 6, cy: 5.5, r: 1.8 }],
    ['circle', { cx: 6, cy: 14.5, r: 1.8 }],
    ['circle', { cx: 14, cy: 8, r: 1.8 }],
    ['path', { d: 'M6 7.3v5.4M14 9.8c0 2.4-2.2 3.2-6 3.2' }],
  ],
  file: [
    ['path', { d: 'M5.5 3.5h5l4 4v9h-9z' }],
    ['path', { d: 'M10.5 3.5v4h4M7.5 11h5M7.5 13.5h3.5' }],
  ],
  box: [
    ['path', { d: 'M3.5 6.5 10 3l6.5 3.5v7L10 17l-6.5-3.5z' }],
    ['path', { d: 'M3.5 6.5 10 10l6.5-3.5M10 10v7' }],
  ],
  sliders: [
    ['path', { d: 'M4 7h6M14 7h2M4 13h2M10 13h6' }],
    ['circle', { cx: 12, cy: 7, r: 1.5 }],
    ['circle', { cx: 8, cy: 13, r: 1.5 }],
  ],
}

export const TAB_ICON_IDS = Object.keys(ICON_SHAPES).filter(id => id !== 'folder' && id !== 'sliders')
export const TAB_ICON_SET = new Set(TAB_ICON_IDS)
export const ICON_LABELS = {
  house: t => t('icon.house'),
  code: t => t('icon.code'),
  terminal: t => t('icon.terminal'),
  book: t => t('icon.book'),
  briefcase: t => t('icon.briefcase'),
  rocket: t => t('icon.rocket'),
  flask: t => t('icon.flask'),
  wrench: t => t('icon.wrench'),
  bug: t => t('icon.bug'),
  database: t => t('icon.database'),
  cloud: t => t('icon.cloud'),
  server: t => t('icon.server'),
  globe: t => t('icon.globe'),
  chat: t => t('icon.chat'),
  mail: t => t('icon.mail'),
  calendar: t => t('icon.calendar'),
  clock: t => t('icon.clock'),
  star: t => t('icon.star'),
  heart: t => t('icon.heart'),
  bookmark: t => t('icon.bookmark'),
  tag: t => t('icon.tag'),
  lightbulb: t => t('icon.lightbulb'),
  target: t => t('icon.target'),
  palette: t => t('icon.palette'),
  camera: t => t('icon.camera'),
  music: t => t('icon.music'),
  gamepad: t => t('icon.gamepad'),
  plane: t => t('icon.plane'),
  graduation: t => t('icon.graduation'),
  shield: t => t('icon.shield'),
  zap: t => t('icon.zap'),
  layers: t => t('icon.layers'),
  git: t => t('icon.git'),
  file: t => t('icon.file'),
  box: t => t('icon.box'),
}

export function iconLabel(id, t) {
  const label = ICON_LABELS[id]
  return label === undefined ? t('icon.default') : label(t)
}
