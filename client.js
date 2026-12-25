/*
 * Generated file — do not edit directly.
 * Source lives in src/. Rebuild with `npm run build`.
 */
window.__ModuleLoader__.load({
  id: 'dsh-workspace-tabs',
  factory(require) {
var DshWorkspaceTabs = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/main.js
  var main_exports = {};
  __export(main_exports, {
    default: () => main_default
  });

  // src/styles.css
  var styles_default = `.dswt-tabs-header { min-width: 0; -webkit-app-region: no-drag; }
/* Conversation header integration: the workspace tabs take their own full-width row above the title. */
header:has([data-slot="conversation.header.leading"] .dswt-tabs-header) { grid-template-columns: minmax(0, 1fr); padding-top: 0; }
header:has([data-slot="conversation.header.leading"] .dswt-tabs-header) [data-conversation-header-leading] { display: contents; }
header:has([data-slot="conversation.header.leading"] .dswt-tabs-header) .dswt-tabs-header { grid-column: 1 / -1; grid-row: 1; width: 100%; padding: 8px 0 6px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
header:has([data-slot="conversation.header.leading"] .dswt-tabs-header) > :not([data-conversation-header-leading]) { grid-column: 1 / -1; }
header:has([data-slot="conversation.header.leading"] .dswt-tabs-header) [data-slot="conversation.session.header"] > * { grid-column: 1 / -1; }
.dswt-statusDot { position: relative; display: inline-block; flex: none; width: 10px; height: 10px; }
.dswt-statusDot::after { content: ''; position: absolute; inset: 20%; border-radius: 50%; corner-shape: round; background: currentColor; }
.dswt-statusDot[data-state="done"] { color: var(--dsw-alias-state-success-primary); }
.dswt-statusDot[data-state="warning"] { color: var(--dsw-alias-state-warn-primary); }
.dswt-statusDot[data-state="error"] { color: var(--dsw-alias-state-error-primary); }
    .dswt-statusSpinner { display: inline-block; flex: none; box-sizing: border-box; width: 12px; height: 12px; border: 1.5px solid var(--dsw-alias-label-tertiary); border-top-color: transparent; border-radius: 50%; corner-shape: round; animation: dswt-spin 1.5s linear infinite; will-change: transform; }
    @keyframes dswt-spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .dswt-statusSpinner { animation: none; will-change: auto; } }
    .dswt-tabBar { display: flex; flex: 1 1 auto; align-items: flex-end; gap: 2px; width: 100%; min-width: 0; }
    .dswt-tabs { display: flex; flex: 1 1 0; align-items: flex-end; gap: 2px; min-width: 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
    .dswt-tabs::-webkit-scrollbar { display: none; }
    .dswt-tabWrap { position: relative; display: inline-flex; align-items: center; min-width: 0; flex: 0 0 auto; border-radius: 8px; user-select: none; }
    .dswt-tabWrap:hover { background: var(--dsw-alias-interactive-bg-hover); }
    .dswt-tabWrapActive { background: var(--dsw-alias-interactive-bg-hover); box-shadow: inset 0 -2px 0 var(--dsw-alias-state-business-primary); }
    .dswt-tabWrapDragging { opacity: 0.45; }
    .dswt-tabWrapDropBefore::before, .dswt-tabWrapDropAfter::after { content: ''; position: absolute; top: 4px; bottom: 4px; width: 2px; border-radius: 1px; background: var(--dsw-alias-state-business-primary); pointer-events: none; }
    .dswt-tabWrapDropBefore::before { left: -2px; }
    .dswt-tabWrapDropAfter::after { right: -2px; }
    .dswt-tab { display: inline-flex; align-items: center; gap: 6px; height: 30px; min-width: 0; max-width: 190px; padding: 0 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
    .dswt-tab:hover { color: var(--dsw-alias-label-primary); }
    .dswt-tabActive { background: transparent; color: var(--dsw-alias-label-primary); }
    .dswt-tabCompact { max-width: none; padding: 0 7px; }
    .dswt-tabIconWrap { position: relative; display: inline-flex; flex: none; align-items: center; justify-content: center; width: 16px; height: 16px; }
    .dswt-tabCustomIcon { display: block; flex: none; width: 16px; height: 16px; object-fit: contain; border-radius: 3px; pointer-events: none; }
    .dswt-previewCustomIcon { display: block; width: 20px; height: 20px; object-fit: contain; border-radius: 4px; }
    .dswt-tabStatusBadge { position: absolute; right: -5px; bottom: -5px; display: inline-flex; align-items: center; justify-content: center; padding: 1px; border-radius: 50%; corner-shape: round; background: var(--dsw-alias-bg-base); pointer-events: none; }
    .dswt-tabStatusBadge .dswt-statusDot { width: 7px; height: 7px; }
    .dswt-tabStatusBadge .dswt-statusSpinner { width: 9px; height: 9px; border-width: 1.2px; }
    .dswt-tabPinBadge { position: absolute; right: -5px; top: -5px; display: inline-flex; align-items: center; justify-content: center; width: 12px; height: 12px; padding: 1px; box-sizing: border-box; border-radius: 50%; corner-shape: round; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-caption); pointer-events: none; }
    .dswt-tabTools { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; margin-bottom: 1px; padding: 0; border: 0; border-radius: 7px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
    .dswt-tabTools:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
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
.dswt-row { position: relative; display: flex; align-items: center; gap: var(--dsh-sidebar-label-gap, 6px); box-sizing: border-box; height: 32px; min-height: 32px; padding: 0 8px; padding-inline-start: calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px)); border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent; border-radius: var(--dsw-radius-md, 8px); background-clip: padding-box; color: var(--dsw-alias-label-primary); font-size: 14px; line-height: 20px; cursor: pointer; -webkit-user-select: none; user-select: none; }
.dswt-rowMenuOpen { background-color: var(--dsw-alias-interactive-bg-hover); }
.dswt-rowSelected { background-color: var(--dsw-alias-interactive-bg-hover); box-shadow: inset 2px 0 0 var(--dsw-alias-state-business-primary); }
.dswt-rowArchived .dswt-rowTitle { color: var(--dsw-alias-label-caption); }
.dswt-rowSlot { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 20px; color: var(--dsw-alias-label-tertiary); }
.dswt-rowTitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dswt-rowResting { flex: none; display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-tertiary); }
.dswt-rowTime { flex: none; font-size: 10px; line-height: 16px; color: var(--dsw-alias-label-tertiary); margin-inline-end: -1px; }
.dswt-pinIndicator { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 16px; height: 20px; color: var(--dsw-alias-label-caption); }
.dswt-rowResting .dswt-pinIndicator { margin-left: 0; }
.dswt-rowActions { flex: none; display: none; align-items: center; gap: 12px; margin-left: 1px; }
.dswt-rowQuickActions { display: contents; }
.dswt-rowIconButton { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; margin: -4px; border: 0; border-radius: var(--dsw-radius-xs, 4px); padding: 0; background: transparent; cursor: pointer; color: var(--dsw-alias-label-tertiary); }
.dswt-rowIconButton > svg { width: 14px; height: 14px; }
.dswt-rowIconButton:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }
@media (hover: hover) {
  .dswt-row:hover { background-color: var(--dsw-alias-interactive-bg-hover); }
  .dswt-rowIconButton:hover { color: var(--dsw-alias-label-primary); }
  .dswt-row:hover .dswt-rowActions,
  .dswt-rowMenuOpen .dswt-rowActions,
  html[data-input-modality='keyboard'] .dswt-row:focus-within .dswt-rowActions { display: inline-flex; }
  .dswt-row:hover .dswt-rowResting,
  .dswt-rowMenuOpen .dswt-rowResting,
  html[data-input-modality='keyboard'] .dswt-row:focus-within .dswt-rowResting { display: none; }
  .dswt-row:hover .dswt-rowTitle,
  .dswt-rowMenuOpen .dswt-rowTitle { text-overflow: clip; }
}
@media (hover: none) {
  .dswt-rowActions { display: inline-flex; }
  .dswt-rowTime { display: none; }
  .dswt-rowQuickActions > .dswt-rowIconButton { display: none; }
  .dswt-rowQuickActions > .dswt-pinAction { display: inline-flex; order: -1; }
}
.dswt-wsRow { display: flex; flex-direction: column; gap: 2px; box-sizing: border-box; width: 100%; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dswt-wsRow:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-wsTitleRow { display: flex; align-items: center; gap: 6px; min-width: 0; }
.dswt-wsTitle { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 18px; }
.dswt-wsPath { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-badge { flex: none; padding: 1px 5px; border-radius: 999px; corner-shape: round; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 14px; }
.dswt-badgeOpen { color: var(--dsw-alias-brand-primary); }
.dswt-notice { display: flex; flex: none; margin: 0 10px 6px; padding: 6px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
.dswt-noticeError { color: var(--dsw-alias-state-error-primary); }
.dswt-empty { padding: 18px 12px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; text-align: center; }
.dswt-home { flex: 1; min-height: 0; display: flex; flex-direction: column; background: var(--dsw-alias-bg-base); }
.dswt-homeTabs { display: flex; flex: none; align-items: center; box-sizing: border-box; padding: 8px 20px 0; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.dswt-homeContent { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px 24px; }
.dswt-homeStart { display: flex; flex-direction: column; height: clamp(280px, 42vh, 380px); margin-top: 18px; padding-top: 8px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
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
.dswt-segment { display: inline-flex; flex: none; gap: 2px; padding: 2px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); }
.dswt-segmentButton { height: 28px; padding: 0 10px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 18px; cursor: pointer; }
.dswt-segmentButtonActive { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2); }
.dswt-segmentButton:disabled { opacity: 0.6; cursor: default; }
.dswt-switch { position: relative; flex: none; width: 38px; height: 22px; padding: 0; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; corner-shape: round; background: var(--dsw-alias-interactive-bg-hover); cursor: pointer; }
.dswt-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.dswt-switch:disabled { opacity: 0.6; cursor: default; }
.dswt-switchKnob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; corner-shape: round; background: var(--dsw-alias-bg-base); transition: transform 120ms ease; }
.dswt-switch[aria-checked="true"] .dswt-switchKnob { transform: translateX(16px); }
    :where(.dswt-tabBar, .dswt-sidebar, .dswt-home, .dswt-settingsRow, .dswt-dialogRoot) :focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
    @media (prefers-reduced-motion: reduce) { .dswt-switchKnob { transition: none; } }
    .dswt-dialogRoot { pointer-events: auto; position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px; }
    .dswt-dialogMask { position: absolute; inset: var(--dsh-frame-chrome-top, 0px) 0 0; background: var(--dsw-alias-bg-mask-1); backdrop-filter: var(--dsw-mask-blur, blur(4px)); }
    .dswt-dialog { position: relative; z-index: 1; display: flex; flex-direction: column; box-sizing: border-box; width: min(460px, 100%); max-height: 100%; overflow: hidden; border-radius: var(--dsw-radius-panel, 16px); background: var(--dsw-alias-bg-layer-2); box-shadow: var(--dsw-elevation-prominent); color: var(--dsw-alias-label-primary); }
    .dswt-dialog:focus { outline: none; }
    .dswt-dialogHeader { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 8px; padding: 22px 24px 12px; }
    .dswt-dialogTitle { margin: 0; color: var(--dsw-alias-label-primary); font-size: 16px; line-height: 24px; font-weight: 500; }
    .dswt-dialogClose { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
    .dswt-dialogClose:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
    .dswt-dialogBody { display: flex; flex: 1 1 auto; flex-direction: column; gap: 18px; min-width: 0; min-height: 0; overflow-y: auto; padding: 8px 24px 20px; }
    .dswt-dialogSubject { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 10px 12px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
    .dswt-dialogSubjectIcon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 20px; height: 20px; color: var(--dsw-alias-label-primary); }
    .dswt-dialogSubjectText { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dswt-dialogSubjectTitle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 18px; font-weight: 600; }
    .dswt-dialogSubjectPath { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; }
    .dswt-dialogSection { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
    .dswt-dialogLabel { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
    .dswt-iconGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(34px, 1fr)); gap: 4px; max-height: 182px; overflow-y: auto; padding: 2px; }
    .dswt-iconChoice { display: inline-flex; align-items: center; justify-content: center; height: 34px; padding: 0; border: 0.5px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
    .dswt-iconChoice:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
    .dswt-iconChoiceActive { background: var(--dsw-alias-interactive-bg-active); border-color: var(--dsw-alias-state-business-primary); color: var(--dsw-alias-label-primary); }
    .dswt-previewCustomIconLarge { width: 24px; height: 24px; }
    .dswt-customIconPreview { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
    .dswt-customIconPreviewGlyph { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 24px; height: 24px; }
    .dswt-customIconPreviewText { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
    .dswt-customIconForm { display: flex; gap: 8px; min-width: 0; }
    .dswt-customIconInput { flex: 1; min-width: 0; height: 34px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; outline: none; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 18px; }
    .dswt-customIconInput::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.75; }
    .dswt-customIconInput[aria-invalid="true"] { border-color: var(--dsw-alias-state-error-primary); }
    .dswt-customIconForm .dswt-primaryButton { height: 34px; }
    .dswt-customIconCurrent { display: flex; flex-wrap: wrap; gap: 4px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; word-break: break-all; }
    .dswt-customIconCurrentLabel { flex: none; color: var(--dsw-alias-label-secondary); }
    .dswt-dialogRows { display: flex; flex-direction: column; gap: 14px; }
    .dswt-dialogRow { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .dswt-dialogRowText { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dswt-dialogRowTitle { color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; }
    .dswt-dialogRowDescription { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
    .dswt-dialogFooter { display: flex; flex: none; justify-content: flex-end; gap: 8px; padding: 0 24px 24px; }
.dswt-archiveDesc { color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; }
.dswt-archiveActivityLabel { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
.dswt-archiveActivity { margin: 0; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 4px; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; }
.dswt-dangerButton { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.dswt-dangerButton:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dswt-settingsError { color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
`;

  // src/locales/en.js
  var en = {
    home: "Home",
    newSession: "New session",
    workspaces: "Workspaces",
    homeSubtitle: "Pick a workspace to open it as a tab.",
    sessions: "Sessions",
    searchWorkspaces: "Search workspaces",
    searchSessions: "Search sessions",
    search: "Search",
    addWorkspace: "Add workspace",
    addWorkspaceFailed: "Could not add the workspace.",
    loading: "Loading…",
    noWorkspaces: "No workspaces yet.",
    noWorkspacesMatch: "No workspaces match your search.",
    noSessions: "No sessions in this workspace.",
    noSessionsMatch: "No sessions match your search.",
    showArchived: "Show archived",
    hideArchived: "Hide archived",
    restoreFailed: "Could not restore the session.",
    archivedNotice: "Archived sessions cannot be opened. Restore the session first.",
    archivedHidden: "Archived sessions are hidden ({n}).",
    untitled: "Untitled session",
    defaultWorkspace: "Workspace",
    sessionsCount: "Sessions: {n}",
    open: "Open",
    tabsLabel: "Workspace tabs",
    closeTab: "Close {name}",
    timeNow: "now",
    timeMinutes: "{n}m",
    timeHours: "{n}h",
    timeDays: "{n}d",
    "status.running": "Working…",
    "status.waitingAnswer": "Waiting for answer",
    "status.waitingApproval": "Waiting for approval",
    "status.planReview": "Plan awaiting review",
    "status.unread": "Answer ready",
    "status.failed": "Run failed",
    "settings.startup.title": "Startup tab",
    "settings.startup.description": "Open the last active tab or Home when DSH starts.",
    "settings.startup.last": "Last active tab",
    "settings.startup.home": "Home",
    "settings.compact.title": "Compact New session button",
    "settings.compact.description": "Hide the top New session button and show a smaller one under the plugin shortcuts in the sidebar.",
    "settings.saveFailed": "Could not save the setting.",
    close: "Close",
    "tabSettings.open": "Tab settings",
    "tabSettings.title": "Tab settings",
    "tabSettings.icon": "Icon",
    "tabSettings.pin": "Pin tab",
    "tabSettings.unpin": "Unpin tab",
    "tabSettings.pinDescription": "Pinned tabs stay on the left, have no close button, and can show either just an icon or a title.",
    "tabSettings.showTitle": "Show title",
    "tabSettings.showTitleDescription": "Show the workspace name next to the icon on a pinned tab.",
    "tabSettings.customIcon": "Custom icon",
    "tabSettings.customIconPlaceholder": "Image path, or https://… URL",
    "tabSettings.customIconHint": "Absolute path on this computer (for example C:\\icons\\app.ico or /home/me/icon.png) or an http(s) image URL.",
    "tabSettings.applyCustomIcon": "Apply",
    "tabSettings.customIconInvalid": "Enter an absolute file path or an http(s) URL.",
    "tabSettings.customIconCurrent": "Current source:",
    "tabSettings.customIconLoading": "Loading image…",
    "tabSettings.customIconLoadFailed": "The image could not be loaded. The built-in icon is shown instead.",
    "tabSettings.done": "Done",
    "tabMenu.close": "Close tab",
    "tabMenu.showTitle": "Show title",
    "tabMenu.hideTitle": "Hide title",
    "tabPinnedTitle": "Pinned: {name}",
    "tabPinBadge": "Pinned",
    "icon.default": "Default",
    "icon.house": "House",
    "icon.code": "Code",
    "icon.terminal": "Terminal",
    "icon.book": "Book",
    "icon.briefcase": "Work",
    "icon.rocket": "Rocket",
    "icon.flask": "Experiment",
    "icon.wrench": "Tools",
    "icon.bug": "Bug",
    "icon.database": "Database",
    "icon.cloud": "Cloud",
    "icon.server": "Server",
    "icon.globe": "Web",
    "icon.chat": "Chat",
    "icon.mail": "Mail",
    "icon.calendar": "Calendar",
    "icon.clock": "Time",
    "icon.star": "Star",
    "icon.heart": "Favorite",
    "icon.bookmark": "Bookmark",
    "icon.tag": "Tag",
    "icon.lightbulb": "Idea",
    "icon.target": "Goal",
    "icon.palette": "Design",
    "icon.camera": "Camera",
    "icon.music": "Music",
    "icon.gamepad": "Games",
    "icon.plane": "Travel",
    "icon.graduation": "Study",
    "icon.shield": "Security",
    "icon.zap": "Fast",
    "icon.layers": "Layers",
    "icon.git": "Branch",
    "icon.file": "Document",
    "icon.box": "Box",
    "sessionActions": "Session actions for {name}",
    "actionsArchive": "Archive",
    "actionsUnarchive": "Unarchive",
    "actionsPin": "Pin",
    "actionsUnpin": "Unpin",
    "menuArchiveSession": "Archive session",
    "menuUnarchiveSession": "Unarchive session",
    "menuPinSession": "Pin session",
    "menuUnpinSession": "Unpin session",
    "rowPinned": "Pinned",
    "archiveConfirmTitle": "Stop and archive this session?",
    "archiveConfirmDesc": "“{title}” still has work in progress. Archiving stops it first; you can restore the session later from the archived filter in the sidebar, and the stopped work will not resume on its own.",
    "archiveConfirmActivity": "Work that will be stopped",
    "archiveTurn": "The turn in progress",
    "archiveSubagentsOne": "{n} running subagent: {names}",
    "archiveSubagentsOther": "{n} running subagents: {names}",
    "archiveJobsOne": "{n} background job: {names}",
    "archiveJobsOther": "{n} background jobs: {names}",
    "archiveSchedulesOne": "{n} scheduled reminder: {names}",
    "archiveSchedulesOther": "{n} scheduled reminders: {names}",
    "archiveOtherOne": "{n} other item of work ({kind})",
    "archiveOtherOther": "{n} other items of work ({kind})",
    "archiveListSeparator": ", ",
    "archiveConfirmAction": "Stop and archive",
    "archiveConfirmPending": "Stopping and archiving…",
    cancel: "Cancel",
    archiveDone: "Session archived. You can restore it from the archived filter.",
    archiveFailed: "Could not archive the session.",
    pinFailed: "Could not pin the session.",
    unpinFailed: "Could not unpin the session.",
    restoreDone: "Session restored."
  };

  // src/locales/ru.js
  var ru = {
    home: "Домашняя",
    newSession: "Новая сессия",
    workspaces: "Рабочие пространства",
    homeSubtitle: "Выберите рабочее пространство, чтобы открыть его во вкладке.",
    sessions: "Сеансы",
    searchWorkspaces: "Поиск рабочих пространств",
    searchSessions: "Поиск сеансов",
    search: "Поиск",
    addWorkspace: "Добавить рабочее пространство",
    addWorkspaceFailed: "Не удалось добавить рабочее пространство.",
    loading: "Загрузка…",
    noWorkspaces: "Рабочих пространств пока нет.",
    noWorkspacesMatch: "Ни одно рабочее пространство не подходит под запрос.",
    noSessions: "В этом рабочем пространстве нет сеансов.",
    noSessionsMatch: "Под запрос не попали сеансы.",
    showArchived: "Показать архивные",
    hideArchived: "Скрыть архивные",
    restoreFailed: "Не удалось восстановить сеанс.",
    archivedNotice: "Архивный сеанс нельзя открыть. Сначала восстановите его.",
    archivedHidden: "Архивные сеансы скрыты ({n}).",
    untitled: "Сеанс без названия",
    defaultWorkspace: "Рабочее пространство",
    sessionsCount: "Сеансов: {n}",
    open: "Открыто",
    tabsLabel: "Вкладки рабочих пространств",
    closeTab: "Закрыть {name}",
    timeNow: "сейчас",
    timeMinutes: "{n} мин",
    timeHours: "{n} ч",
    timeDays: "{n} д",
    "status.running": "Идёт работа",
    "status.waitingAnswer": "Ожидание ответа",
    "status.waitingApproval": "Ожидание одобрения",
    "status.planReview": "План ожидает рассмотрения",
    "status.unread": "Есть ответ",
    "status.failed": "Ошибка выполнения",
    "settings.startup.title": "Вкладка при запуске",
    "settings.startup.description": "Открывать последнюю активную вкладку или «Домашнюю» при запуске DSH.",
    "settings.startup.last": "Последняя вкладка",
    "settings.startup.home": "Домашняя",
    "settings.compact.title": "Компактная кнопка «Новая сессия»",
    "settings.compact.description": "Скрыть верхнюю кнопку «Новая сессия» и показать меньшую под списком плагинов в левой панели.",
    "settings.saveFailed": "Не удалось сохранить настройку.",
    close: "Закрыть",
    "tabSettings.open": "Настройки вкладки",
    "tabSettings.title": "Настройки вкладки",
    "tabSettings.icon": "Иконка",
    "tabSettings.pin": "Закрепить вкладку",
    "tabSettings.unpin": "Открепить вкладку",
    "tabSettings.pinDescription": "Закреплённые вкладки остаются слева, не имеют крестика и могут показываться только значком или с названием.",
    "tabSettings.showTitle": "Показывать название",
    "tabSettings.showTitleDescription": "Показывать название рабочего пространства рядом с иконкой у закреплённой вкладки.",
    "tabSettings.customIcon": "Своя иконка",
    "tabSettings.customIconPlaceholder": "Путь к изображению или URL https://…",
    "tabSettings.customIconHint": "Абсолютный путь на этом компьютере (например, C:\\icons\\app.ico или /home/me/icon.png) или http(s)-URL изображения.",
    "tabSettings.applyCustomIcon": "Применить",
    "tabSettings.customIconInvalid": "Укажите абсолютный путь к файлу или http(s)-URL.",
    "tabSettings.customIconCurrent": "Текущий источник:",
    "tabSettings.customIconLoading": "Загрузка изображения…",
    "tabSettings.customIconLoadFailed": "Не удалось загрузить изображение. Показывается встроенная иконка.",
    "tabSettings.done": "Готово",
    "tabMenu.close": "Закрыть вкладку",
    "tabMenu.showTitle": "Показать название",
    "tabMenu.hideTitle": "Скрыть название",
    "tabPinnedTitle": "Закреплено: {name}",
    "tabPinBadge": "Закреплено",
    "icon.default": "По умолчанию",
    "icon.house": "Домик",
    "icon.code": "Код",
    "icon.terminal": "Терминал",
    "icon.book": "Книга",
    "icon.briefcase": "Работа",
    "icon.rocket": "Ракета",
    "icon.flask": "Эксперимент",
    "icon.wrench": "Инструменты",
    "icon.bug": "Ошибка",
    "icon.database": "База данных",
    "icon.cloud": "Облако",
    "icon.server": "Сервер",
    "icon.globe": "Сеть",
    "icon.chat": "Чат",
    "icon.mail": "Почта",
    "icon.calendar": "Календарь",
    "icon.clock": "Время",
    "icon.star": "Звезда",
    "icon.heart": "Избранное",
    "icon.bookmark": "Закладка",
    "icon.tag": "Тег",
    "icon.lightbulb": "Идея",
    "icon.target": "Цель",
    "icon.palette": "Дизайн",
    "icon.camera": "Камера",
    "icon.music": "Музыка",
    "icon.gamepad": "Игры",
    "icon.plane": "Путешествие",
    "icon.graduation": "Учёба",
    "icon.shield": "Безопасность",
    "icon.zap": "Быстро",
    "icon.layers": "Слои",
    "icon.git": "Ветка",
    "icon.file": "Документ",
    "icon.box": "Коробка",
    "sessionActions": "Действия сеанса для {name}",
    "actionsArchive": "Архив",
    "actionsUnarchive": "Разархивировать",
    "actionsPin": "Закрепить",
    "actionsUnpin": "Открепить",
    "menuArchiveSession": "Архив сеанса",
    "menuUnarchiveSession": "Разархивировать сеанс",
    "menuPinSession": "Закрепить сеанс",
    "menuUnpinSession": "Открепить сеанс",
    "rowPinned": "Закреплено",
    "archiveConfirmTitle": "Остановить и заархивировать этот сеанс?",
    "archiveConfirmDesc": "Над «{title}» все ещё ведётся работа. Архивирование останавливает её первым; восстановить сеанс можно позже из фильтра архивных в боковой панели, при этом остановленная работа не возобновится сама по себе.",
    "archiveConfirmActivity": "Работа, которая будет остановлена",
    "archiveTurn": "Текущий ход",
    "archiveSubagentsOne": "{n} работающий субагент: {names}",
    "archiveSubagentsOther": "{n} работающие субагенты: {names}",
    "archiveJobsOne": "{n} фоновое задание: {names}",
    "archiveJobsOther": "{n} фоновые задания: {names}",
    "archiveSchedulesOne": "Запланированное напоминание {n}: {names}",
    "archiveSchedulesOther": "Запланированные напоминания {n}: {names}",
    "archiveOtherOne": "{n} другой элемент работы ({kind})",
    "archiveOtherOther": "{n} прочие работы ({kind})",
    "archiveListSeparator": ", ",
    "archiveConfirmAction": "Остановить и заархивировать",
    "archiveConfirmPending": "Остановка и архивирование…",
    cancel: "Отмена",
    archiveDone: "Сеанс заархивирован. Восстановить его можно в фильтре архивных.",
    archiveFailed: "Не удалось заархивировать сеанс.",
    pinFailed: "Не удалось закрепить сеанс.",
    unpinFailed: "Не удалось открепить сеанс.",
    restoreDone: "Сеанс восстановлен."
  };

  // src/locales/zh.js
  var zh = {
    home: "主页",
    newSession: "新建会话",
    workspaces: "工作区",
    homeSubtitle: "选择工作区，将其作为标签页打开。",
    sessions: "会话",
    searchWorkspaces: "搜索工作区",
    searchSessions: "搜索会话",
    search: "搜索",
    addWorkspace: "添加工作区",
    addWorkspaceFailed: "无法添加工作区。",
    loading: "加载中…",
    noWorkspaces: "还没有工作区。",
    noWorkspacesMatch: "没有匹配的工作区。",
    noSessions: "此工作区中没有会话。",
    noSessionsMatch: "没有匹配的会话。",
    showArchived: "显示已归档",
    hideArchived: "隐藏已归档",
    restoreFailed: "无法恢复会话。",
    archivedNotice: "已归档的会话无法打开，请先恢复。",
    archivedHidden: "已隐藏 {n} 个已归档会话。",
    untitled: "未命名会话",
    defaultWorkspace: "工作区",
    sessionsCount: "会话：{n}",
    open: "已打开",
    tabsLabel: "工作区标签页",
    closeTab: "关闭 {name}",
    timeNow: "刚刚",
    timeMinutes: "{n}分钟",
    timeHours: "{n}小时",
    timeDays: "{n}天",
    "status.running": "正在工作…",
    "status.waitingAnswer": "等待回答",
    "status.waitingApproval": "等待审批",
    "status.planReview": "计划待审",
    "status.unread": "有回复",
    "status.failed": "运行出错",
    "settings.startup.title": "启动时标签页",
    "settings.startup.description": "启动 DSH 时打开上次活动的标签页或主页。",
    "settings.startup.last": "上次的标签页",
    "settings.startup.home": "主页",
    "settings.compact.title": "紧凑的“新建会话”按钮",
    "settings.compact.description": "隐藏顶部“新建会话”按钮，并在左侧栏的插件快捷入口下方显示更小的按钮。",
    "settings.saveFailed": "无法保存设置。",
    close: "关闭",
    "tabSettings.open": "标签页设置",
    "tabSettings.title": "标签页设置",
    "tabSettings.icon": "图标",
    "tabSettings.pin": "固定标签页",
    "tabSettings.unpin": "取消固定标签页",
    "tabSettings.pinDescription": "已固定的标签页会留在左侧，没有关闭按钮，可以仅显示图标或同时显示标题。",
    "tabSettings.showTitle": "显示标题",
    "tabSettings.showTitleDescription": "在已固定标签页的图标旁显示工作区名称。",
    "tabSettings.customIcon": "自定义图标",
    "tabSettings.customIconPlaceholder": "图片路径或 https://… URL",
    "tabSettings.customIconHint": "本机上的绝对路径（例如 C:\\icons\\app.ico 或 /home/me/icon.png），或图片的 http(s) URL。",
    "tabSettings.applyCustomIcon": "应用",
    "tabSettings.customIconInvalid": "请输入绝对文件路径或 http(s) URL。",
    "tabSettings.customIconCurrent": "当前来源：",
    "tabSettings.customIconLoading": "正在加载图片…",
    "tabSettings.customIconLoadFailed": "无法加载图片，已改显示内置图标。",
    "tabSettings.done": "完成",
    "tabMenu.close": "关闭标签页",
    "tabMenu.showTitle": "显示标题",
    "tabMenu.hideTitle": "隐藏标题",
    "tabPinnedTitle": "已固定：{name}",
    "tabPinBadge": "已固定",
    "icon.default": "默认",
    "icon.house": "房屋",
    "icon.code": "代码",
    "icon.terminal": "终端",
    "icon.book": "书籍",
    "icon.briefcase": "工作",
    "icon.rocket": "火箭",
    "icon.flask": "实验",
    "icon.wrench": "工具",
    "icon.bug": "缺陷",
    "icon.database": "数据库",
    "icon.cloud": "云",
    "icon.server": "服务器",
    "icon.globe": "网络",
    "icon.chat": "聊天",
    "icon.mail": "邮件",
    "icon.calendar": "日历",
    "icon.clock": "时间",
    "icon.star": "星标",
    "icon.heart": "收藏",
    "icon.bookmark": "书签",
    "icon.tag": "标签",
    "icon.lightbulb": "想法",
    "icon.target": "目标",
    "icon.palette": "设计",
    "icon.camera": "相机",
    "icon.music": "音乐",
    "icon.gamepad": "游戏",
    "icon.plane": "旅行",
    "icon.graduation": "学习",
    "icon.shield": "安全",
    "icon.zap": "快速",
    "icon.layers": "层",
    "icon.git": "分支",
    "icon.file": "文档",
    "icon.box": "盒子",
    "sessionActions": "会话“{name}”的操作",
    "actionsArchive": "归档会话",
    "actionsUnarchive": "取消归档",
    "actionsPin": "置顶会话",
    "actionsUnpin": "取消置顶",
    "menuArchiveSession": "归档会话",
    "menuUnarchiveSession": "取消归档",
    "menuPinSession": "置顶会话",
    "menuUnpinSession": "取消置顶",
    "rowPinned": "已置顶",
    "archiveConfirmTitle": "停止并归档此会话？",
    "archiveConfirmDesc": "“{title}”仍有正在进行的工作。归档会先停止这些工作；之后可在侧栏的已归档筛选中恢复会话，被停止的工作不会自动继续。",
    "archiveConfirmActivity": "将被停止的工作",
    "archiveTurn": "进行中的回合",
    "archiveSubagentsOne": "{n} 个运行中的子智能体：{names}",
    "archiveSubagentsOther": "{n} 个运行中的子智能体：{names}",
    "archiveJobsOne": "{n} 个后台任务：{names}",
    "archiveJobsOther": "{n} 个后台任务：{names}",
    "archiveSchedulesOne": "{n} 条定时提醒：{names}",
    "archiveSchedulesOther": "{n} 条定时提醒：{names}",
    "archiveOtherOne": "{n} 项其他工作（{kind}）",
    "archiveOtherOther": "{n} 项其他工作（{kind}）",
    "archiveListSeparator": "、",
    "archiveConfirmAction": "停止并归档",
    "archiveConfirmPending": "正在停止并归档…",
    cancel: "取消",
    archiveDone: "会话已归档，可在已归档筛选中恢复。",
    archiveFailed: "无法归档会话。",
    pinFailed: "无法置顶会话。",
    unpinFailed: "无法取消置顶会话。",
    restoreDone: "会话已恢复。"
  };

  // src/constants.js
  var NS = "workspace-tabs";
  var SETTINGS_NS = "dsh-workspace-tabs";
  var HOME_PANEL_ID = "workspace-tabs-home";
  var STORAGE_KEY = "dsh.workspace-tabs.v1";

  // src/icons/catalog.js
  var ICON_SHAPES = {
    folder: [["path", { d: "M3 6.5A1.5 1.5 0 0 1 4.5 5h3.1l1.5 2h6.4A1.5 1.5 0 0 1 17 8.5v6A1.5 1.5 0 0 1 15.5 16h-11A1.5 1.5 0 0 1 3 14.5z" }]],
    house: [
      ["path", { d: "M3.5 9.5 10 4l6.5 5.5" }],
      ["path", { d: "M5.5 8.5V16h9V8.5" }]
    ],
    code: [
      ["path", { d: "M7.5 6 3.5 10l4 4" }],
      ["path", { d: "M12.5 6l4 4-4 4" }],
      ["path", { d: "M11 4.5l-2 11" }]
    ],
    terminal: [
      ["rect", { x: 3, y: 4, width: 14, height: 12, rx: 2 }],
      ["path", { d: "M6.5 8l2.5 2-2.5 2" }],
      ["path", { d: "M10.5 12.5h3" }]
    ],
    book: [
      ["path", { d: "M10 5.5C8.5 4.6 6.3 4.4 4 5v10c2.3-.6 4.5-.4 6 .5 1.5-.9 3.7-1.1 6-.5V5c-2.3-.6-4.5-.4-6 .5z" }],
      ["path", { d: "M10 5.5v10" }]
    ],
    briefcase: [
      ["rect", { x: 3, y: 6.5, width: 14, height: 9.5, rx: 1.5 }],
      ["path", { d: "M7.5 6.5V5.5A1.5 1.5 0 0 1 9 4h2a1.5 1.5 0 0 1 1.5 1.5v1" }],
      ["path", { d: "M3 10.5h14" }]
    ],
    rocket: [
      ["path", { d: "M10 3c2.6 1.1 4 3.5 4 6.5 0 1.2-.4 2.3-1 3.2l-3 3.3-3-3.3c-.6-.9-1-2-1-3.2C6 6.5 7.4 4.1 10 3z" }],
      ["circle", { cx: 10, cy: 8, r: 1.2 }],
      ["path", { d: "M7.5 13.5l-1.5 2.7M12.5 13.5l1.5 2.7" }]
    ],
    flask: [
      ["path", { d: "M8 3.5h4" }],
      ["path", { d: "M9 3.5v5.2L5.5 15a1.5 1.5 0 0 0 1.3 2h6.4a1.5 1.5 0 0 0 1.3-2L11 8.7V3.5" }],
      ["path", { d: "M7.2 13h5.6" }]
    ],
    wrench: [
      ["path", { d: "M14.5 4.5a3.5 3.5 0 0 0-4.3 4.3L5 14l1 1 5.2-5.2a3.5 3.5 0 0 0 4.3-4.3l-2 2-1.5-1.5 2-2z" }]
    ],
    bug: [
      ["rect", { x: 7, y: 7.5, width: 6, height: 9, rx: 3 }],
      ["path", { d: "M7.5 10.5H4.5M7.5 13.5H4.5M12.5 10.5h3M12.5 13.5h3" }],
      ["path", { d: "M8 7l-.8-1.5M12 7l.8-1.5" }]
    ],
    database: [
      ["ellipse", { cx: 10, cy: 5.5, rx: 5.5, ry: 2 }],
      ["path", { d: "M4.5 5.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9" }],
      ["path", { d: "M4.5 10c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" }]
    ],
    cloud: [
      ["path", { d: "M6.8 15.5h6.4a3.4 3.4 0 0 0 .6-6.75A4.4 4.4 0 0 0 5.6 7.7a3.9 3.9 0 0 0 1.2 7.8z" }]
    ],
    server: [
      ["rect", { x: 3.5, y: 4.5, width: 13, height: 4.5, rx: 1.2 }],
      ["rect", { x: 3.5, y: 11, width: 13, height: 4.5, rx: 1.2 }],
      ["path", { d: "M6.3 6.75h.01M6.3 13.25h.01" }]
    ],
    globe: [
      ["circle", { cx: 10, cy: 10, r: 6.5 }],
      ["ellipse", { cx: 10, cy: 10, rx: 3, ry: 6.5 }],
      ["path", { d: "M3.5 10h13" }]
    ],
    chat: [
      ["path", { d: "M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H5.5A1.5 1.5 0 0 1 4 11.5z" }]
    ],
    mail: [
      ["rect", { x: 3, y: 5, width: 14, height: 10, rx: 1.5 }],
      ["path", { d: "M3.8 6l6.2 4.8L16.2 6" }]
    ],
    calendar: [
      ["rect", { x: 3.5, y: 5, width: 13, height: 11, rx: 1.5 }],
      ["path", { d: "M3.5 8.5h13M7 3.5v3M13 3.5v3" }]
    ],
    clock: [
      ["circle", { cx: 10, cy: 10, r: 6.5 }],
      ["path", { d: "M10 6.5V10l2.5 1.5" }]
    ],
    star: [
      ["path", { d: "M10 3.5l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" }]
    ],
    heart: [
      ["path", { d: "M10 16s-6-3.6-6-7.6A3.4 3.4 0 0 1 10 6.2a3.4 3.4 0 0 1 6 2.2c0 4-6 7.6-6 7.6z" }]
    ],
    bookmark: [
      ["path", { d: "M6 3.5h8v13l-4-2.5-4 2.5z" }]
    ],
    tag: [
      ["path", { d: "M3.5 9V4.5H8l8 8-3.5 3.5z" }],
      ["circle", { cx: 6.5, cy: 7.5, r: 0.9, fill: "currentColor", stroke: "none" }]
    ],
    lightbulb: [
      ["path", { d: "M7.5 14.5h5M8 17h4" }],
      ["path", { d: "M8.5 14.5c0-1.5-.8-2.3-1.6-3.3a4.6 4.6 0 1 1 6.2 0c-.8 1-1.6 1.8-1.6 3.3" }]
    ],
    target: [
      ["circle", { cx: 10, cy: 10, r: 6.5 }],
      ["circle", { cx: 10, cy: 10, r: 3.5 }],
      ["circle", { cx: 10, cy: 10, r: 1.1, fill: "currentColor", stroke: "none" }]
    ],
    palette: [
      ["path", { d: "M10 3.5a6.5 6.5 0 1 0 0 13c1 0 1.5-.8 1.5-1.5 0-1.5 1-1.5 2-1.5h1a2 2 0 0 0 2-2c0-4.4-3-8-6.5-8z" }],
      ["circle", { cx: 6.8, cy: 8.5, r: 0.8, fill: "currentColor", stroke: "none" }],
      ["circle", { cx: 9.8, cy: 6.6, r: 0.8, fill: "currentColor", stroke: "none" }],
      ["circle", { cx: 13, cy: 8, r: 0.8, fill: "currentColor", stroke: "none" }]
    ],
    camera: [
      ["rect", { x: 3, y: 6.5, width: 14, height: 10, rx: 2 }],
      ["path", { d: "M7 6.5 8 4.5h4l1 2" }],
      ["circle", { cx: 10, cy: 11.5, r: 3 }]
    ],
    music: [
      ["path", { d: "M8 15V5.5l8-1.5v9" }],
      ["circle", { cx: 5.8, cy: 15, r: 2.2 }],
      ["circle", { cx: 13.8, cy: 13, r: 2.2 }]
    ],
    gamepad: [
      ["rect", { x: 2.5, y: 6.5, width: 15, height: 8.5, rx: 3 }],
      ["path", { d: "M6.5 9.5v3M5 11h3" }],
      ["circle", { cx: 13.3, cy: 10.2, r: 0.7, fill: "currentColor", stroke: "none" }],
      ["circle", { cx: 15.1, cy: 12, r: 0.7, fill: "currentColor", stroke: "none" }]
    ],
    plane: [
      ["path", { d: "M10 3.5c.8 0 1.3.7 1.3 1.5v3.7l5.2 2.8v1.5l-5.2-1.3v2.8l1.7 1.2v1.2L10 16.4l-3 1.5v-1.2l1.7-1.2v-2.8l-5.2 1.3v-1.5l5.2-2.8V5c0-.8.5-1.5 1.3-1.5z" }]
    ],
    graduation: [
      ["path", { d: "M2.5 8 10 4.5 17.5 8 10 11.5z" }],
      ["path", { d: "M6 10v3.5c0 1.4 1.8 2.5 4 2.5s4-1.1 4-2.5V10" }],
      ["path", { d: "M17.5 8v4.5" }]
    ],
    shield: [
      ["path", { d: "M10 3.5 4.5 5.5v4.7c0 3 2.2 5.3 5.5 6.3 3.3-1 5.5-3.3 5.5-6.3V5.5z" }]
    ],
    zap: [
      ["path", { d: "M11 3 5.5 11H10l-1 6 5.5-8H10z" }]
    ],
    layers: [
      ["path", { d: "M10 3.5 3.5 7 10 10.5 16.5 7z" }],
      ["path", { d: "M3.5 10.5 10 14l6.5-3.5" }],
      ["path", { d: "M3.5 13.5 10 17l6.5-3.5" }]
    ],
    git: [
      ["circle", { cx: 6, cy: 5.5, r: 1.8 }],
      ["circle", { cx: 6, cy: 14.5, r: 1.8 }],
      ["circle", { cx: 14, cy: 8, r: 1.8 }],
      ["path", { d: "M6 7.3v5.4M14 9.8c0 2.4-2.2 3.2-6 3.2" }]
    ],
    file: [
      ["path", { d: "M5.5 3.5h5l4 4v9h-9z" }],
      ["path", { d: "M10.5 3.5v4h4M7.5 11h5M7.5 13.5h3.5" }]
    ],
    box: [
      ["path", { d: "M3.5 6.5 10 3l6.5 3.5v7L10 17l-6.5-3.5z" }],
      ["path", { d: "M3.5 6.5 10 10l6.5-3.5M10 10v7" }]
    ],
    sliders: [
      ["path", { d: "M4 7h6M14 7h2M4 13h2M10 13h6" }],
      ["circle", { cx: 12, cy: 7, r: 1.5 }],
      ["circle", { cx: 8, cy: 13, r: 1.5 }]
    ]
  };
  var TAB_ICON_IDS = Object.keys(ICON_SHAPES).filter((id) => id !== "folder" && id !== "sliders");
  var TAB_ICON_SET = new Set(TAB_ICON_IDS);
  var ICON_LABELS = {
    house: /* @__PURE__ */ __name((t) => t("icon.house"), "house"),
    code: /* @__PURE__ */ __name((t) => t("icon.code"), "code"),
    terminal: /* @__PURE__ */ __name((t) => t("icon.terminal"), "terminal"),
    book: /* @__PURE__ */ __name((t) => t("icon.book"), "book"),
    briefcase: /* @__PURE__ */ __name((t) => t("icon.briefcase"), "briefcase"),
    rocket: /* @__PURE__ */ __name((t) => t("icon.rocket"), "rocket"),
    flask: /* @__PURE__ */ __name((t) => t("icon.flask"), "flask"),
    wrench: /* @__PURE__ */ __name((t) => t("icon.wrench"), "wrench"),
    bug: /* @__PURE__ */ __name((t) => t("icon.bug"), "bug"),
    database: /* @__PURE__ */ __name((t) => t("icon.database"), "database"),
    cloud: /* @__PURE__ */ __name((t) => t("icon.cloud"), "cloud"),
    server: /* @__PURE__ */ __name((t) => t("icon.server"), "server"),
    globe: /* @__PURE__ */ __name((t) => t("icon.globe"), "globe"),
    chat: /* @__PURE__ */ __name((t) => t("icon.chat"), "chat"),
    mail: /* @__PURE__ */ __name((t) => t("icon.mail"), "mail"),
    calendar: /* @__PURE__ */ __name((t) => t("icon.calendar"), "calendar"),
    clock: /* @__PURE__ */ __name((t) => t("icon.clock"), "clock"),
    star: /* @__PURE__ */ __name((t) => t("icon.star"), "star"),
    heart: /* @__PURE__ */ __name((t) => t("icon.heart"), "heart"),
    bookmark: /* @__PURE__ */ __name((t) => t("icon.bookmark"), "bookmark"),
    tag: /* @__PURE__ */ __name((t) => t("icon.tag"), "tag"),
    lightbulb: /* @__PURE__ */ __name((t) => t("icon.lightbulb"), "lightbulb"),
    target: /* @__PURE__ */ __name((t) => t("icon.target"), "target"),
    palette: /* @__PURE__ */ __name((t) => t("icon.palette"), "palette"),
    camera: /* @__PURE__ */ __name((t) => t("icon.camera"), "camera"),
    music: /* @__PURE__ */ __name((t) => t("icon.music"), "music"),
    gamepad: /* @__PURE__ */ __name((t) => t("icon.gamepad"), "gamepad"),
    plane: /* @__PURE__ */ __name((t) => t("icon.plane"), "plane"),
    graduation: /* @__PURE__ */ __name((t) => t("icon.graduation"), "graduation"),
    shield: /* @__PURE__ */ __name((t) => t("icon.shield"), "shield"),
    zap: /* @__PURE__ */ __name((t) => t("icon.zap"), "zap"),
    layers: /* @__PURE__ */ __name((t) => t("icon.layers"), "layers"),
    git: /* @__PURE__ */ __name((t) => t("icon.git"), "git"),
    file: /* @__PURE__ */ __name((t) => t("icon.file"), "file"),
    box: /* @__PURE__ */ __name((t) => t("icon.box"), "box")
  };
  function iconLabel(id, t) {
    const label = ICON_LABELS[id];
    return label === void 0 ? t("icon.default") : label(t);
  }
  __name(iconLabel, "iconLabel");

  // src/lib/workspaces.js
  function basename(path) {
    const value = String(path ?? "").replace(/[\\/]+$/, "");
    const index = Math.max(value.lastIndexOf("/"), value.lastIndexOf("\\"));
    return value.slice(index + 1) || value;
  }
  __name(basename, "basename");
  function workspaceTitle(workspace, t) {
    const title = workspace.title || basename(workspace.path);
    return title === "default-workspace" ? t("defaultWorkspace") : title;
  }
  __name(workspaceTitle, "workspaceTitle");
  function isDefaultWorkspace(workspace) {
    return workspace !== void 0 && workspace !== null && (workspace.title || basename(workspace.path)) === "default-workspace";
  }
  __name(isDefaultWorkspace, "isDefaultWorkspace");
  function defaultTabIcon(workspace) {
    return isDefaultWorkspace(workspace) ? "house" : "folder";
  }
  __name(defaultTabIcon, "defaultTabIcon");
  function tabIconName(workspace, prefs) {
    return typeof prefs?.icon === "string" && TAB_ICON_SET.has(prefs.icon) ? prefs.icon : defaultTabIcon(workspace);
  }
  __name(tabIconName, "tabIconName");
  var CUSTOM_ICON_MAX_LENGTH = 4096;
  function isAbsoluteIconPath(value) {
    return value.startsWith("/") || /^[A-Za-z]:[\\/]/.test(value) || value.startsWith("\\\\");
  }
  __name(isAbsoluteIconPath, "isAbsoluteIconPath");
  function normalizeCustomIcon(value) {
    if (typeof value !== "string") return void 0;
    const trimmed = value.trim();
    if (trimmed === "" || trimmed.length > CUSTOM_ICON_MAX_LENGTH) return void 0;
    if (/[\u0000-\u001f\u007f]/.test(trimmed)) return void 0;
    if (isAbsoluteIconPath(trimmed)) return trimmed;
    try {
      const url = new URL(trimmed);
      if ((url.protocol === "http:" || url.protocol === "https:") && url.hostname !== "") return url.href;
    } catch (_error) {
    }
    return void 0;
  }
  __name(normalizeCustomIcon, "normalizeCustomIcon");
  function customIconImageUrl(value) {
    const normalized = normalizeCustomIcon(value);
    if (normalized === void 0) return void 0;
    if (/^https?:\/\//i.test(normalized)) return normalized;
    if (typeof document === "undefined" || typeof document.baseURI !== "string") return void 0;
    try {
      return new URL(`api/file?path=${encodeURIComponent(normalized)}`, document.baseURI).href;
    } catch (_error) {
      return void 0;
    }
  }
  __name(customIconImageUrl, "customIconImageUrl");
  function findWorkspace(workspaces, sessionId) {
    const id = typeof sessionId === "string" ? sessionId : void 0;
    if (id === void 0) return void 0;
    return workspaces.items.find((item) => item.sessionIds.includes(id));
  }
  __name(findWorkspace, "findWorkspace");
  function currentSessionId(list) {
    let session = Object.values(list.byId).find((row) => row.retainedBy !== void 0 && (row.retainedBy.mainView ?? 0) > 0);
    const seen = /* @__PURE__ */ new Set();
    while (session !== void 0 && (session.origin === "subagent" || session.origin === "side") && session.parentId !== void 0 && !seen.has(session.id)) {
      seen.add(session.id);
      const parent = list.byId[session.parentId];
      if (parent === void 0) break;
      session = parent;
    }
    return session === void 0 ? void 0 : session.id;
  }
  __name(currentSessionId, "currentSessionId");

  // src/lib/state.js
  function createStore(initial) {
    let current = initial;
    const listeners = /* @__PURE__ */ new Set();
    return {
      getSnapshot: /* @__PURE__ */ __name(() => current, "getSnapshot"),
      subscribe: /* @__PURE__ */ __name((listener) => {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      }, "subscribe"),
      set(next) {
        if (next === current) return;
        current = next;
        for (const listener of [...listeners]) listener();
      }
    };
  }
  __name(createStore, "createStore");
  function sameArray(left, right) {
    return left.length === right.length && left.every((value, index) => value === right[index]);
  }
  __name(sameArray, "sameArray");
  function sameMap(left, right) {
    const leftKeys = Object.keys(left);
    return leftKeys.length === Object.keys(right).length && leftKeys.every((key) => left[key] === right[key]);
  }
  __name(sameMap, "sameMap");
  function sameState(left, right) {
    return left.activeTab === right.activeTab && sameArray(left.openTabs, right.openTabs) && sameMap(left.lastSession, right.lastSession) && samePrefs(left.tabPrefs ?? {}, right.tabPrefs ?? {});
  }
  __name(sameState, "sameState");
  function samePrefs(left, right) {
    const keys = Object.keys(left);
    return keys.length === Object.keys(right).length && keys.every((key) => {
      const a = left[key];
      const b = right[key];
      return a === b || a !== void 0 && b !== void 0 && a.pinned === b.pinned && a.showLabel === b.showLabel && a.icon === b.icon && a.customIcon === b.customIcon;
    });
  }
  __name(samePrefs, "samePrefs");
  function normalizeTabOrder(openTabs, tabPrefs) {
    const pinned = [];
    const rest = [];
    for (const id of openTabs) {
      if (tabPrefs[id]?.pinned === true) pinned.push(id);
      else rest.push(id);
    }
    return [...pinned, ...rest];
  }
  __name(normalizeTabOrder, "normalizeTabOrder");
  function emptyState() {
    return { openTabs: [], activeTab: null, lastSession: {}, tabPrefs: {} };
  }
  __name(emptyState, "emptyState");
  function loadState() {
    try {
      if (typeof localStorage === "undefined") return emptyState();
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return emptyState();
      const parsed = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || parsed.version !== 1) return emptyState();
      const openTabs = Array.isArray(parsed.openTabs) ? [...new Set(parsed.openTabs.filter((value) => typeof value === "string"))] : [];
      const activeTab = typeof parsed.activeTab === "string" ? parsed.activeTab : null;
      const lastSession = {};
      if (parsed.lastSession !== null && typeof parsed.lastSession === "object") {
        for (const [workspaceId, sessionId] of Object.entries(parsed.lastSession)) {
          if (typeof sessionId === "string") lastSession[workspaceId] = sessionId;
        }
      }
      const tabPrefs = {};
      if (parsed.tabPrefs !== null && typeof parsed.tabPrefs === "object") {
        for (const [workspaceId, value] of Object.entries(parsed.tabPrefs)) {
          if (value === null || typeof value !== "object") continue;
          const pref = {};
          if (typeof value.pinned === "boolean") pref.pinned = value.pinned;
          if (typeof value.showLabel === "boolean") pref.showLabel = value.showLabel;
          if (typeof value.icon === "string" && TAB_ICON_SET.has(value.icon)) pref.icon = value.icon;
          if (typeof value.customIcon === "string") {
            const customIcon = normalizeCustomIcon(value.customIcon);
            if (customIcon !== void 0) pref.customIcon = customIcon;
          }
          if (Object.keys(pref).length > 0) tabPrefs[workspaceId] = pref;
        }
      }
      return { openTabs: normalizeTabOrder(openTabs, tabPrefs), activeTab, lastSession, tabPrefs };
    } catch (_error) {
      return emptyState();
    }
  }
  __name(loadState, "loadState");
  function saveState(state) {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        openTabs: state.openTabs,
        activeTab: state.activeTab,
        lastSession: state.lastSession,
        tabPrefs: state.tabPrefs
      }));
    } catch (_error) {
    }
  }
  __name(saveState, "saveState");

  // src/react.js
  var import_react = __toESM(__require("react"), 1);
  var {
    useCallback,
    useEffect,
    useId,
    useMemo,
    useRef,
    useState
  } = import_react.default;
  var h = import_react.default.createElement;
  var react_default = import_react.default;

  // src/components/icons.js
  function iconProps(size) {
    return {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      focusable: "false"
    };
  }
  __name(iconProps, "iconProps");
  function TabIcon({ name, size = 16 }) {
    const shapes = ICON_SHAPES[name] ?? ICON_SHAPES.folder;
    return h("svg", iconProps(size), shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })));
  }
  __name(TabIcon, "TabIcon");
  function CustomIconImage({ value, size = 16, className = "dswt-tabCustomIcon", fallback, onError, onLoad }) {
    const src = customIconImageUrl(value);
    const [failedSource, setFailedSource] = useState(null);
    if (src !== void 0 && failedSource !== src) {
      return h("img", {
        className,
        src,
        alt: "",
        width: size,
        height: size,
        draggable: false,
        decoding: "async",
        referrerPolicy: "no-referrer",
        onLoad: onLoad === void 0 ? void 0 : () => {
          onLoad();
        },
        onError: /* @__PURE__ */ __name(() => {
          setFailedSource(src);
          if (onError !== void 0) onError();
        }, "onError")
      });
    }
    return fallback === void 0 ? null : fallback;
  }
  __name(CustomIconImage, "CustomIconImage");
  function TabGlyph({ workspace, prefs, fallbackName, size = 16 }) {
    const fallback = h(TabIcon, { name: fallbackName ?? tabIconName(workspace, prefs), size });
    if (typeof prefs?.customIcon !== "string") return fallback;
    return h(CustomIconImage, {
      value: prefs.customIcon,
      size,
      className: "dswt-tabCustomIcon",
      fallback
    });
  }
  __name(TabGlyph, "TabGlyph");
  var DEEPSEEK_LOGO_PATH = [
    "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.406",
    "1 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.561",
    "1 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.883",
    "21 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6",
    "841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14",
    ".4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6",
    ".24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96",
    "338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 ",
    "9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76",
    "184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z"
  ].join("");
  var DEEPSEEK_LOGO_WIDTH = 23.16;
  var DEEPSEEK_LOGO_HEIGHT = 17.04;
  function DeepSeekIcon({ size = 17 }) {
    return h("svg", {
      width: size,
      height: size * DEEPSEEK_LOGO_HEIGHT / DEEPSEEK_LOGO_WIDTH,
      viewBox: `0 0 ${DEEPSEEK_LOGO_WIDTH} ${DEEPSEEK_LOGO_HEIGHT}`,
      fill: "none",
      "aria-hidden": true,
      focusable: "false",
      className: "dswt-deepseekMark"
    }, h("path", { d: DEEPSEEK_LOGO_PATH, fill: "currentColor" }));
  }
  __name(DeepSeekIcon, "DeepSeekIcon");
  function PinIcon({ size = 10 }) {
    return h(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1,
        strokeLinejoin: "round",
        "aria-hidden": true,
        focusable: "false",
        className: "dswt-pinMark"
      },
      h("path", { d: "M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z", fill: "currentColor" }),
      h("path", { d: "M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z", fill: "currentColor" })
    );
  }
  __name(PinIcon, "PinIcon");
  function HomeIcon({ size = 16 }) {
    return h("svg", iconProps(size), h("path", { d: "M3.5 9.5 10 4l6.5 5.5" }), h("path", { d: "M5.5 8.5V16h9V8.5" }));
  }
  __name(HomeIcon, "HomeIcon");
  function PlusIcon({ size = 16 }) {
    return h("svg", iconProps(size), h("path", { d: "M10 4v12" }), h("path", { d: "M4 10h12" }));
  }
  __name(PlusIcon, "PlusIcon");
  function SearchIcon({ size = 16 }) {
    return h("svg", iconProps(size), h("circle", { cx: 9, cy: 9, r: 5 }), h("path", { d: "M13 13l3.5 3.5" }));
  }
  __name(SearchIcon, "SearchIcon");
  function CloseIcon({ size = 12 }) {
    return h("svg", iconProps(size), h("path", { d: "M5 5l10 10" }), h("path", { d: "M15 5 5 15" }));
  }
  __name(CloseIcon, "CloseIcon");
  function ArchiveIcon({ size = 16 }) {
    return h(
      "svg",
      iconProps(size),
      h("rect", { x: 3, y: 5, width: 14, height: 11, rx: 2 }),
      h("path", { d: "M3 8.5h14" }),
      h("path", { d: "M8 11.5h4" })
    );
  }
  __name(ArchiveIcon, "ArchiveIcon");
  function actionIconProps(size) {
    return {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      focusable: "false"
    };
  }
  __name(actionIconProps, "actionIconProps");
  function RowArchiveIcon({ size = 14 }) {
    return h(
      "svg",
      actionIconProps(size),
      h("path", { d: "M13.5 2.5H2.5C1.94772 2.5 1.5 2.94772 1.5 3.5V4.5C1.5 5.05228 1.94772 5.5 2.5 5.5H13.5C14.0523 5.5 14.5 5.05228 14.5 4.5V3.5C14.5 2.94772 14.0523 2.5 13.5 2.5Z" }),
      h("path", { d: "M2.5 5.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V5.5" }),
      h("path", { d: "M6.5 9.5H9.5" })
    );
  }
  __name(RowArchiveIcon, "RowArchiveIcon");
  function RowUnarchiveIcon({ size = 14 }) {
    return h(
      "svg",
      actionIconProps(size),
      h("path", { d: "M3.5 2.5h9c.55 0 1 .45 1 1v1.3c0 .55-.45 1-1 1h-9c-.55 0-1-.45-1-1V3.5c0-.55.45-1 1-1Z" }),
      h("path", { d: "M2.5 5.8v7c0 .55.45 1 1 1h9c.55 0 1-.45 1-1v-7" }),
      h("path", { d: "M8 11.8V7.8M6.1 9.5 8 7.6l1.9 1.9" })
    );
  }
  __name(RowUnarchiveIcon, "RowUnarchiveIcon");
  function RowPinIcon({ size = 14, filled = false }) {
    return h(
      "svg",
      { ...actionIconProps(size), fill: filled ? "currentColor" : "none" },
      h("path", { d: "M9.97 1.71 13.16 3.94 10.9 8.12 11.52 11.61 10.72 12.74 2.53 7.01 3.32 5.87 6.81 5.26 9.97 1.71Z", fill: filled ? "currentColor" : "none" }),
      h("path", { d: "M6.05 9.48C6.27 9.16 6.71 9.08 7.02 9.3C7.33 9.52 7.41 9.96 7.19 10.27L3.99 14.47L3.21 13.93L6.05 9.48Z", fill: "currentColor" })
    );
  }
  __name(RowPinIcon, "RowPinIcon");

  // src/components/SearchField.js
  function SearchField({ value, onChange, placeholder, ariaLabel, inputRef }) {
    return h(
      "div",
      { className: "dswt-search" },
      h(SearchIcon, { size: 14 }),
      h("input", {
        ref: inputRef,
        className: "dswt-searchInput",
        type: "search",
        value,
        placeholder,
        "aria-label": ariaLabel,
        onChange: /* @__PURE__ */ __name((event) => {
          onChange(event.target.value);
        }, "onChange")
      })
    );
  }
  __name(SearchField, "SearchField");

  // src/lib/cx.js
  function cx(...values) {
    return values.filter(Boolean).join(" ");
  }
  __name(cx, "cx");

  // src/lib/status.js
  function relativeTimeLabel(updatedAt, t) {
    if (typeof updatedAt !== "number" || !Number.isFinite(updatedAt)) return "";
    const seconds = Math.max(0, Math.floor((Date.now() - updatedAt) / 1e3));
    if (seconds < 60) return t("timeNow");
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return t("timeMinutes", { n: minutes });
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return t("timeHours", { n: hours });
    return t("timeDays", { n: Math.floor(hours / 24) });
  }
  __name(relativeTimeLabel, "relativeTimeLabel");
  var PENDING_URGENCY = { approval: 1, question: 2, "plan-review": 3 };
  function pendingInteractionKind(interaction) {
    if (typeof interaction === "string") return PENDING_URGENCY[interaction] === void 0 ? void 0 : interaction;
    if (interaction === null || typeof interaction !== "object") return void 0;
    const kind = interaction.kind;
    return typeof kind === "string" && PENDING_URGENCY[kind] !== void 0 ? kind : void 0;
  }
  __name(pendingInteractionKind, "pendingInteractionKind");
  function workspaceTabStatus(workspace, sessions, statuses, archived) {
    let pending;
    let running = false;
    let unread = false;
    let failed = false;
    for (const sessionId of workspace.sessionIds) {
      if (archived.has(sessionId)) continue;
      const row = sessions.byId[sessionId];
      if (row === void 0 || row.blank || row.origin === "subagent" || row.origin === "side") continue;
      const status = statuses.get(sessionId);
      if (status === void 0) continue;
      pending = moreUrgentPending(pending, pendingInteractionKind(status.pendingInteraction));
      if (status.running === true) {
        running = true;
      }
      if (status.completionUnread === true) {
        if (status.completionFailed === true) failed = true;
        else unread = true;
      }
    }
    if (pending !== void 0) return pending;
    if (failed || unread) return failed ? "failed" : "unread";
    if (running) return "running";
    return "idle";
  }
  __name(workspaceTabStatus, "workspaceTabStatus");
  function moreUrgentPending(current, candidate) {
    if (candidate === void 0) return current;
    if (current === void 0) return candidate;
    return PENDING_URGENCY[candidate] > PENDING_URGENCY[current] ? candidate : current;
  }
  __name(moreUrgentPending, "moreUrgentPending");
  function sessionRowStatus(sessionId, statuses) {
    const status = statuses.get(sessionId);
    if (status === void 0) return "idle";
    const pending = pendingInteractionKind(status.pendingInteraction);
    if (pending !== void 0) return pending;
    if (status.completionUnread === true) return status.completionFailed === true ? "failed" : "unread";
    if (status.running === true) return "running";
    return "idle";
  }
  __name(sessionRowStatus, "sessionRowStatus");

  // src/components/TabStatusMarker.js
  function TabStatusMarker({ kind, t }) {
    if (kind === "idle") return null;
    const presentation = {
      approval: ["warning", t("status.waitingApproval")],
      question: ["warning", t("status.waitingAnswer")],
      "plan-review": ["warning", t("status.planReview")],
      running: ["ongoing", t("status.running")],
      failed: ["error", t("status.failed")],
      unread: ["done", t("status.unread")]
    }[kind];
    if (presentation === void 0) return null;
    const [state, label] = presentation;
    return h("span", {
      className: state === "ongoing" ? "dswt-statusSpinner" : "dswt-statusDot",
      "data-state": state,
      role: "img",
      "aria-label": label,
      title: label
    });
  }
  __name(TabStatusMarker, "TabStatusMarker");

  // src/components/TabBar.js
  function TabBar(props) {
    const {
      useWorkspaceTabs,
      useWorkspaces,
      useSessions,
      useSessionStatus,
      usePanelInfo,
      openTab,
      closeTab,
      selectHome,
      moveTab,
      moveTabBy,
      openTabSettings,
      useContextMenu,
      t
    } = props;
    const state = useWorkspaceTabs((snapshot) => snapshot);
    const workspaceSnapshot = useWorkspaces((snapshot) => snapshot);
    const workspaces = workspaceSnapshot.items;
    const archived = useMemo(
      () => new Set(workspaceSnapshot.archivedSessionIds),
      [workspaceSnapshot.archivedSessionIds]
    );
    const sessions = useSessions((snapshot) => snapshot);
    const statuses = useSessionStatus((snapshot) => snapshot);
    const panelId = usePanelInfo((info) => info.activePanelId);
    const activeTab = panelId === HOME_PANEL_ID ? "home" : state.activeTab ?? "home";
    const openTabs = state.openTabs.filter((id) => workspaces.some((workspace) => workspace.workspaceId === id));
    const [dragId, setDragId] = useState(null);
    const [drop, setDrop] = useState(null);
    const contextMenu = typeof useContextMenu === "function" ? useContextMenu() : void 0;
    const clearDrag = useCallback(() => {
      setDragId(null);
      setDrop(null);
    }, []);
    const isPinned = /* @__PURE__ */ __name((id) => state.tabPrefs[id]?.pinned === true, "isPinned");
    const moveFocus = /* @__PURE__ */ __name((event, id) => {
      const list = event.currentTarget.closest(".dswt-tabs");
      if (list === null) return;
      const tabs = Array.from(list.querySelectorAll('[role="tab"]'));
      const index = tabs.indexOf(event.currentTarget);
      if (index < 0) return;
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next]?.focus();
    }, "moveFocus");
    const onTabKeyDown = /* @__PURE__ */ __name((event, id) => {
      if (id !== "home" && event.shiftKey && (event.ctrlKey || event.metaKey) && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        moveTabBy(id, event.key === "ArrowRight" ? 1 : -1);
        return;
      }
      if (event.key === "F2" && id !== "home") {
        event.preventDefault();
        openTabSettings(id);
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "Home" || event.key === "End") {
        moveFocus(event, id);
        return;
      }
      if ((event.key === "Delete" || event.key === "Backspace") && id !== "home") {
        event.preventDefault();
        closeTab(id);
      }
    }, "onTabKeyDown");
    const onDragStart = /* @__PURE__ */ __name((event, id) => {
      setDragId(id);
      setDrop(null);
      try {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", id);
      } catch (_error) {
      }
    }, "onDragStart");
    const onDragOverTab = /* @__PURE__ */ __name((event, id) => {
      if (dragId === null || dragId === id || id === "home") return;
      if (isPinned(dragId) !== isPinned(id)) return;
      event.preventDefault();
      if (event.dataTransfer !== void 0 && event.dataTransfer !== null) event.dataTransfer.dropEffect = "move";
      const rect = event.currentTarget.getBoundingClientRect();
      const position = event.clientX < rect.left + rect.width / 2 ? "before" : "after";
      setDrop((current) => current !== null && current.id === id && current.position === position ? current : { id, position });
    }, "onDragOverTab");
    const onDragLeaveTab = /* @__PURE__ */ __name((event, id) => {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      setDrop((current) => current !== null && current.id === id ? null : current);
    }, "onDragLeaveTab");
    const onDropTab = /* @__PURE__ */ __name((event, id) => {
      event.preventDefault();
      if (dragId !== null && dragId !== id && isPinned(dragId) === isPinned(id)) {
        const rect = event.currentTarget.getBoundingClientRect();
        const position = event.clientX < rect.left + rect.width / 2 ? "before" : "after";
        moveTab(dragId, id, position);
      }
      clearDrag();
    }, "onDropTab");
    const decorateTab = /* @__PURE__ */ __name((id, tabProps) => contextMenu === void 0 ? tabProps : contextMenu.getTriggerProps({ kind: "workspaceTab", value: { workspaceId: id } }, tabProps), "decorateTab");
    const homeActive = activeTab === "home";
    return h(
      "div",
      { className: "dswt-tabBar" },
      h(
        "div",
        { className: "dswt-tabs", role: "tablist", "aria-label": t("tabsLabel") },
        h(
          "div",
          { className: cx("dswt-tabWrap", homeActive && "dswt-tabWrapActive") },
          h("button", {
            type: "button",
            role: "tab",
            className: cx("dswt-tab", "dswt-tabCompact", homeActive && "dswt-tabActive"),
            "aria-selected": homeActive,
            "aria-label": t("home"),
            title: t("home"),
            "data-tab-id": "home",
            tabIndex: homeActive ? 0 : -1,
            onClick: /* @__PURE__ */ __name(() => {
              selectHome();
            }, "onClick"),
            onKeyDown: /* @__PURE__ */ __name((event) => {
              onTabKeyDown(event, "home");
            }, "onKeyDown")
          }, h(DeepSeekIcon, { size: 17 }))
        ),
        openTabs.map((id) => {
          const workspace = workspaces.find((item) => item.workspaceId === id);
          if (workspace === void 0) return null;
          const title = workspaceTitle(workspace, t);
          const active = activeTab === id;
          const statusKind = workspaceTabStatus(workspace, sessions, statuses, archived);
          const prefs = state.tabPrefs[id] ?? {};
          const pinned = prefs.pinned === true;
          const showLabel = !pinned || prefs.showLabel === true;
          const compact = !showLabel;
          const showPinBadge = pinned && showLabel;
          const accessibleTitle = pinned ? t("tabPinnedTitle", { name: title }) : title;
          const tabProps = decorateTab(id, {
            type: "button",
            role: "tab",
            className: cx("dswt-tab", active && "dswt-tabActive", compact && "dswt-tabCompact"),
            "aria-selected": active,
            "aria-label": compact ? accessibleTitle : void 0,
            tabIndex: active ? 0 : -1,
            title: accessibleTitle,
            "data-tab-id": id,
            "data-pinned": pinned ? "true" : void 0,
            onClick: /* @__PURE__ */ __name(() => {
              openTab(id);
            }, "onClick"),
            onKeyDown: /* @__PURE__ */ __name((event) => {
              onTabKeyDown(event, id);
            }, "onKeyDown"),
            onAuxClick: /* @__PURE__ */ __name((event) => {
              if (event.button === 1) {
                event.preventDefault();
                closeTab(id);
              }
            }, "onAuxClick")
          });
          return h(
            "div",
            {
              key: id,
              className: cx(
                "dswt-tabWrap",
                active && "dswt-tabWrapActive",
                dragId === id && "dswt-tabWrapDragging",
                drop !== null && drop.id === id && (drop.position === "before" ? "dswt-tabWrapDropBefore" : "dswt-tabWrapDropAfter")
              ),
              draggable: true,
              onDragStart: /* @__PURE__ */ __name((event) => {
                onDragStart(event, id);
              }, "onDragStart"),
              onDragOver: /* @__PURE__ */ __name((event) => {
                onDragOverTab(event, id);
              }, "onDragOver"),
              onDragLeave: /* @__PURE__ */ __name((event) => {
                onDragLeaveTab(event, id);
              }, "onDragLeave"),
              onDrop: /* @__PURE__ */ __name((event) => {
                onDropTab(event, id);
              }, "onDrop"),
              onDragEnd: clearDrag
            },
            h(
              "button",
              tabProps,
              h(
                "span",
                { className: "dswt-tabIconWrap" },
                h(TabGlyph, { workspace, prefs, fallbackName: tabIconName(workspace, prefs), size: 16 }),
                showPinBadge && h("span", {
                  className: "dswt-tabPinBadge",
                  role: "img",
                  "aria-label": t("tabPinBadge"),
                  title: t("tabPinBadge")
                }, h(PinIcon, { size: 8 })),
                statusKind !== "idle" && h(
                  "span",
                  { className: "dswt-tabStatusBadge" },
                  h(TabStatusMarker, { kind: statusKind, t })
                )
              ),
              showLabel && h("span", { className: "dswt-tabTitle" }, title)
            ),
            !pinned && h("button", {
              type: "button",
              className: "dswt-tabClose",
              "aria-label": t("closeTab", { name: title }),
              title: t("closeTab", { name: title }),
              tabIndex: 0,
              onClick: /* @__PURE__ */ __name((event) => {
                event.stopPropagation();
                closeTab(id);
              }, "onClick")
            }, h(CloseIcon, { size: 12 }))
          );
        })
      ),
      activeTab !== "home" && h("button", {
        type: "button",
        className: "dswt-tabTools",
        "aria-label": t("tabSettings.open"),
        title: t("tabSettings.open"),
        onClick: /* @__PURE__ */ __name(() => {
          openTabSettings(activeTab);
        }, "onClick")
      }, h(TabIcon, { name: "sliders", size: 16 }))
    );
  }
  __name(TabBar, "TabBar");
  function HeaderTabBar(props) {
    return h("div", { className: "dswt-tabs-header" }, h(TabBar, props));
  }
  __name(HeaderTabBar, "HeaderTabBar");

  // src/components/HomePanel.js
  function HomeWorkspaceCard({ workspace, sessions, archived, openTabs, t, openTab }) {
    const sessionCount = workspace.sessionIds.filter((id) => sessions.byId[id] !== void 0 && !archived.has(id)).length;
    return h(
      "button",
      {
        type: "button",
        className: "dswt-card",
        title: workspaceTitle(workspace, t),
        onClick: /* @__PURE__ */ __name(() => {
          openTab(workspace.workspaceId);
        }, "onClick")
      },
      h("span", { className: "dswt-cardTitle" }, workspaceTitle(workspace, t)),
      h("span", { className: "dswt-cardPath" }, workspace.path),
      h(
        "span",
        { className: "dswt-cardFooter" },
        h("span", null, t("sessionsCount", { n: sessionCount })),
        openTabs.has(workspace.workspaceId) && h("span", { className: "dswt-badge dswt-badgeOpen" }, t("open"))
      )
    );
  }
  __name(HomeWorkspaceCard, "HomeWorkspaceCard");
  function HomeStart(props) {
    const { renderFactorySlot, openWorkspaceFromHome } = props;
    return renderFactorySlot("conversation.content", {
      variant: "embedded",
      phase: "hero",
      hero: true,
      onWorkspaceSelected: openWorkspaceFromHome
    }, { fallback: null });
  }
  __name(HomeStart, "HomeStart");
  function HomePanel(props) {
    const {
      useWorkspaces,
      useSessions,
      useWorkspaceTabs,
      useDirectoryFlow,
      renderFactorySlot,
      renderSlot,
      SessionProvider,
      t,
      openTab,
      addWorkspace
    } = props;
    const snapshot = useWorkspaces((value) => value);
    const directoryFlowAvailable = useDirectoryFlow((occupied) => occupied);
    const flowAnchorRef = useRef(null);
    const [flowOpen, setFlowOpen] = useState(false);
    const [pickingFolder, setPickingFolder] = useState(false);
    const sessions = useSessions((value) => value);
    const state = useWorkspaceTabs((snapshot2) => snapshot2);
    const [query, setQuery] = useState("");
    const [error, setError] = useState(null);
    const archived = useMemo(() => new Set(snapshot.archivedSessionIds), [snapshot.archivedSessionIds]);
    const openTabs = useMemo(() => new Set(state.openTabs), [state.openTabs]);
    const normalized = query.trim().toLowerCase();
    const items = snapshot.items.filter((item) => {
      if (normalized === "") return true;
      return workspaceTitle(item, t).toLowerCase().includes(normalized) || item.path.toLowerCase().includes(normalized);
    });
    const onAdd = /* @__PURE__ */ __name(() => {
      if (!directoryFlowAvailable) return;
      setError(null);
      setFlowOpen(true);
    }, "onAdd");
    const onPicked = /* @__PURE__ */ __name((path) => {
      setPickingFolder(true);
      Promise.resolve().then(() => addWorkspace(path)).then(() => {
        setFlowOpen(false);
      }).catch(() => {
        setFlowOpen(false);
        setError(t("addWorkspaceFailed"));
      }).finally(() => {
        setPickingFolder(false);
      });
    }, "onPicked");
    return h(
      "div",
      { className: "dswt-home" },
      h("div", { className: "dswt-homeTabs" }, h(TabBar, props)),
      h(
        "div",
        { className: "dswt-homeContent" },
        h(
          "div",
          { className: "dswt-homeTop" },
          h(
            "div",
            { className: "dswt-homeHeading" },
            h("h1", { className: "dswt-homeTitle" }, t("workspaces")),
            h("div", { className: "dswt-homeSubtitle" }, t("homeSubtitle"))
          ),
          h(
            "div",
            { className: "dswt-homeSearch" },
            h(SearchField, { value: query, onChange: setQuery, placeholder: t("searchWorkspaces"), ariaLabel: t("searchWorkspaces") })
          ),
          directoryFlowAvailable && h("button", {
            ref: flowAnchorRef,
            type: "button",
            className: "dswt-primaryButton",
            disabled: pickingFolder,
            onClick: onAdd
          }, h(PlusIcon, { size: 14 }), t("addWorkspace"))
        ),
        directoryFlowAvailable && h(
          react_default.Fragment,
          null,
          renderFactorySlot("directory.browser", {
            open: flowOpen,
            busy: pickingFolder,
            onPicked,
            onCancel: /* @__PURE__ */ __name(() => {
              setFlowOpen(false);
            }, "onCancel"),
            onError: /* @__PURE__ */ __name(() => {
              setFlowOpen(false);
              setError(t("addWorkspaceFailed"));
            }, "onError")
          }, { fallback: null })
        ),
        error !== null && h("div", { className: "dswt-notice dswt-noticeError", role: "alert" }, error),
        snapshot.phase !== "ready" ? h("div", { className: "dswt-empty" }, t("loading")) : snapshot.items.length === 0 ? h("div", { className: "dswt-empty" }, t("noWorkspaces")) : items.length === 0 ? h("div", { className: "dswt-empty" }, t("noWorkspacesMatch")) : h("div", { className: "dswt-cards" }, items.map((workspace) => h(HomeWorkspaceCard, {
          key: workspace.workspaceId,
          workspace,
          sessions,
          archived,
          openTabs,
          t,
          openTab
        }))),
        h(
          "div",
          { className: "dswt-homeStart" },
          SessionProvider !== void 0 && renderSlot !== void 0 ? h(SessionProvider, { session: void 0, empty: /* @__PURE__ */ __name(() => renderSlot("workspace-tabs.home.start", {}), "empty") }) : null
        )
      )
    );
  }
  __name(HomePanel, "HomePanel");

  // src/components/SettingsRows.js
  function SettingsRowText({ title, description, failed, t }) {
    return h(
      "div",
      { className: "dswt-settingsText" },
      h("div", { className: "dswt-settingsTitle" }, title),
      h("div", { className: "dswt-settingsDescription" }, description),
      failed && h("div", { className: "dswt-settingsError", role: "alert" }, t("settings.saveFailed"))
    );
  }
  __name(SettingsRowText, "SettingsRowText");
  function StartupViewRow(props) {
    const { useStartupView, setStartupView, t } = props;
    const value = useStartupView((current) => current) ?? "last";
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);
    const change = useCallback((next) => {
      if (busy || next === value) return;
      setFailed(false);
      setBusy(true);
      Promise.resolve().then(() => setStartupView(next)).then((accepted) => {
        if (!accepted) setFailed(true);
      }, () => {
        setFailed(true);
      }).finally(() => {
        setBusy(false);
      });
    }, [busy, value, setStartupView]);
    const onKeyDown = useCallback((event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      const next = value === "last" ? "home" : "last";
      change(next);
      const group = event.currentTarget.closest(".dswt-segment");
      const buttons = group === null ? [] : Array.from(group.querySelectorAll('[role="radio"]'));
      buttons.find((button) => button.getAttribute("aria-checked") === "true")?.focus();
    }, [change, value]);
    return h(
      "div",
      { className: "dswt-settingsRow" },
      h(SettingsRowText, { title: t("settings.startup.title"), description: t("settings.startup.description"), failed, t }),
      h(
        "div",
        { className: "dswt-segment", role: "radiogroup", "aria-label": t("settings.startup.title") },
        h("button", {
          type: "button",
          role: "radio",
          "aria-checked": value === "last",
          disabled: busy,
          className: cx("dswt-segmentButton", value === "last" && "dswt-segmentButtonActive"),
          onClick: /* @__PURE__ */ __name(() => {
            change("last");
          }, "onClick"),
          onKeyDown
        }, t("settings.startup.last")),
        h("button", {
          type: "button",
          role: "radio",
          "aria-checked": value === "home",
          disabled: busy,
          className: cx("dswt-segmentButton", value === "home" && "dswt-segmentButtonActive"),
          onClick: /* @__PURE__ */ __name(() => {
            change("home");
          }, "onClick"),
          onKeyDown
        }, t("settings.startup.home"))
      )
    );
  }
  __name(StartupViewRow, "StartupViewRow");
  function CompactNewSessionRow(props) {
    const { useCompactNewSession, setCompactNewSession, t } = props;
    const value = useCompactNewSession((current) => current) ?? true;
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);
    const change = useCallback((next) => {
      if (busy || next === value) return;
      setFailed(false);
      setBusy(true);
      Promise.resolve().then(() => setCompactNewSession(next)).then((accepted) => {
        if (!accepted) setFailed(true);
      }, () => {
        setFailed(true);
      }).finally(() => {
        setBusy(false);
      });
    }, [busy, value, setCompactNewSession]);
    return h(
      "div",
      { className: "dswt-settingsRow" },
      h(SettingsRowText, { title: t("settings.compact.title"), description: t("settings.compact.description"), failed, t }),
      h("button", {
        type: "button",
        role: "switch",
        "aria-checked": value,
        "aria-label": t("settings.compact.title"),
        className: "dswt-switch",
        disabled: busy,
        onClick: /* @__PURE__ */ __name(() => {
          change(!value);
        }, "onClick")
      }, h("span", { className: "dswt-switchKnob" }))
    );
  }
  __name(CompactNewSessionRow, "CompactNewSessionRow");

  // src/components/TabSettingsDialog.js
  function useTabDialogLayer(dialogRef, onClose) {
    useEffect(() => {
      const dialog = dialogRef.current;
      if (dialog === null || typeof document === "undefined") return void 0;
      const previous = document.activeElement;
      const focusable = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]';
      const initial = dialog.querySelector("[data-tab-dialog-autofocus]") ?? dialog.querySelector(focusable) ?? dialog;
      if (!dialog.contains(document.activeElement)) initial.focus({ preventScroll: true });
      const onKeyDown = /* @__PURE__ */ __name((event) => {
        if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
        if (event.key === "Escape" && !event.shiftKey) {
          event.preventDefault();
          onClose();
          return;
        }
        if (event.key !== "Tab") return;
        const items = Array.from(dialog.querySelectorAll(focusable)).filter((item) => !item.closest("[inert], [hidden]"));
        if (items.length === 0) {
          event.preventDefault();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          const target = event.shiftKey ? last : first;
          target.focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }, "onKeyDown");
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
      };
    }, [dialogRef, onClose]);
  }
  __name(useTabDialogLayer, "useTabDialogLayer");
  function TabSettingsDialog(props) {
    const { workspace, prefs, t, onClose, setTabIcon, setTabCustomIcon, setTabPinned, setTabShowLabel } = props;
    const dialogRef = useRef(null);
    useTabDialogLayer(dialogRef, onClose);
    const title = workspaceTitle(workspace, t);
    const currentIcon = typeof prefs.icon === "string" && TAB_ICON_SET.has(prefs.icon) ? prefs.icon : null;
    const currentCustomIcon = typeof prefs.customIcon === "string" ? prefs.customIcon : null;
    const pinned = prefs.pinned === true;
    const showLabel = prefs.showLabel === true;
    const previewIcon = tabIconName(workspace, prefs);
    const [customDraft, setCustomDraft] = useState(() => currentCustomIcon ?? "");
    const [customInvalid, setCustomInvalid] = useState(false);
    const [customLoad, setCustomLoad] = useState({ value: null, failed: false });
    const [customLoaded, setCustomLoaded] = useState(null);
    useEffect(() => {
      setCustomDraft(currentCustomIcon ?? "");
      setCustomInvalid(false);
      setCustomLoad({ value: null, failed: false });
      setCustomLoaded(null);
    }, [currentCustomIcon]);
    const customLoadFailed = currentCustomIcon !== null && customLoad.value === currentCustomIcon && customLoad.failed;
    const markCustomLoadFailed = /* @__PURE__ */ __name((value) => {
      setCustomLoad((previous) => previous.value === value && previous.failed ? previous : { value, failed: true });
    }, "markCustomLoadFailed");
    const applyCustomIcon = /* @__PURE__ */ __name(() => {
      const value = customDraft.trim();
      if (value === "") {
        setTabCustomIcon(workspace.workspaceId, void 0);
        setCustomInvalid(false);
        setCustomLoad({ value: null, failed: false });
        return;
      }
      if (normalizeCustomIcon(value) === void 0) {
        setCustomInvalid(true);
        return;
      }
      if (setTabCustomIcon(workspace.workspaceId, value) === false) {
        setCustomInvalid(true);
        return;
      }
      setCustomInvalid(false);
      setCustomLoad({ value: null, failed: false });
    }, "applyCustomIcon");
    const titleId = "dswt-tab-settings-title";
    return h(
      "div",
      { className: "dswt-dialogRoot" },
      h("div", { className: "dswt-dialogMask", "aria-hidden": "true", onClick: onClose }),
      h(
        "div",
        {
          ref: dialogRef,
          className: "dswt-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": titleId,
          tabIndex: -1
        },
        h(
          "div",
          { className: "dswt-dialogHeader" },
          h("h2", { id: titleId, className: "dswt-dialogTitle" }, t("tabSettings.title")),
          h("button", {
            type: "button",
            className: "dswt-dialogClose",
            "aria-label": t("close"),
            title: t("close"),
            onClick: onClose
          }, h(CloseIcon, { size: 14 }))
        ),
        h(
          "div",
          { className: "dswt-dialogBody" },
          h(
            "div",
            { className: "dswt-dialogSubject" },
            h(
              "span",
              { className: "dswt-dialogSubjectIcon" },
              currentCustomIcon !== null ? h(CustomIconImage, {
                value: currentCustomIcon,
                size: 20,
                className: "dswt-previewCustomIcon",
                fallback: h(TabIcon, { name: previewIcon, size: 20 }),
                onError: /* @__PURE__ */ __name(() => {
                  markCustomLoadFailed(currentCustomIcon);
                }, "onError")
              }) : h(TabIcon, { name: previewIcon, size: 20 })
            ),
            h(
              "span",
              { className: "dswt-dialogSubjectText" },
              h("span", { className: "dswt-dialogSubjectTitle" }, title),
              h("span", { className: "dswt-dialogSubjectPath" }, workspace.path)
            )
          ),
          h(
            "div",
            { className: "dswt-dialogSection" },
            h("div", { className: "dswt-dialogLabel" }, t("tabSettings.icon")),
            h(
              "div",
              { className: "dswt-iconGrid", role: "group", "aria-label": t("tabSettings.icon") },
              h("button", {
                type: "button",
                className: cx("dswt-iconChoice", currentIcon === null && currentCustomIcon === null && "dswt-iconChoiceActive"),
                "aria-pressed": currentIcon === null && currentCustomIcon === null,
                "aria-label": t("icon.default"),
                title: t("icon.default"),
                onClick: /* @__PURE__ */ __name(() => {
                  setTabIcon(workspace.workspaceId, void 0);
                }, "onClick")
              }, h(TabIcon, { name: defaultTabIcon(workspace), size: 18 })),
              TAB_ICON_IDS.map((iconId) => h("button", {
                key: iconId,
                type: "button",
                className: cx("dswt-iconChoice", currentIcon === iconId && "dswt-iconChoiceActive"),
                "aria-pressed": currentIcon === iconId,
                "aria-label": iconLabel(iconId, t),
                title: iconLabel(iconId, t),
                onClick: /* @__PURE__ */ __name(() => {
                  setTabIcon(workspace.workspaceId, iconId);
                }, "onClick")
              }, h(TabIcon, { name: iconId, size: 18 })))
            )
          ),
          h(
            "div",
            { className: "dswt-dialogSection" },
            h("div", { className: "dswt-dialogLabel" }, t("tabSettings.customIcon")),
            currentCustomIcon !== null && h(
              "div",
              { className: "dswt-customIconPreview" },
              h(
                "span",
                { className: "dswt-customIconPreviewGlyph" },
                h(CustomIconImage, {
                  value: currentCustomIcon,
                  size: 24,
                  className: "dswt-previewCustomIcon dswt-previewCustomIconLarge",
                  fallback: h(TabIcon, { name: previewIcon, size: 24 }),
                  onError: /* @__PURE__ */ __name(() => {
                    markCustomLoadFailed(currentCustomIcon);
                  }, "onError"),
                  onLoad: /* @__PURE__ */ __name(() => {
                    setCustomLoaded(currentCustomIcon);
                  }, "onLoad")
                })
              ),
              h("span", { className: "dswt-customIconPreviewText" }, currentCustomIcon)
            ),
            h(
              "div",
              { className: "dswt-customIconForm" },
              h("input", {
                className: "dswt-customIconInput",
                type: "text",
                value: customDraft,
                placeholder: t("tabSettings.customIconPlaceholder"),
                "aria-label": t("tabSettings.customIcon"),
                "aria-invalid": customInvalid,
                spellCheck: false,
                autoComplete: "off",
                onChange: /* @__PURE__ */ __name((event) => {
                  setCustomDraft(event.target.value);
                  if (customInvalid) setCustomInvalid(false);
                }, "onChange"),
                onKeyDown: /* @__PURE__ */ __name((event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  applyCustomIcon();
                }, "onKeyDown")
              }),
              h("button", {
                type: "button",
                className: "dswt-primaryButton",
                onClick: applyCustomIcon,
                title: t("tabSettings.applyCustomIcon")
              }, t("tabSettings.applyCustomIcon"))
            ),
            h("div", { className: "dswt-dialogLabel" }, t("tabSettings.customIconHint")),
            customInvalid && h("div", { className: "dswt-settingsError", role: "alert" }, t("tabSettings.customIconInvalid")),
            customLoadFailed && h("div", { className: "dswt-settingsError", role: "alert" }, t("tabSettings.customIconLoadFailed")),
            !customInvalid && currentCustomIcon !== null && customLoaded !== currentCustomIcon && !customLoadFailed && h("div", { className: "dswt-customIconCurrent" }, t("tabSettings.customIconLoading")),
            !customInvalid && !customLoadFailed && currentCustomIcon !== null && h(
              "div",
              { className: "dswt-customIconCurrent", role: "status" },
              h("span", { className: "dswt-customIconCurrentLabel" }, t("tabSettings.customIconCurrent")),
              " ",
              currentCustomIcon
            )
          ),
          h(
            "div",
            { className: "dswt-dialogRows" },
            h(
              "div",
              { className: "dswt-dialogRow" },
              h(
                "div",
                { className: "dswt-dialogRowText" },
                h("div", { className: "dswt-dialogRowTitle" }, t("tabSettings.pin")),
                h("div", { className: "dswt-dialogRowDescription" }, t("tabSettings.pinDescription"))
              ),
              h("button", {
                type: "button",
                role: "switch",
                "aria-checked": pinned,
                "aria-label": t("tabSettings.pin"),
                className: "dswt-switch",
                onClick: /* @__PURE__ */ __name(() => {
                  setTabPinned(workspace.workspaceId, !pinned);
                }, "onClick")
              }, h("span", { className: "dswt-switchKnob" }))
            ),
            pinned && h(
              "div",
              { className: "dswt-dialogRow" },
              h(
                "div",
                { className: "dswt-dialogRowText" },
                h("div", { className: "dswt-dialogRowTitle" }, t("tabSettings.showTitle")),
                h("div", { className: "dswt-dialogRowDescription" }, t("tabSettings.showTitleDescription"))
              ),
              h("button", {
                type: "button",
                role: "switch",
                "aria-checked": showLabel,
                "aria-label": t("tabSettings.showTitle"),
                className: "dswt-switch",
                onClick: /* @__PURE__ */ __name(() => {
                  setTabShowLabel(workspace.workspaceId, !showLabel);
                }, "onClick")
              }, h("span", { className: "dswt-switchKnob" }))
            )
          )
        ),
        h(
          "div",
          { className: "dswt-dialogFooter" },
          h("button", {
            type: "button",
            className: "dswt-primaryButton",
            "data-tab-dialog-autofocus": "true",
            onClick: onClose
          }, t("tabSettings.done"))
        )
      )
    );
  }
  __name(TabSettingsDialog, "TabSettingsDialog");
  function TabDialogHost(props) {
    const {
      useTabDialog,
      useWorkspaceTabs,
      useWorkspaces,
      closeTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel,
      t
    } = props;
    const target = useTabDialog((snapshot) => snapshot);
    const state = useWorkspaceTabs((snapshot) => snapshot);
    const workspaceSnapshot = useWorkspaces((snapshot) => snapshot);
    const workspaceId = target === null || target === void 0 ? null : target.workspaceId;
    const workspace = workspaceId === null ? void 0 : workspaceSnapshot.items.find((item) => item.workspaceId === workspaceId);
    if (workspace === void 0) return null;
    return h(TabSettingsDialog, {
      key: workspaceId,
      workspace,
      prefs: state.tabPrefs[workspaceId] ?? {},
      t,
      onClose: closeTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel
    });
  }
  __name(TabDialogHost, "TabDialogHost");

  // src/components/sidebar/ArchiveConfirmDialog.js
  function useArchiveDialogLayer(dialogRef, onClose) {
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;
    useEffect(() => {
      const dialog = dialogRef.current;
      if (dialog === null || typeof document === "undefined") return void 0;
      const previous = document.activeElement;
      const focusable = 'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]';
      const initial = dialog.querySelector("[data-archive-dialog-autofocus]") ?? dialog.querySelector(focusable) ?? dialog;
      if (!dialog.contains(document.activeElement)) initial.focus({ preventScroll: true });
      const onKeyDown = /* @__PURE__ */ __name((event) => {
        if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
        if (event.key === "Escape" && !event.shiftKey) {
          event.preventDefault();
          onCloseRef.current();
          return;
        }
        if (event.key !== "Tab") return;
        const items = Array.from(dialog.querySelectorAll(focusable)).filter((item) => !item.closest("[inert], [hidden]"));
        if (items.length === 0) {
          event.preventDefault();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }, "onKeyDown");
      document.addEventListener("keydown", onKeyDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
      };
    }, [dialogRef]);
  }
  __name(useArchiveDialogLayer, "useArchiveDialogLayer");
  function activityLine(entry, t) {
    const items = entry.items ?? [];
    const n = items.length;
    const names = items.map((item) => item.label ?? item.id).join(t("archiveListSeparator"));
    switch (entry.kind) {
      case "turn":
        return t("archiveTurn");
      case "subagent":
        return n === 1 ? t("archiveSubagentsOne", { n, names }) : t("archiveSubagentsOther", { n, names });
      case "job":
        return n === 1 ? t("archiveJobsOne", { n, names }) : t("archiveJobsOther", { n, names });
      case "schedule":
        return n === 1 ? t("archiveSchedulesOne", { n, names }) : t("archiveSchedulesOther", { n, names });
      default:
        return n === 1 ? t("archiveOtherOne", { n, kind: entry.kind }) : t("archiveOtherOther", { n, kind: entry.kind });
    }
  }
  __name(activityLine, "activityLine");
  function ArchiveConfirmDialog(props) {
    const { request, t, onClose, onConfirm } = props;
    const dialogRef = useRef(null);
    useArchiveDialogLayer(dialogRef, onClose);
    const [archiving, setArchiving] = useState(false);
    const [error, setError] = useState(null);
    const close = /* @__PURE__ */ __name(() => {
      if (archiving) return;
      onClose();
    }, "close");
    const confirm = /* @__PURE__ */ __name(() => {
      setArchiving(true);
      setError(null);
      Promise.resolve(onConfirm(request.sessionId)).then(() => {
        setArchiving(false);
        onClose();
      }).catch((reason) => {
        setArchiving(false);
        setError(reason instanceof Error ? reason.message : String(reason));
      });
    }, "confirm");
    const titleId = "dswt-archive-dialog-title";
    return h(
      "div",
      { className: "dswt-dialogRoot" },
      h("div", { className: "dswt-dialogMask", "aria-hidden": "true", onClick: close }),
      h(
        "div",
        {
          ref: dialogRef,
          className: "dswt-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": titleId,
          tabIndex: -1
        },
        h(
          "div",
          { className: "dswt-dialogHeader" },
          h("h2", { id: titleId, className: "dswt-dialogTitle" }, t("archiveConfirmTitle")),
          h("button", {
            type: "button",
            className: "dswt-dialogClose",
            "aria-label": t("close"),
            title: t("close"),
            onClick: close
          }, h(CloseIcon, { size: 14 }))
        ),
        h(
          "div",
          { className: "dswt-dialogBody" },
          h("div", { className: "dswt-archiveDesc" }, t("archiveConfirmDesc", { title: request.displayTitle })),
          h("div", { className: "dswt-archiveActivityLabel" }, t("archiveConfirmActivity")),
          h(
            "ul",
            { className: "dswt-archiveActivity", "aria-label": t("archiveConfirmActivity") },
            (request.activity ?? []).map((entry, index) => h("li", { key: `${entry.kind}-${index}` }, activityLine(entry, t)))
          ),
          error !== null && h("div", { className: "dswt-settingsError", role: "alert" }, error)
        ),
        h(
          "div",
          { className: "dswt-dialogFooter" },
          h("button", {
            type: "button",
            className: "dswt-primaryButton",
            "data-archive-dialog-autofocus": "true",
            disabled: archiving,
            onClick: close
          }, t("cancel")),
          h("button", {
            type: "button",
            className: "dswt-primaryButton dswt-dangerButton",
            disabled: archiving,
            onClick: confirm
          }, archiving ? t("archiveConfirmPending") : t("archiveConfirmAction"))
        )
      )
    );
  }
  __name(ArchiveConfirmDialog, "ArchiveConfirmDialog");
  function ArchiveDialogHost(props) {
    const { useArchiveRequest, t, settleArchive, stopAndArchive } = props;
    const request = useArchiveRequest((snapshot) => snapshot);
    if (request === null || request === void 0) return null;
    return h(ArchiveConfirmDialog, {
      key: request.sessionId,
      request,
      t,
      onClose: /* @__PURE__ */ __name(() => {
        settleArchive();
      }, "onClose"),
      onConfirm: /* @__PURE__ */ __name((sessionId) => stopAndArchive(sessionId), "onConfirm")
    });
  }
  __name(ArchiveDialogHost, "ArchiveDialogHost");

  // src/components/sidebar/NewSessionHoc.js
  function NewSessionHoc(props) {
    const { useCompactNewSession } = props;
    const compact = useCompactNewSession((value) => value ?? true);
    return compact ? null : props.children;
  }
  __name(NewSessionHoc, "NewSessionHoc");

  // src/components/sidebar/HomeSidebarContent.js
  function HomeSidebarContent(props) {
    const {
      snapshot,
      state,
      query,
      setQuery,
      inputRef,
      onAddWorkspace,
      busyAdd,
      openTab,
      t,
      directoryFlowAvailable,
      bindScrollerRef
    } = props;
    const normalized = query.trim().toLowerCase();
    const items = snapshot.items.filter((item) => {
      if (normalized === "") return true;
      return workspaceTitle(item, t).toLowerCase().includes(normalized) || item.path.toLowerCase().includes(normalized);
    });
    const openTabs = new Set(state.openTabs);
    return h(
      react_default.Fragment,
      null,
      h(
        "div",
        { className: "dswt-sectionHeader" },
        h("span", { className: "dswt-sectionTitle" }, t("workspaces")),
        directoryFlowAvailable && h("button", {
          type: "button",
          className: "dswt-iconButton",
          "aria-label": t("addWorkspace"),
          title: t("addWorkspace"),
          disabled: busyAdd,
          onClick: onAddWorkspace
        }, h(PlusIcon, { size: 16 }))
      ),
      h(
        "div",
        { className: "dswt-searchRow" },
        h(SearchField, { value: query, onChange: setQuery, placeholder: t("searchWorkspaces"), ariaLabel: t("searchWorkspaces"), inputRef })
      ),
      h(
        "div",
        { ref: bindScrollerRef, className: "dswt-listArea" },
        snapshot.phase !== "ready" ? h("div", { className: "dswt-empty" }, t("loading")) : snapshot.items.length === 0 ? h("div", { className: "dswt-empty" }, t("noWorkspaces")) : items.length === 0 ? h("div", { className: "dswt-empty" }, t("noWorkspacesMatch")) : items.map((item) => h(
          "button",
          {
            key: item.workspaceId,
            type: "button",
            className: "dswt-wsRow",
            onClick: /* @__PURE__ */ __name(() => {
              openTab(item.workspaceId);
            }, "onClick")
          },
          h(
            "span",
            { className: "dswt-wsTitleRow" },
            h("span", { className: "dswt-wsTitle" }, workspaceTitle(item, t)),
            openTabs.has(item.workspaceId) && h("span", { className: "dswt-badge dswt-badgeOpen" }, t("open"))
          ),
          h("span", { className: "dswt-wsPath" }, item.path)
        ))
      )
    );
  }
  __name(HomeSidebarContent, "HomeSidebarContent");

  // src/components/sidebar/SidebarRows.js
  function SessionRow(props) {
    const {
      row,
      archived,
      current,
      pinned,
      statusKind,
      t,
      openSession,
      useSessionAccess,
      archiveSession,
      unarchiveSession,
      pinSession,
      unpinSession,
      onArchivedClick,
      useMenuOpener,
      renderFactorySlot,
      useContextMenu,
      onArchiveSuccess,
      onArchiveFailed,
      onRestoreSuccess,
      onRestoreFailed,
      onPinFailed
    } = props;
    const title = row.blank ? t("newSession") : row.title || t("untitled");
    const target = row.blank ? void 0 : {
      kind: "session",
      value: { sessionId: row.id, displayTitle: row.title ?? "" }
    };
    const menuOpener = useId();
    const useMenu = useMenuOpener ?? (() => false);
    const menuOpen = useMenu((opener) => opener === menuOpener);
    const useMenuBindings = useContextMenu ?? (() => void 0);
    const menuBindings = useMenuBindings();
    const canArchive = useSessionAccess(row.id, archived ? "workspace/unarchiveSession" : "workspace/archiveSession");
    const canPinAccess = useSessionAccess(row.id, pinned ? "workspace/unpinSession" : "workspace/pinSession");
    const canPin = !archived && canPinAccess;
    const open = /* @__PURE__ */ __name(() => {
      if (archived) onArchivedClick();
      else openSession(row.id);
    }, "open");
    const triggerProps = target !== void 0 && menuBindings !== void 0 ? menuBindings.getTriggerProps(target, {
      onKeyDown: /* @__PURE__ */ __name((event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        open();
      }, "onKeyDown")
    }, menuOpener) : {
      onKeyDown: /* @__PURE__ */ __name((event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        open();
      }, "onKeyDown")
    };
    return h(
      "div",
      {
        className: cx("dswt-row", current && !archived && "dswt-rowSelected", archived && "dswt-rowArchived", menuOpen && "dswt-rowMenuOpen"),
        role: "treeitem",
        "data-row-key": `session:${row.id}`,
        "aria-selected": current && !archived,
        "aria-description": archived ? t("archivedNotice") : void 0,
        tabIndex: 0,
        title,
        onClick: open,
        ...triggerProps
      },
      h(
        "span",
        { className: "dswt-rowSlot" },
        !archived && !row.blank ? h(TabStatusMarker, { kind: statusKind, t }) : null
      ),
      h("span", { className: "dswt-rowTitle" }, title),
      !row.blank && h(
        "span",
        { className: "dswt-rowResting" },
        h("span", { className: "dswt-rowTime" }, relativeTimeLabel(row.updatedAt, t)),
        pinned && !archived && h(
          "span",
          { className: "dswt-pinIndicator", role: "img", "aria-label": t("rowPinned"), title: t("rowPinned") },
          h(RowPinIcon, { size: 14, filled: true })
        )
      ),
      !row.blank && h(
        "span",
        { className: "dswt-rowActions", onClick: /* @__PURE__ */ __name((event) => {
          event.stopPropagation();
        }, "onClick") },
        typeof renderFactorySlot === "function" && h(
          "span",
          null,
          renderFactorySlot("contextMenu.button", {
            target,
            label: t("sessionActions", { name: title }),
            size: "row",
            opener: menuOpener
          })
        ),
        h(
          "span",
          { className: "dswt-rowQuickActions" },
          canArchive && h("button", {
            type: "button",
            className: "dswt-rowIconButton",
            "aria-label": archived ? t("menuUnarchiveSession") : t("menuArchiveSession"),
            title: archived ? t("actionsUnarchive") : t("actionsArchive"),
            onClick: /* @__PURE__ */ __name(() => {
              if (archived) {
                Promise.resolve(unarchiveSession(row.id)).then(() => {
                  onRestoreSuccess();
                }).catch(() => {
                  onRestoreFailed();
                });
                return;
              }
              Promise.resolve(archiveSession(row.id)).then((result) => {
                if (result !== "refused") onArchiveSuccess();
              }).catch(() => {
                onArchiveFailed();
              });
            }, "onClick")
          }, h(archived ? RowUnarchiveIcon : RowArchiveIcon, { size: 14 })),
          canPin && h("button", {
            type: "button",
            className: cx("dswt-rowIconButton", pinned && "dswt-pinAction"),
            "aria-label": pinned ? t("menuUnpinSession") : t("menuPinSession"),
            title: pinned ? t("actionsUnpin") : t("actionsPin"),
            onClick: /* @__PURE__ */ __name(() => {
              const action = pinned ? unpinSession : pinSession;
              Promise.resolve(action(row.id)).catch(() => {
                onPinFailed(pinned);
              });
            }, "onClick")
          }, h(RowPinIcon, { size: 14, filled: pinned }))
        )
      )
    );
  }
  __name(SessionRow, "SessionRow");
  function SearchBoxRow(props) {
    const {
      query,
      setQuery,
      placeholder,
      ariaLabel,
      inputRef,
      archived,
      showArchived,
      onToggleArchived,
      t
    } = props;
    return h(
      "div",
      { className: "dswt-searchRow" },
      h(SearchField, { value: query, onChange: setQuery, placeholder, ariaLabel, inputRef }),
      archived && h("button", {
        type: "button",
        className: "dswt-iconButton",
        "aria-label": showArchived ? t("hideArchived") : t("showArchived"),
        "aria-pressed": showArchived,
        title: showArchived ? t("hideArchived") : t("showArchived"),
        onClick: onToggleArchived
      }, h(ArchiveIcon, { size: 16 }))
    );
  }
  __name(SearchBoxRow, "SearchBoxRow");

  // src/components/sidebar/WorkspaceSidebarContent.js
  function WorkspaceSidebarContent(props) {
    const {
      workspace,
      sessions,
      snapshot,
      query,
      setQuery,
      inputRef,
      showArchived,
      setShowArchived,
      current,
      t,
      openSession,
      unarchiveSession,
      archiveSession,
      pinSession,
      unpinSession,
      useSessionAccess,
      useSessionStatus,
      selectHome,
      setNotice,
      bindScrollerRef,
      useMenuOpener,
      renderFactorySlot,
      useContextMenu
    } = props;
    const statuses = useSessionStatus((snapshot2) => snapshot2);
    const archived = useMemo(() => new Set(snapshot.archivedSessionIds), [snapshot.archivedSessionIds]);
    const pinnedIndex = useMemo(() => {
      const map = /* @__PURE__ */ new Map();
      snapshot.pinnedSessionIds.forEach((id, index) => map.set(id, index));
      return map;
    }, [snapshot.pinnedSessionIds]);
    const orderIndex = useMemo(() => {
      const map = /* @__PURE__ */ new Map();
      workspace.sessionIds.forEach((id, index) => map.set(id, index));
      return map;
    }, [workspace.sessionIds]);
    const normalized = query.trim().toLowerCase();
    const candidates = workspace.sessionIds.map((id) => sessions.byId[id]).filter((row) => row !== void 0).filter((row) => !row.blank || row.id === current);
    const visible = candidates.filter((row) => showArchived || !archived.has(row.id)).filter((row) => {
      if (normalized === "") return true;
      const title = row.title || t("untitled");
      return title.toLowerCase().includes(normalized) || row.id.toLowerCase().includes(normalized);
    }).sort((left, right) => {
      const leftPinned = pinnedIndex.get(left.id);
      const rightPinned = pinnedIndex.get(right.id);
      if (leftPinned !== void 0 && rightPinned !== void 0) return leftPinned - rightPinned;
      if (leftPinned !== void 0) return -1;
      if (rightPinned !== void 0) return 1;
      return (orderIndex.get(left.id) ?? 0) - (orderIndex.get(right.id) ?? 0);
    });
    const archivedCount = candidates.filter((row) => archived.has(row.id)).length;
    const visibleCandidates = candidates.filter((row) => showArchived || !archived.has(row.id));
    return h(
      react_default.Fragment,
      null,
      h(
        "div",
        { className: "dswt-sectionHeader", "data-sidebar-workspace-header": "" },
        h("button", {
          type: "button",
          className: "dswt-iconButton",
          "aria-label": t("home"),
          title: t("home"),
          onClick: /* @__PURE__ */ __name(() => {
            selectHome();
          }, "onClick")
        }, h(HomeIcon, { size: 16 })),
        h("span", { className: "dswt-sectionTitle" }, workspaceTitle(workspace, t))
      ),
      h(SearchBoxRow, {
        query,
        setQuery,
        placeholder: t("searchSessions"),
        ariaLabel: t("searchSessions"),
        inputRef,
        archived: archivedCount > 0,
        showArchived,
        onToggleArchived: /* @__PURE__ */ __name(() => {
          setShowArchived((value) => !value);
        }, "onToggleArchived"),
        t
      }),
      h(
        "div",
        { ref: bindScrollerRef, className: "dswt-listArea", role: "tree", "aria-label": t("sessions"), "data-sidebar-list-area": "" },
        candidates.length === 0 ? h("div", { className: "dswt-empty" }, t("noSessions")) : visibleCandidates.length === 0 && archivedCount > 0 && !showArchived ? h("div", { className: "dswt-empty" }, t("archivedHidden", { n: archivedCount })) : visible.length === 0 ? h("div", { className: "dswt-empty" }, t("noSessionsMatch")) : visible.map((row) => h(SessionRow, {
          key: row.id,
          row,
          archived: archived.has(row.id),
          current: row.id === current,
          pinned: pinnedIndex.has(row.id),
          statusKind: sessionRowStatus(row.id, statuses),
          t,
          openSession,
          useSessionAccess,
          archiveSession,
          unarchiveSession,
          pinSession,
          unpinSession,
          onArchivedClick: /* @__PURE__ */ __name(() => {
            setNotice(t("archivedNotice"));
          }, "onArchivedClick"),
          onArchiveSuccess: /* @__PURE__ */ __name(() => {
            setNotice(t("archiveDone"));
          }, "onArchiveSuccess"),
          onArchiveFailed: /* @__PURE__ */ __name(() => {
            setNotice({ text: t("archiveFailed"), tone: "error" });
          }, "onArchiveFailed"),
          onRestoreSuccess: /* @__PURE__ */ __name(() => {
            setNotice(t("restoreDone"));
          }, "onRestoreSuccess"),
          onRestoreFailed: /* @__PURE__ */ __name(() => {
            setNotice({ text: t("restoreFailed"), tone: "error" });
          }, "onRestoreFailed"),
          onPinFailed: /* @__PURE__ */ __name((wasPinned) => {
            setNotice({ text: wasPinned ? t("unpinFailed") : t("pinFailed"), tone: "error" });
          }, "onPinFailed"),
          useMenuOpener,
          renderFactorySlot,
          useContextMenu
        }))
      )
    );
  }
  __name(WorkspaceSidebarContent, "WorkspaceSidebarContent");

  // src/components/sidebar/SidebarBrowser.js
  function SidebarBrowser(props) {
    const {
      wide,
      expandSidebar,
      useWorkspaceTabs,
      useCompactNewSession,
      useWorkspaces,
      useSessions,
      useSessionStatus,
      usePanelInfo,
      useRemoteAccess,
      useDirectoryFlow,
      useSectionScroller,
      renderFactorySlot,
      t,
      openTab,
      selectHome,
      openSession,
      startNewSession,
      addWorkspace,
      unarchiveSession,
      archiveSession,
      pinSession,
      unpinSession,
      useContextMenuOpener,
      useContextMenu
    } = props;
    const state = useWorkspaceTabs((snapshot2) => snapshot2);
    const snapshot = useWorkspaces((value) => value);
    const sessions = useSessions((value) => value);
    const panelId = usePanelInfo((info) => info.activePanelId);
    const compact = useCompactNewSession((value) => value ?? true);
    const canCreate = useRemoteAccess("session/create");
    const directoryFlowAvailable = useDirectoryFlow((occupied) => occupied);
    const scroller = useSectionScroller();
    const [query, setQuery] = useState("");
    const [showArchived, setShowArchived] = useState(false);
    const [notice, setNoticeState] = useState(null);
    const [error, setError] = useState(null);
    const [flowOpen, setFlowOpen] = useState(false);
    const [pickingFolder, setPickingFolder] = useState(false);
    const [searchRequested, setSearchRequested] = useState(false);
    const inputRef = useRef(null);
    const activeTab = panelId === HOME_PANEL_ID ? "home" : state.activeTab ?? "home";
    const activeWorkspace = activeTab === "home" ? void 0 : snapshot.items.find((item) => item.workspaceId === activeTab);
    const mode = activeWorkspace === void 0 ? "home" : "workspace";
    const current = currentSessionId(sessions);
    useEffect(() => {
      setQuery("");
      setShowArchived(false);
      setNotice(null);
      setError(null);
      setFlowOpen(false);
      setPickingFolder(false);
    }, [mode, activeWorkspace?.workspaceId]);
    useEffect(() => {
      if (!wide || !searchRequested) return;
      setSearchRequested(false);
      inputRef.current?.focus();
    }, [wide, searchRequested]);
    const setNotice = useCallback((value) => {
      setNoticeState(value === null || value === void 0 ? null : typeof value === "string" ? { text: value, tone: "status" } : value);
    }, []);
    useEffect(() => {
      if (notice === null) return;
      const timer = setTimeout(() => {
        setNoticeState(null);
      }, 5e3);
      return () => {
        clearTimeout(timer);
      };
    }, [notice]);
    const onAddWorkspace = useCallback(() => {
      if (pickingFolder || !directoryFlowAvailable) return;
      setError(null);
      setFlowOpen(true);
    }, [directoryFlowAvailable, pickingFolder]);
    const onPicked = useCallback((path) => {
      setPickingFolder(true);
      Promise.resolve().then(() => addWorkspace(path)).then(() => {
        setFlowOpen(false);
      }).catch(() => {
        setFlowOpen(false);
        setError(t("addWorkspaceFailed"));
      }).finally(() => {
        setPickingFolder(false);
      });
    }, [addWorkspace, t]);
    if (!wide) {
      return h(
        "div",
        { className: "dswt-sidebar dswt-rail" },
        compact && canCreate && h("button", {
          type: "button",
          className: "dswt-railButton",
          "aria-label": t("newSession"),
          title: t("newSession"),
          onClick: /* @__PURE__ */ __name(() => {
            startNewSession(mode === "workspace" ? activeWorkspace.workspaceId : void 0);
          }, "onClick")
        }, h(PlusIcon, { size: 18 })),
        h("button", {
          type: "button",
          className: "dswt-railButton",
          "aria-label": t("home"),
          title: t("home"),
          onClick: /* @__PURE__ */ __name(() => {
            selectHome();
          }, "onClick")
        }, h(HomeIcon, { size: 18 })),
        h("button", {
          type: "button",
          className: "dswt-railButton",
          "aria-label": t("search"),
          title: t("search"),
          onClick: /* @__PURE__ */ __name(() => {
            setSearchRequested(true);
            expandSidebar?.();
          }, "onClick")
        }, h(SearchIcon, { size: 18 })),
        mode === "home" && directoryFlowAvailable && h("button", {
          type: "button",
          className: "dswt-railButton",
          "aria-label": t("addWorkspace"),
          title: t("addWorkspace"),
          disabled: pickingFolder,
          onClick: onAddWorkspace
        }, h(PlusIcon, { size: 18 })),
        directoryFlowAvailable && renderFactorySlot("directory.browser", {
          open: flowOpen,
          busy: pickingFolder,
          onPicked,
          onCancel: /* @__PURE__ */ __name(() => {
            setFlowOpen(false);
          }, "onCancel"),
          onError: /* @__PURE__ */ __name(() => {
            setFlowOpen(false);
            setError(t("addWorkspaceFailed"));
          }, "onError")
        }, { fallback: null })
      );
    }
    return h(
      "div",
      { className: "dswt-sidebar" },
      compact && canCreate && h("button", {
        type: "button",
        className: "dswt-newSession",
        title: t("newSession"),
        onClick: /* @__PURE__ */ __name(() => {
          startNewSession(mode === "workspace" ? activeWorkspace.workspaceId : void 0);
        }, "onClick")
      }, h(PlusIcon, { size: 14 }), h("span", { className: "dswt-newSessionLabel" }, t("newSession"))),
      error !== null && h("div", { className: "dswt-notice dswt-noticeError", role: "alert" }, error),
      notice !== null && h("div", {
        className: cx("dswt-notice", notice.tone === "error" && "dswt-noticeError"),
        role: notice.tone === "error" ? "alert" : "status"
      }, notice.text),
      directoryFlowAvailable && renderFactorySlot("directory.browser", {
        open: flowOpen,
        busy: pickingFolder,
        onPicked,
        onCancel: /* @__PURE__ */ __name(() => {
          setFlowOpen(false);
        }, "onCancel"),
        onError: /* @__PURE__ */ __name(() => {
          setFlowOpen(false);
          setError(t("addWorkspaceFailed"));
        }, "onError")
      }, { fallback: null }),
      mode === "home" ? h(HomeSidebarContent, {
        snapshot,
        state,
        query,
        setQuery,
        inputRef,
        onAddWorkspace,
        busyAdd: pickingFolder,
        openTab,
        t,
        directoryFlowAvailable,
        bindScrollerRef: scroller.bindScrollerRef
      }) : h(WorkspaceSidebarContent, {
        workspace: activeWorkspace,
        sessions,
        snapshot,
        query,
        setQuery,
        inputRef,
        showArchived,
        setShowArchived,
        current,
        t,
        openSession,
        unarchiveSession,
        archiveSession,
        pinSession,
        unpinSession,
        useSessionAccess: props.useSessionAccess,
        useSessionStatus,
        selectHome,
        setNotice,
        bindScrollerRef: scroller.bindScrollerRef,
        useMenuOpener: useContextMenuOpener,
        renderFactorySlot,
        useContextMenu
      })
    );
  }
  __name(SidebarBrowser, "SidebarBrowser");

  // src/plugin/register.js
  function registerUi(ctx, {
    store,
    dialogStore,
    compactRef,
    startupRef,
    t,
    showHomePanel,
    setHomePanelReady,
    isBootstrapped,
    openWorkspaceTab,
    closeTab,
    moveTab,
    moveTabBy,
    openTabSettings,
    closeTabSettings,
    setTabIcon,
    setTabCustomIcon,
    setTabPinned,
    setTabShowLabel,
    selectHome,
    openSession,
    startNewSession,
    openWorkspaceFromHome,
    addWorkspace,
    unarchiveSession,
    archiveSession,
    pinSession,
    unpinSession,
    archiveRequest,
    settleArchive,
    stopAndArchive
  }) {
    let openerSource = null;
    let detachOpener = /* @__PURE__ */ __name(() => {
    }, "detachOpener");
    const openerListeners = /* @__PURE__ */ new Set();
    const menuOpenerSource = {
      getSnapshot: /* @__PURE__ */ __name(() => openerSource?.getSnapshot() ?? null, "getSnapshot"),
      subscribe: /* @__PURE__ */ __name((listener) => {
        openerListeners.add(listener);
        return () => {
          openerListeners.delete(listener);
        };
      }, "subscribe")
    };
    const directoryFlowSource = {
      getSnapshot: /* @__PURE__ */ __name(() => ctx.slots.snapshot("factory:directory.browser").length > 0 && ctx.slots.entries("sidebar.workspaces.directoryFlow").length > 0, "getSnapshot"),
      subscribe: /* @__PURE__ */ __name((listener) => {
        const disposeSlot = ctx.slots.subscribe("sidebar.workspaces.directoryFlow", listener);
        const disposeFactory = typeof ctx.slots.subscribeFactory === "function" ? ctx.slots.subscribeFactory("directory.browser", listener) : () => {
        };
        return () => {
          disposeSlot();
          disposeFactory();
        };
      }, "subscribe")
    };
    const uiInjected = /* @__PURE__ */ __name(() => ({
      hooks: {
        workspaceTabs: store,
        tabDialog: dialogStore,
        compactNewSession: compactRef,
        directoryFlow: directoryFlowSource,
        contextMenuOpener: menuOpenerSource
      },
      openTab: openWorkspaceTab,
      closeTab,
      moveTab,
      moveTabBy,
      openTabSettings,
      closeTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel,
      selectHome,
      openSession,
      startNewSession,
      openWorkspaceFromHome,
      addWorkspace,
      unarchiveSession,
      archiveSession,
      pinSession,
      unpinSession
    }), "uiInjected");
    ctx.slots.inject("conversation.header.leading", () => ctx.slots.register({
      name: "conversation.header.leading",
      locale: NS,
      inject: uiInjected
    }, HeaderTabBar));
    ctx.slots.inject("main", () => {
      const dispose = ctx.slots.register({
        name: "main",
        key: HOME_PANEL_ID,
        locale: NS,
        inject: uiInjected,
        children: {
          "workspace-tabs.home.start": { kind: "single", scope: "session-maybe" }
        }
      }, HomePanel);
      setHomePanelReady(true);
      if (isBootstrapped() && store.getSnapshot().activeTab === "home") showHomePanel();
      return () => {
        setHomePanelReady(false);
        dispose();
      };
    });
    ctx.slots.inject("workspace-tabs.home.start", () => ctx.slots.register({
      name: "workspace-tabs.home.start",
      locale: NS,
      inject: uiInjected
    }, HomeStart));
    ctx.slots.inject("sidebar.workspaces", () => ctx.slots.register({
      name: "sidebar.workspaces",
      priority: -1,
      locale: NS,
      inject: uiInjected
    }, SidebarBrowser));
    ctx.slots.inject("sidebar.session.action", () => ctx.slots.register({
      name: "sidebar.session.action",
      id: "workspace-tabs-new-session",
      order: 0,
      inject: /* @__PURE__ */ __name(() => ({ hooks: { compactNewSession: compactRef } }), "inject")
    }, NewSessionHoc));
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: "workspace-tabs-tab-dialog",
      order: 100,
      locale: NS,
      inject: uiInjected
    }, TabDialogHost));
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: "workspace-tabs-session-archive",
      order: 101,
      locale: NS,
      inject: /* @__PURE__ */ __name(() => ({
        hooks: { archiveRequest },
        settleArchive,
        stopAndArchive
      }), "inject")
    }, ArchiveDialogHost));
    ctx.inject(["contextMenus"], (scope) => {
      scope.effect(() => {
        detachOpener();
        const opener = scope.contextMenus.opener;
        if (opener !== void 0 && typeof opener.subscribe === "function") {
          openerSource = opener;
          detachOpener = opener.subscribe(() => {
            for (const listener of [...openerListeners]) listener();
          });
        } else {
          openerSource = null;
        }
        return () => {
          detachOpener();
          detachOpener = /* @__PURE__ */ __name(() => {
          }, "detachOpener");
          openerSource = null;
          for (const listener of [...openerListeners]) listener();
        };
      }, "workspace-tabs: context menu opener");
      scope.effect(() => scope.contextMenus.register({
        id: "workspace-tabs-tab",
        target: "workspaceTab",
        order: 0,
        observe: /* @__PURE__ */ __name(() => [store], "observe"),
        resolve: /* @__PURE__ */ __name((target) => {
          const workspaceId = target !== null && typeof target === "object" ? target.workspaceId : void 0;
          if (typeof workspaceId !== "string" || !store.getSnapshot().openTabs.includes(workspaceId)) return [];
          const pref = store.getSnapshot().tabPrefs[workspaceId] ?? {};
          const pinned = pref.pinned === true;
          const actions = [
            {
              id: "settings",
              label: t("tabSettings.open"),
              run: /* @__PURE__ */ __name(() => {
                openTabSettings(workspaceId);
              }, "run")
            },
            {
              id: "pin",
              label: pinned ? t("tabSettings.unpin") : t("tabSettings.pin"),
              run: /* @__PURE__ */ __name(() => {
                setTabPinned(workspaceId, !pinned);
              }, "run")
            },
            ...pinned ? [{
              id: "show-title",
              label: pref.showLabel === true ? t("tabMenu.hideTitle") : t("tabMenu.showTitle"),
              run: /* @__PURE__ */ __name(() => {
                setTabShowLabel(workspaceId, pref.showLabel !== true);
              }, "run")
            }] : [],
            {
              id: "close",
              label: t("tabMenu.close"),
              separatorBefore: true,
              run: /* @__PURE__ */ __name(() => {
                closeTab(workspaceId);
              }, "run")
            }
          ];
          return actions;
        }, "resolve")
      }), "workspace-tabs: tab context menu");
    });
    ctx.inject(["configForms"], (scope) => {
      const form = scope.configForms.get(SETTINGS_NS);
      scope.effect(() => scope.configForms.whileServed([SETTINGS_NS], () => scope.slots.inject("settings.general.item", function* () {
        yield scope.slots.register({
          name: "settings.general.item",
          id: "workspace-tabs-startup",
          order: 20,
          locale: NS,
          inject: /* @__PURE__ */ __name(() => ({
            hooks: { startupView: startupRef },
            setStartupView: /* @__PURE__ */ __name((value) => form.set("startupView", value), "setStartupView")
          }), "inject")
        }, StartupViewRow);
        yield scope.slots.register({
          name: "settings.general.item",
          id: "workspace-tabs-compact-new-session",
          order: 21,
          locale: NS,
          inject: /* @__PURE__ */ __name(() => ({
            hooks: { compactNewSession: compactRef },
            setCompactNewSession: /* @__PURE__ */ __name((value) => form.set("compactNewSession", value), "setCompactNewSession")
          }), "inject")
        }, CompactNewSessionRow);
      })), "workspace-tabs: settings rows");
    });
  }
  __name(registerUi, "registerUi");

  // src/plugin/tab-actions.js
  function createTabActions({ store, dialogStore, setState }) {
    const closeTabSettings = /* @__PURE__ */ __name(() => {
      if (dialogStore.getSnapshot().workspaceId !== null) dialogStore.set({ workspaceId: null });
    }, "closeTabSettings");
    const openTabSettings = /* @__PURE__ */ __name((workspaceId) => {
      if (!store.getSnapshot().openTabs.includes(workspaceId)) return;
      if (dialogStore.getSnapshot().workspaceId !== workspaceId) dialogStore.set({ workspaceId });
    }, "openTabSettings");
    const insertTab = /* @__PURE__ */ __name((openTabs, workspaceId, tabPrefs, atGroupBoundary = false) => {
      if (openTabs.includes(workspaceId)) return openTabs;
      const tabs = [...openTabs];
      const pinned = tabPrefs[workspaceId]?.pinned === true;
      if (pinned || atGroupBoundary) {
        const firstUnpinned = tabs.findIndex((id) => tabPrefs[id]?.pinned !== true);
        tabs.splice(firstUnpinned < 0 ? tabs.length : firstUnpinned, 0, workspaceId);
        return tabs;
      }
      tabs.push(workspaceId);
      return tabs;
    }, "insertTab");
    const setTabPrefs = /* @__PURE__ */ __name((workspaceId, patch, reorder) => {
      const current = store.getSnapshot();
      const merged = { ...current.tabPrefs[workspaceId] ?? {}, ...patch };
      if (typeof merged.pinned !== "boolean") delete merged.pinned;
      if (typeof merged.showLabel !== "boolean") delete merged.showLabel;
      if (typeof merged.icon !== "string" || merged.icon === "") delete merged.icon;
      if (typeof merged.customIcon !== "string" || merged.customIcon === "") delete merged.customIcon;
      const tabPrefs = { ...current.tabPrefs };
      if (Object.keys(merged).length === 0) delete tabPrefs[workspaceId];
      else tabPrefs[workspaceId] = merged;
      let openTabs = current.openTabs;
      if (reorder && openTabs.includes(workspaceId)) {
        openTabs = insertTab(openTabs.filter((id) => id !== workspaceId), workspaceId, tabPrefs, true);
      }
      setState({ tabPrefs, openTabs });
    }, "setTabPrefs");
    const setTabIcon = /* @__PURE__ */ __name((workspaceId, icon) => {
      if (icon !== void 0 && !TAB_ICON_SET.has(icon)) return;
      setTabPrefs(workspaceId, { icon, customIcon: void 0 }, false);
    }, "setTabIcon");
    const setTabCustomIcon = /* @__PURE__ */ __name((workspaceId, value) => {
      const current = store.getSnapshot();
      if (!current.openTabs.includes(workspaceId)) return false;
      if (value === void 0) {
        setTabPrefs(workspaceId, { customIcon: void 0 }, false);
        return true;
      }
      const customIcon = normalizeCustomIcon(value);
      if (customIcon === void 0) return false;
      setTabPrefs(workspaceId, { customIcon, icon: void 0 }, false);
      return true;
    }, "setTabCustomIcon");
    const setTabPinned = /* @__PURE__ */ __name((workspaceId, pinned) => {
      const current = store.getSnapshot();
      if (!current.openTabs.includes(workspaceId)) return;
      if (current.tabPrefs[workspaceId]?.pinned === true === pinned) return;
      setTabPrefs(workspaceId, { pinned: pinned === true }, true);
    }, "setTabPinned");
    const setTabShowLabel = /* @__PURE__ */ __name((workspaceId, showLabel) => {
      const current = store.getSnapshot();
      if (!current.openTabs.includes(workspaceId)) return;
      if (current.tabPrefs[workspaceId]?.showLabel === true === showLabel) return;
      setTabPrefs(workspaceId, { showLabel: showLabel === true }, false);
    }, "setTabShowLabel");
    const moveTab = /* @__PURE__ */ __name((dragId, targetId, position) => {
      if (dragId === targetId) return;
      const current = store.getSnapshot();
      if (!current.openTabs.includes(dragId) || !current.openTabs.includes(targetId)) return;
      const pinned = /* @__PURE__ */ __name((id) => current.tabPrefs[id]?.pinned === true, "pinned");
      if (pinned(dragId) !== pinned(targetId)) return;
      const tabs = current.openTabs.filter((id) => id !== dragId);
      const targetIndex = tabs.indexOf(targetId);
      if (targetIndex < 0) return;
      tabs.splice(targetIndex + (position === "after" ? 1 : 0), 0, dragId);
      setState({ openTabs: normalizeTabOrder(tabs, current.tabPrefs) });
    }, "moveTab");
    const moveTabBy = /* @__PURE__ */ __name((workspaceId, step) => {
      const current = store.getSnapshot();
      const index = current.openTabs.indexOf(workspaceId);
      if (index < 0) return;
      const pinned = /* @__PURE__ */ __name((id) => current.tabPrefs[id]?.pinned === true, "pinned");
      const direction = step > 0 ? 1 : -1;
      const targetId = current.openTabs[index + direction];
      if (targetId === void 0 || pinned(targetId) !== pinned(workspaceId)) return;
      moveTab(workspaceId, targetId, direction > 0 ? "after" : "before");
    }, "moveTabBy");
    return {
      insertTab,
      closeTabSettings,
      openTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel,
      moveTab,
      moveTabBy
    };
  }
  __name(createTabActions, "createTabActions");

  // src/plugin/workspace-sync.js
  function createWorkspaceSync({
    ctx,
    store,
    dialogStore,
    setState,
    closeTabSettings,
    startupRef,
    showHomePanel,
    openWorkspaceTab,
    setActiveWorkspace
  }) {
    const getWorkspaces = /* @__PURE__ */ __name(() => ctx.workspaces.list.getSnapshot(), "getWorkspaces");
    const getSessions = /* @__PURE__ */ __name(() => ctx.sessions.list.getSnapshot(), "getSessions");
    const recordCurrent = /* @__PURE__ */ __name((workspaces, sessions, current) => {
      if (current === void 0) return;
      const workspace = findWorkspace(workspaces, current);
      if (workspace === void 0) return;
      const state = store.getSnapshot();
      if (state.lastSession[workspace.workspaceId] === current) return;
      setState({ lastSession: { ...state.lastSession, [workspace.workspaceId]: current } });
    }, "recordCurrent");
    let bootstrapped = false;
    let bootTimer = null;
    let lastSeenCurrent;
    const reconcileWorkspaces = /* @__PURE__ */ __name((workspaces) => {
      const ids = new Set(workspaces.items.map((item) => item.workspaceId));
      const current = store.getSnapshot();
      const tabPrefs = {};
      for (const [workspaceId, pref] of Object.entries(current.tabPrefs)) {
        if (ids.has(workspaceId)) tabPrefs[workspaceId] = pref;
      }
      for (const workspace of workspaces.items) {
        if (!isDefaultWorkspace(workspace)) continue;
        const pref = { ...tabPrefs[workspace.workspaceId] ?? {} };
        let changed = false;
        if (typeof pref.pinned !== "boolean") {
          pref.pinned = true;
          changed = true;
        }
        if (typeof pref.showLabel !== "boolean") {
          pref.showLabel = true;
          changed = true;
        }
        if (changed) tabPrefs[workspace.workspaceId] = pref;
      }
      const openTabs = normalizeTabOrder(current.openTabs.filter((id) => ids.has(id)), tabPrefs);
      const lastSession = {};
      for (const [workspaceId, sessionId] of Object.entries(current.lastSession)) {
        if (ids.has(workspaceId)) lastSession[workspaceId] = sessionId;
      }
      const dialog = dialogStore.getSnapshot();
      if (dialog.workspaceId !== null && !ids.has(dialog.workspaceId)) closeTabSettings();
      let activeTab = current.activeTab;
      const activeRemoved = activeTab !== null && activeTab !== "home" && !ids.has(activeTab);
      if (activeRemoved) activeTab = "home";
      setState({ openTabs, lastSession, activeTab, tabPrefs });
      return activeRemoved;
    }, "reconcileWorkspaces");
    const bootstrap = /* @__PURE__ */ __name((workspaces, sessions, current) => {
      if (bootstrapped) return;
      bootstrapped = true;
      if (bootTimer !== null) {
        clearTimeout(bootTimer);
        bootTimer = null;
      }
      const startup = startupRef.getSnapshot() ?? "last";
      const saved = store.getSnapshot();
      if (startup === "home") {
        lastSeenCurrent = current;
        recordCurrent(workspaces, sessions, current);
        setState({ activeTab: "home" });
        showHomePanel();
        return;
      }
      if (saved.activeTab === "home") {
        lastSeenCurrent = current;
        recordCurrent(workspaces, sessions, current);
        setState({ activeTab: "home" });
        showHomePanel();
        return;
      }
      if (saved.activeTab !== null && workspaces.items.some((item) => item.workspaceId === saved.activeTab)) {
        lastSeenCurrent = current;
        openWorkspaceTab(saved.activeTab);
        return;
      }
      if (current !== void 0) {
        const workspace = findWorkspace(workspaces, current);
        if (workspace !== void 0) {
          lastSeenCurrent = current;
          setActiveWorkspace(workspace.workspaceId);
          recordCurrent(workspaces, sessions, current);
          return;
        }
      }
      lastSeenCurrent = current;
      setState({ activeTab: "home" });
      showHomePanel();
    }, "bootstrap");
    const maybeBootstrap = /* @__PURE__ */ __name(() => {
      if (bootstrapped) return;
      const workspaces = getWorkspaces();
      const sessions = getSessions();
      if (workspaces.phase !== "ready" || sessions.phase !== "ready") return;
      const current = currentSessionId(sessions);
      if (current !== void 0) {
        bootstrap(workspaces, sessions, current);
        return;
      }
      if (bootTimer === null) {
        bootTimer = setTimeout(() => {
          bootTimer = null;
          if (bootstrapped) return;
          const latest = getSessions();
          bootstrap(getWorkspaces(), latest, currentSessionId(latest));
        }, 3e3);
      }
    }, "maybeBootstrap");
    const syncCurrent = /* @__PURE__ */ __name((workspaces, sessions, force = false) => {
      const current = currentSessionId(sessions);
      if (current === lastSeenCurrent) return;
      if (current === void 0) {
        lastSeenCurrent = current;
        return;
      }
      recordCurrent(workspaces, sessions, current);
      const workspace = findWorkspace(workspaces, current);
      if (workspace === void 0) {
        lastSeenCurrent = current;
        return;
      }
      if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null && !force) return;
      lastSeenCurrent = current;
      if (store.getSnapshot().activeTab !== workspace.workspaceId) {
        setActiveWorkspace(workspace.workspaceId);
      }
    }, "syncCurrent");
    const onListsChanged = /* @__PURE__ */ __name(() => {
      const workspaces = getWorkspaces();
      const sessions = getSessions();
      if (workspaces.phase === "ready") {
        const activeRemoved = reconcileWorkspaces(workspaces);
        if (activeRemoved && bootstrapped) showHomePanel();
      }
      if (!bootstrapped) {
        maybeBootstrap();
        return;
      }
      if (workspaces.phase === "ready" && sessions.phase === "ready") syncCurrent(workspaces, sessions);
    }, "onListsChanged");
    const start = /* @__PURE__ */ __name(() => {
      const disposeWorkspaces = ctx.workspaces.list.subscribe(onListsChanged);
      const disposeSessions = ctx.sessions.list.subscribe(onListsChanged);
      const disposePanel = ctx.layout.panelInfo.subscribe(() => {
        const activePanel = ctx.layout.panelInfo.getSnapshot().activePanelId;
        if (activePanel === HOME_PANEL_ID && store.getSnapshot().activeTab !== "home") {
          setState({ activeTab: "home" });
        }
        if (activePanel === null && bootstrapped) {
          const workspaces = getWorkspaces();
          const sessions = getSessions();
          if (workspaces.phase === "ready" && sessions.phase === "ready") syncCurrent(workspaces, sessions, true);
        }
      });
      const readyWorkspaces = getWorkspaces();
      if (readyWorkspaces.phase === "ready") reconcileWorkspaces(readyWorkspaces);
      maybeBootstrap();
      return () => {
        disposeWorkspaces();
        disposeSessions();
        disposePanel();
        if (bootTimer !== null) {
          clearTimeout(bootTimer);
          bootTimer = null;
        }
      };
    }, "start");
    return { start, isBootstrapped: /* @__PURE__ */ __name(() => bootstrapped, "isBootstrapped") };
  }
  __name(createWorkspaceSync, "createWorkspaceSync");

  // src/plugin/apply.js
  var inject = ["slots", "locale", "layout", "uiWorkspace", "workspaces", "sessions"];
  function apply(ctx, config) {
    ctx.effect(() => {
      const style = document.createElement("style");
      style.textContent = styles_default;
      document.head.appendChild(style);
      return () => {
        style.remove();
      };
    }, "workspace-tabs: styles");
    ctx.effect(() => {
      const enDisposer = ctx.locale.register(NS, "en", en);
      const ruDisposer = ctx.locale.register(NS, "ru", ru);
      const zhDisposer = ctx.locale.register(NS, "zh", zh);
      return () => {
        enDisposer();
        ruDisposer();
        zhDisposer();
      };
    }, "workspace-tabs: dictionaries");
    const t = ctx.locale.bind(NS);
    const fallbackCompact = { getSnapshot: /* @__PURE__ */ __name(() => true, "getSnapshot"), subscribe: /* @__PURE__ */ __name(() => () => {
    }, "subscribe") };
    const fallbackStartup = { getSnapshot: /* @__PURE__ */ __name(() => "last", "getSnapshot"), subscribe: /* @__PURE__ */ __name(() => () => {
    }, "subscribe") };
    const compactRef = config?.compactNewSession ?? fallbackCompact;
    const startupRef = config?.startupView ?? fallbackStartup;
    const store = createStore(loadState());
    const dialogStore = createStore({ workspaceId: null });
    const setState = /* @__PURE__ */ __name((patch) => {
      const current = store.getSnapshot();
      const next = { ...current, ...patch };
      if (sameState(current, next)) return;
      store.set(next);
      saveState(next);
    }, "setState");
    const {
      insertTab,
      closeTabSettings,
      openTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel,
      moveTab,
      moveTabBy
    } = createTabActions({ store, dialogStore, setState });
    let homePanelReady = false;
    const setHomePanelReady = /* @__PURE__ */ __name((value) => {
      homePanelReady = value;
    }, "setHomePanelReady");
    const showHomePanel = /* @__PURE__ */ __name(() => {
      if (!homePanelReady) return;
      try {
        ctx.layout.selectPanel(HOME_PANEL_ID);
      } catch (_error) {
      }
    }, "showHomePanel");
    const getWorkspaces = /* @__PURE__ */ __name(() => ctx.workspaces.list.getSnapshot(), "getWorkspaces");
    const getSessions = /* @__PURE__ */ __name(() => ctx.sessions.list.getSnapshot(), "getSessions");
    const setActiveWorkspace = /* @__PURE__ */ __name((workspaceId) => {
      const current = store.getSnapshot();
      const openTabs = insertTab(current.openTabs, workspaceId, current.tabPrefs);
      setState({ openTabs, activeTab: workspaceId });
    }, "setActiveWorkspace");
    const openWorkspaceTab = /* @__PURE__ */ __name((workspaceId) => {
      const workspaces = getWorkspaces();
      const workspace = workspaces.items.find((item) => item.workspaceId === workspaceId);
      if (workspace === void 0) {
        setState({ activeTab: "home" });
        showHomePanel();
        return;
      }
      setActiveWorkspace(workspaceId);
      const sessions = getSessions();
      const current = currentSessionId(sessions);
      const remembered = store.getSnapshot().lastSession[workspaceId];
      const valid = remembered !== void 0 && workspace.sessionIds.includes(remembered) && !workspaces.archivedSessionIds.includes(remembered) && sessions.byId[remembered] !== void 0;
      const alreadyThere = valid && remembered === current && store.getSnapshot().activeTab === workspaceId && ctx.layout.panelInfo.getSnapshot().activePanelId === null;
      if (alreadyThere) return;
      if (valid) {
        setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: remembered } });
        ctx.uiWorkspace.openSession(remembered);
        return;
      }
      if (current !== void 0 && workspace.sessionIds.includes(current) && !workspaces.archivedSessionIds.includes(current)) {
        setState({ lastSession: { ...store.getSnapshot().lastSession, [workspaceId]: current } });
        ctx.uiWorkspace.openSession(current);
        return;
      }
      ctx.uiWorkspace.startSession(workspaceId);
    }, "openWorkspaceTab");
    const selectHome = /* @__PURE__ */ __name(() => {
      setState({ activeTab: "home" });
      showHomePanel();
    }, "selectHome");
    const openSession = /* @__PURE__ */ __name((sessionId) => {
      ctx.uiWorkspace.openSession(sessionId);
    }, "openSession");
    const startNewSession = /* @__PURE__ */ __name((workspaceId) => {
      ctx.uiWorkspace.startSession(workspaceId);
    }, "startNewSession");
    const openWorkspaceFromHome = /* @__PURE__ */ __name((workspaceId, adopt) => {
      setActiveWorkspace(workspaceId);
      return Promise.resolve(ctx.uiWorkspace.openWorkspace(workspaceId, adopt));
    }, "openWorkspaceFromHome");
    const addWorkspace = /* @__PURE__ */ __name(async (path) => {
      if (typeof path !== "string") return void 0;
      return ctx.workspaces.create({ path });
    }, "addWorkspace");
    const unarchiveSession = /* @__PURE__ */ __name((sessionId) => ctx.uiWorkspace.unarchiveSession(sessionId), "unarchiveSession");
    const archiveRequest = createStore(null);
    const isActiveRefusal = /* @__PURE__ */ __name((reason) => reason instanceof Error && reason.name === "WorkspaceArchiveError" && reason.rpcError?.code === "workspace/session-active" && Array.isArray(reason.rpcError?.details?.activity), "isActiveRefusal");
    const archiveSession = /* @__PURE__ */ __name((sessionId) => {
      const sessions = getSessions();
      const displayTitle = sessions.byId[sessionId]?.displayTitle ?? sessionId;
      return ctx.uiWorkspace.archiveSession(sessionId).then(
        () => "archived",
        (reason) => {
          if (isActiveRefusal(reason)) {
            archiveRequest.set({ sessionId, displayTitle, activity: reason.rpcError.details.activity });
            return "refused";
          }
          console.warn("session archive rejected:", reason);
          throw reason;
        }
      );
    }, "archiveSession");
    const settleArchive = /* @__PURE__ */ __name(() => {
      archiveRequest.set(null);
    }, "settleArchive");
    const stopAndArchive = /* @__PURE__ */ __name((sessionId) => ctx.uiWorkspace.archiveSession(sessionId, { stopActivity: true }), "stopAndArchive");
    const pinSession = /* @__PURE__ */ __name((sessionId) => ctx.uiWorkspace.pinSession(sessionId), "pinSession");
    const unpinSession = /* @__PURE__ */ __name((sessionId) => ctx.uiWorkspace.unpinSession(sessionId), "unpinSession");
    const closeTab = /* @__PURE__ */ __name((workspaceId) => {
      const current = store.getSnapshot();
      const index = current.openTabs.indexOf(workspaceId);
      if (index < 0) return;
      if (dialogStore.getSnapshot().workspaceId === workspaceId) closeTabSettings();
      const openTabs = current.openTabs.filter((id) => id !== workspaceId);
      if (current.activeTab !== workspaceId) {
        setState({ openTabs });
        return;
      }
      const next = current.openTabs[index + 1] ?? current.openTabs[index - 1];
      if (next === void 0) {
        setState({ openTabs, activeTab: "home" });
        showHomePanel();
        return;
      }
      setState({ openTabs, activeTab: next });
      openWorkspaceTab(next);
    }, "closeTab");
    const sync = createWorkspaceSync({
      ctx,
      store,
      dialogStore,
      setState,
      closeTabSettings,
      startupRef,
      showHomePanel,
      openWorkspaceTab,
      setActiveWorkspace
    });
    ctx.effect(() => sync.start(), "workspace-tabs: state bridge");
    registerUi(ctx, {
      store,
      dialogStore,
      compactRef,
      startupRef,
      t,
      showHomePanel,
      setHomePanelReady,
      isBootstrapped: sync.isBootstrapped,
      openWorkspaceTab,
      closeTab,
      moveTab,
      moveTabBy,
      openTabSettings,
      closeTabSettings,
      setTabIcon,
      setTabCustomIcon,
      setTabPinned,
      setTabShowLabel,
      selectHome,
      openSession,
      startNewSession,
      openWorkspaceFromHome,
      addWorkspace,
      unarchiveSession,
      archiveSession,
      pinSession,
      unpinSession,
      archiveRequest,
      settleArchive,
      stopAndArchive
    });
  }
  __name(apply, "apply");

  // src/main.js
  var main_default = { inject, apply };
  return __toCommonJS(main_exports);
})();
    return DshWorkspaceTabs.default
  },
})
