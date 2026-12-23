/** Host half: declares the live browser preferences; the Client module owns the rendering. */
import Schema from '@deepseek-ai/schemastery'

/** Live preferences synced to the browser plugin. */
export const Config = Schema.object({
  compactNewSession: Schema.boolean().default(true).volatile(),
  startupView: Schema.union(['last', 'home']).default('last').volatile(),
})

/**
 * Register the browser plugin without Host behavior. The Loader validates the
 * entry's Config and the browser face receives its live fields.
 * @param ctx - Host context.
 */
export function apply(ctx) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
