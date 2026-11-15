export type Ambiance = 'genese' | 'astre' | 'ignis' | 'nyx' | 'iris'

/** The hue Astre is drawn in: its lights, its hand, its night and the theme's accent. */
export type Tint = 'or' | 'rose' | 'glace' | 'jade' | 'amethyste'

/** What the person chose: kept in `$.store` across sessions. */
export type Prefs = {
  ambiance: Ambiance
  /** No animation at all: the scene and the ornaments are still pictures. */
  isStill: boolean
  /** The scene quickens while Claude works and blooms once when a turn ends. */
  isReactive: boolean
  /** How opaque the panels are over the scene, 0 to 1; null takes the ambiance's own. */
  veil: number | null
  /** How much the panels frost the scene behind them, in pixels; null takes the ambiance's own. */
  blur: number | null
  /** Astre's hue. */
  tint: Tint
  /** Astre: the panels and the message box are glass in the night's own hue, deep and vivid. */
  hasColor: boolean
  /** Astre: the shimmer of characters over the scene. */
  hasGlyphs: boolean
  /** Astre: the orbits around the star and their moons. */
  hasOrbits: boolean
  /** Astre: the constellation drawn in the sky. */
  hasConstellation: boolean
  /** The animated band above the prompt. */
  hasBand: boolean
  /** The beacon in the prompt's foot. */
  hasBeacon: boolean
  /** The mark and the rail on each of Claude's replies, and the mark on the person's messages. */
  hasMark: boolean
  /** The animated icon beside the line that says Claude is working. */
  hasIcon: boolean
}

/** Where the main loop stands: the scene's root class. */
export type Pulse = 'idle' | 'work' | 'done'

declare module 'claude-code' {
  interface PluginState {
    empyree: { prefs: Prefs; pulse: Pulse }
  }
}
