import * as veilIcons from './index'

/**
 * Registers the complete local icon set at boot. Every glyph is a static import,
 * so calling this once keeps the whole kit available to lazy routes too.
 */
export function preloadVeilIcons(): number {
  return Object.keys(veilIcons).length
}
