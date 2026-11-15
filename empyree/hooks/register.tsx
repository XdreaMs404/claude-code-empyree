import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeColors, ThemeSetArgs, Timer } from 'claude-code'

import type { Ambiance, Prefs, Pulse, Tint } from '../types'
import { makeColors } from './make-colors.js'
import {
  BAND_HEIGHT,
  BEACON_HEIGHT,
  BEACON_WIDTH,
  ICON_SIZE,
  MARK_HEIGHT,
  RAIL_HEIGHT,
  RAIL_WIDTH,
  SENT_HEIGHT,
  band,
  beacon,
  icon,
  mark,
  rail,
  sent,
  toneOf,
} from './ornaments'
import { ASTRE, ASTRE_TINTS, GENESE, IGNIS, IRIS, NYX } from './scenes'

const PANE = 'ambiance'
const STORE_KEY = 'prefs'
const ORDER: readonly Ambiance[] = ['genese', 'astre', 'ignis', 'nyx', 'iris']
const TINTS: readonly Tint[] = ['or', 'rose', 'glace', 'jade', 'amethyste']
const TINT_NAMES: Record<Tint, string> = {
  or: 'Or',
  rose: 'Rose',
  glace: 'Glace',
  jade: 'Jade',
  amethyste: 'Améthyste',
}
/** An ornament takes the width of its row: the app caps a drawing at the room it has. */
const WIDE = 2400

type Look = {
  name: string
  /** One line for the picker. */
  line: string
  /** What the scene shows, for a reader who can't see it. */
  alt: string
  scene: string
  colors: ThemeColors
  problems: string[]
  /** How the app's panels sit over the scene. */
  blur: number
  opacity: number
}

const dark = (
  s0: string,
  s1: string,
  s2: string,
  s3: string,
  text: string,
  second: string,
  muted: string,
) => ({
  gray: {
    anchors: {
      'surface-0': s0,
      'surface-1': s1,
      'surface-2': s2,
      'surface-3': s3,
      'text-primary': text,
      'text-secondary': second,
      'text-muted': muted,
    },
  },
})

const genese = makeColors({
  label: 'Genèse',
  only: 'light',
  roles: { accent: '#a8691f', danger: '#b3392f', success: '#3f7d4e', warning: '#a86f14', pro: '#7a5aa8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3ebf1',
        'surface-1': '#edf2f5',
        'surface-2': '#f7f9fa',
        'text-primary': '#1b2632',
        'text-secondary': '#3a4959',
        'text-muted': '#546374',
      },
    },
  },
})

/** Astre's theme in one tint: the accent and the night's surfaces turn with the scene. */
const astreIn = (tint: Tint) => {
  const { accent, anchors } = ASTRE_TINTS[tint]
  const [s0 = '#070b1e', s1 = s0, s2 = s1, s3 = s2, text = '#eef1fa', second = text, muted = second] = anchors

  return makeColors({
    label: tint === 'or' ? 'Astre' : `Astre ${TINT_NAMES[tint]}`,
    only: 'dark',
    roles: { accent, danger: '#e5566a', success: '#45b98a', warning: '#e3b341', pro: '#8f8cff' },
    dark: dark(s0, s1, s2, s3, text, second, muted),
  })
}

const ASTRE_THEMES: Record<Tint, ReturnType<typeof makeColors>> = {
  or: astreIn('or'),
  rose: astreIn('rose'),
  glace: astreIn('glace'),
  jade: astreIn('jade'),
  amethyste: astreIn('amethyste'),
}
const astre = ASTRE_THEMES.or

const ignis = makeColors({
  label: 'Ignis',
  only: 'dark',
  roles: { accent: '#ff8533', danger: '#f0524a', success: '#4cb782', warning: '#f2b53c', pro: '#5b9dff' },
  dark: dark('#07090f', '#0c0f17', '#121620', '#151a25', '#f4f1ea', '#cfc9bd', '#a59e91'),
})

const nyx = makeColors({
  label: 'Nyx',
  only: 'dark',
  roles: { accent: '#a9a2ff', danger: '#f06478', success: '#59c296', warning: '#e6bd5a', pro: '#d7a8ff' },
  dark: dark('#0a0a10', '#0f0f17', '#15151f', '#181824', '#f0f0f7', '#c9c9d8', '#9e9eb4'),
})

const iris = makeColors({
  label: 'Iris',
  only: 'dark',
  roles: { accent: '#5aa8ff', danger: '#ff5f7e', success: '#5fd0a0', warning: '#ffc857', pro: '#c79bff' },
  dark: dark('#0a0a10', '#0f0f17', '#15151f', '#181824', '#f0f0f7', '#c9c9d8', '#9e9eb4'),
})

const LOOKS: Record<Ambiance, Look> = {
  genese: {
    name: 'Genèse',
    line: 'Ciel peint, deux mains, une étincelle. Clair et doux.',
    alt: 'Deux mains sur le point de se toucher dans un ciel pâle, une étincelle entre les doigts, des nuages qui dérivent.',
    scene: GENESE,
    colors: genese.theme,
    problems: genese.problems,
    blur: 3,
    opacity: 0.46,
  },
  astre: {
    name: 'Astre',
    line: 'Une main tendue vers un astre à anneaux, orbites, rivière d’étoiles.',
    alt: 'Une main tend l’index vers un astre à anneaux entouré d’orbites, un fil de lumière entre les deux, dans une nuit étoilée traversée d’une rivière de lumière, sous un semis de caractères qui scintillent.',
    scene: ASTRE,
    colors: astre.theme,
    problems: astre.problems,
    blur: 4,
    opacity: 0.4,
  },
  ignis: {
    name: 'Ignis',
    line: 'Traits de feu orange sur bleu profond, trame de caractères.',
    alt: 'Des traits de lumière orange en diagonale sur un fond bleu nuit, lus à travers une trame de caractères.',
    scene: IGNIS,
    colors: ignis.theme,
    problems: ignis.problems,
    blur: 2,
    opacity: 0.52,
  },
  nyx: {
    name: 'Nyx',
    line: 'Gerbe de poussière blanche et lavande sur noir.',
    alt: 'Une gerbe de poussière blanche et lavande qui traverse un fond noir en diagonale.',
    scene: NYX,
    colors: nyx.theme,
    problems: nyx.problems,
    blur: 0,
    opacity: 0.42,
  },
  iris: {
    name: 'Iris',
    line: 'La même gerbe, irisée : bleu, or, rose.',
    alt: 'Une gerbe de poussière irisée, bleue, dorée et rose, qui traverse un fond noir en diagonale.',
    scene: IRIS,
    colors: iris.theme,
    problems: iris.problems,
    blur: 0,
    opacity: 0.42,
  },
}

// A session that has stored nothing yet (a first install) opens on Astre, in gold, animated.
const DEFAULTS: Prefs = {
  ambiance: 'astre',
  isStill: false,
  isReactive: true,
  veil: null,
  blur: null,
  tint: 'or',
  hasColor: true,
  hasGlyphs: true,
  hasOrbits: true,
  hasConstellation: true,
  hasBand: false,
  hasBeacon: true,
  hasMark: true,
  hasIcon: true,
}

/** The most a panel frosts the scene: past it the scene is a plain wash. */
const MAX_BLUR = 40

const isAmbiance = (value: unknown): value is Ambiance =>
  typeof value === 'string' && (ORDER as readonly string[]).includes(value)

const isTint = (value: unknown): value is Tint =>
  typeof value === 'string' && (TINTS as readonly string[]).includes(value)

/** Reads what an earlier session or an earlier version stored, keeping only what still makes sense. */
const sane = (value: unknown): Prefs => {
  if (typeof value !== 'object' || value === null) {
    return DEFAULTS
  }
  const stored = value as Partial<Record<keyof Prefs, unknown>>

  return {
    ambiance: isAmbiance(stored.ambiance) ? stored.ambiance : DEFAULTS.ambiance,
    isStill: stored.isStill === true,
    isReactive: stored.isReactive !== false,
    veil:
      typeof stored.veil === 'number' && stored.veil >= 0 && stored.veil <= 1 ? stored.veil : null,
    blur: typeof stored.blur === 'number' && stored.blur >= 0 && stored.blur <= MAX_BLUR ? stored.blur : null,
    // What a version before the tints and the ornaments stored has none of these: all on, in gold.
    tint: isTint(stored.tint) ? stored.tint : DEFAULTS.tint,
    hasColor: stored.hasColor !== false,
    hasGlyphs: stored.hasGlyphs !== false,
    hasOrbits: stored.hasOrbits !== false,
    hasConstellation: stored.hasConstellation !== false,
    // The band is asked for: a store that never named it has none.
    hasBand: stored.hasBand === true,
    hasBeacon: stored.hasBeacon !== false,
    hasMark: stored.hasMark !== false,
    hasIcon: stored.hasIcon !== false,
  }
}

const prefs = atom({ plugin: 'empyree', key: 'prefs' } as const, DEFAULTS)
const pulse = atom({ plugin: 'empyree', key: 'pulse' } as const, 'idle' as Pulse)

const veilOf = (now: Prefs): number => now.veil ?? LOOKS[now.ambiance].opacity

const blurOf = (now: Prefs): number => now.blur ?? LOOKS[now.ambiance].blur

/** Astre's glass by tint: the hue of its night, deep and vivid. The app colours the message box from it. */
const GLASS: Record<Tint, string> = {
  or: '#232b70',
  rose: '#4b214e',
  glace: '#003566',
  jade: '#003b4f',
  amethyste: '#3d2269',
}

/**
 * The glass the panels and the message box are made of: Astre's takes the hue of its night, so a
 * tint turns it too; with its colour off it is the theme's own dark surface.
 */
const glassOf = (now: Prefs): { blur: number; opacity: number; tint?: string } => {
  const tint =
    now.ambiance !== 'astre'
      ? undefined
      : now.hasColor
        ? GLASS[now.tint]
        : ASTRE_TINTS[now.tint].anchors[2]

  return { blur: blurOf(now), opacity: veilOf(now), ...(tint === undefined ? {} : { tint }) }
}

const lookOf = (now: Prefs): ThemeSetArgs => {
  const look = LOOKS[now.ambiance]

  return {
    colors: now.ambiance === 'astre' ? ASTRE_THEMES[now.tint].theme : look.colors,
    backdrop: { scene: now.ambiance, glass: glassOf(now) },
  }
}

const SWATCH = /([":])(#(?:[0-9a-f]{6}|[0-9a-f]{3}))(?![0-9a-f])/gi

/** Astre in a tint: each colour the scene writes is swapped for the tint's, in one pass. */
const tinted = (scene: string, tint: Tint): string => {
  const { map } = ASTRE_TINTS[tint]

  return tint === 'or'
    ? scene
    : scene.replace(SWATCH, (_, lead: string, color: string) => lead + (map[color] ?? color))
}

/** The scene's root class: where the turn stands, then what the person switched off. */
const sceneClass = (now: Prefs, beat: Pulse): string =>
  [
    beat,
    now.isStill ? 'still' : '',
    now.hasGlyphs ? '' : 'ng',
    now.hasOrbits ? '' : 'no',
    now.hasConstellation ? '' : 'nc',
  ]
    .filter(word => word !== '')
    .join(' ')

/** Whether the last look sent found no app to draw it: its status line is then still showing. */
let undrawn = false

/** Sends the whole look and says, in the status line, why nothing draws when nothing does. */
const paint = async ($: EngineInterface, now: Prefs): Promise<void> => {
  const set = await $.theme.set(lookOf(now))

  undrawn = !set.isDrawn
  $.ui.status(set.isDrawn ? undefined : `Ambiance : ${set.reason}`)
}

/**
 * Asks again once an app may have attached. A session starts before its app joins, so the first
 * look is answered "nobody draws this" and that line would otherwise stay in the status line.
 */
const repaint = async ($: EngineInterface): Promise<void> => {
  if (undrawn) {
    await paint($, sane(await read($, prefs)))
  }
}

/** What of a choice the theme carries: a change to it sends the theme again. */
const carried = (now: Prefs): string => JSON.stringify([now.ambiance, now.tint, glassOf(now)])

/** Choices being stored right now: a sync waits for them, so it never reads the store a step behind. */
let storing = 0

/**
 * Takes up what another session stored since: the choice is one for every session of the app, and
 * `$.store` reads the file as it stands.
 */
const sync = async ($: EngineInterface): Promise<void> => {
  if (storing > 0) {
    return
  }
  const stored = sane(await $.store.get(STORE_KEY))
  const before = sane(await read($, prefs))

  if (storing > 0 || JSON.stringify(stored) === JSON.stringify(before)) {
    return
  }
  await update($, prefs, () => stored)

  if (carried(stored) !== carried(before)) {
    await paint($, stored)
  }
}

let watching: Timer | undefined

/** While an app draws the session, looks every few seconds for a choice made in another one. */
const watch = async ($: EngineInterface): Promise<void> => {
  if (watching !== undefined) {
    return
  }

  // A session that cannot say where it draws, or keeps no clock, goes without: a turn's start
  // still takes up what was stored.
  try {
    const surfaces = await $.session.surfaces()

    if (surfaces.some(surface => surface === 'desktop' || surface === 'mobile')) {
      watching = $.clock.every(5000, () => {
        void sync($).catch(() => undefined)
      })
    }
  } catch {
    watching = undefined
  }
}

/**
 * Changes the choice and keeps it for the next sessions. The theme is sent again only when the
 * change is one it carries (the ambiance, its tint, the veil, the frost): the scene and the ornaments read the
 * rest as they draw, so a switch flips without the backdrop being set anew.
 */
const choose = async ($: EngineInterface, change: (now: Prefs) => Prefs): Promise<Prefs> => {
  let before = DEFAULTS

  storing += 1

  try {
    const next = sane(
      await update($, prefs, now => {
        before = sane(now)

        return change(before)
      }),
    )

    await $.store.set(STORE_KEY, next)

    if (carried(next) !== carried(before)) {
      await paint($, next)
    }

    return next
  } finally {
    storing -= 1
  }
}

const percent = (value: number): string => `${Math.round(value * 100)} %`

const yesNo = (value: boolean): string => (value ? 'oui' : 'non')

const summary = (now: Prefs): string =>
  `Ambiance ${LOOKS[now.ambiance].name}${now.ambiance === 'astre' ? ` (${TINT_NAMES[now.tint].toLowerCase()})` : ''} · ` +
  `${now.isStill ? 'image fixe' : 'animée'} · ` +
  `${now.isReactive ? 'réagit au travail de Claude' : 'ne réagit pas'} · voile ${percent(veilOf(now))} · ` +
  `flou ${blurOf(now)}${now.ambiance === 'astre' ? ` · verre coloré ${yesNo(now.hasColor)}` : ''} · bande ${yesNo(now.hasBand)}, repère ${yesNo(now.hasBeacon)}, ` +
  `marque ${yesNo(now.hasMark)}, icône ${yesNo(now.hasIcon)}`

const HELP =
  'Ambiances : genese, astre, ignis, nyx, iris. ' +
  'Astre : teinte or|rose|glace|jade|amethyste · verre · signes · orbites · constellation. ' +
  'Autour de la conversation : bande · repere · marque · icone. ' +
  'Aussi : suivante · calme · animee · reactif · voile 0 à 100 · flou 0 à 40 (ou voile auto, flou auto). ' +
  'Sans rien : ouvre le panneau de choix. ' +
  'In English too: genesis · tint gold|pink|ice|jade|amethyst · glass · glyphs · orbits · band · beacon · mark · icon · ' +
  'next · still · animated · veil N · blur N.'

/** The switches a word of `/ambiance` flips, and the panel's buttons with them. */
type Switch =
  | 'hasColor'
  | 'hasGlyphs'
  | 'hasOrbits'
  | 'hasConstellation'
  | 'hasBand'
  | 'hasBeacon'
  | 'hasMark'
  | 'hasIcon'

const SWITCHES: Record<string, Switch> = {
  verre: 'hasColor',
  signes: 'hasGlyphs',
  orbites: 'hasOrbits',
  constellation: 'hasConstellation',
  bande: 'hasBand',
  bandeau: 'hasBand',
  repere: 'hasBeacon',
  marque: 'hasMark',
  icone: 'hasIcon',
}

/** English words for the same choices, so a person who reads no French can type them. */
const ALIASES: Record<string, string> = {
  genesis: 'genese',
  next: 'suivante',
  still: 'calme',
  calm: 'calme',
  animated: 'animee',
  tint: 'teinte',
  glass: 'verre',
  glyphs: 'signes',
  orbits: 'orbites',
  band: 'bande',
  beacon: 'repere',
  mark: 'marque',
  icon: 'icone',
  veil: 'voile',
  blur: 'flou',
  gold: 'or',
  pink: 'rose',
  ice: 'glace',
  amethyst: 'amethyste',
}

/** A typed word without its accents, in the French the choices are named in. */
const worded = (word: string): string => {
  const bare = word.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  return ALIASES[bare] ?? bare
}

const flip = (now: Prefs, key: Switch): Prefs => ({ ...now, [key]: !now[key] })

const clampVeil = (value: number): number => Math.min(0.92, Math.max(0.15, value))

const clampBlur = (value: number): number => Math.round(Math.min(MAX_BLUR, Math.max(0, value)))

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const now = sane(await $.store.get(STORE_KEY))

    await update($, prefs, () => now)
    await update($, pulse, () => 'idle' as Pulse)
    await $.command.register({
      name: 'ambiance',
      description: "Choisir l'ambiance animée derrière la conversation",
      argumentHint:
        '[genese|astre|ignis|nyx|iris|teinte T|verre|signes|orbites|constellation|bande|repere|marque|icone|calme|animee|reactif|voile N|flou N]',
    })

    const problems =
      now.ambiance === 'astre' ? ASTRE_THEMES[now.tint].problems : LOOKS[now.ambiance].problems
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await paint($, now)
    await watch($)

    return next(e)
  })

  on('session.attach', async ($, e, next) => {
    const attached = await next(e)

    await repaint($)
    await watch($)

    return attached
  })

  on('command.run', { command: 'ambiance' }, async ($, e) => {
    const [word = '', value = ''] = e.args.trim().toLowerCase().split(/\s+/)
    const plain = worded(word)

    if (plain === '') {
      const opened = await $.ui.open({ id: PANE, title: 'Ambiance' })
      const now = sane(await read($, prefs))

      return {
        text: opened.isPlaced
          ? `Panneau Ambiance ouvert. ${summary(now)}`
          : `${summary(now)}\n${HELP}`,
      }
    }

    if (isAmbiance(plain)) {
      return { text: summary(await choose($, now => ({ ...now, ambiance: plain, veil: null }))) }
    }

    if (plain === 'suivante' || plain === 'suivant') {
      return {
        text: summary(
          await choose($, now => ({
            ...now,
            ambiance: ORDER[(ORDER.indexOf(now.ambiance) + 1) % ORDER.length] ?? DEFAULTS.ambiance,
            veil: null,
          })),
        ),
      }
    }

    if (plain === 'calme' || plain === 'fixe') {
      return { text: summary(await choose($, now => ({ ...now, isStill: true }))) }
    }

    if (plain === 'animee' || plain === 'anime') {
      return { text: summary(await choose($, now => ({ ...now, isStill: false }))) }
    }

    if (plain === 'reactif' || plain === 'reactive') {
      return { text: summary(await choose($, now => ({ ...now, isReactive: !now.isReactive }))) }
    }

    if (plain === 'teinte') {
      const wanted = worded(value)

      if (isTint(wanted)) {
        return {
          text: summary(await choose($, now => ({ ...now, ambiance: 'astre', tint: wanted, veil: null }))),
        }
      }

      return { text: `Teintes d’Astre : ${TINTS.join(', ')}.` }
    }

    const toggled = SWITCHES[plain]

    if (toggled !== undefined) {
      return { text: summary(await choose($, now => flip(now, toggled))) }
    }

    if (plain === 'voile') {
      const amount = Number(value.replace('%', ''))

      if (value === 'auto' || value === '') {
        return { text: summary(await choose($, now => ({ ...now, veil: null }))) }
      }

      if (Number.isFinite(amount)) {
        return { text: summary(await choose($, now => ({ ...now, veil: clampVeil(amount / 100) }))) }
      }
    }

    if (plain === 'flou') {
      const amount = Number(value)

      if (value === 'auto' || value === '') {
        return { text: summary(await choose($, now => ({ ...now, blur: null }))) }
      }

      if (Number.isFinite(amount)) {
        return { text: summary(await choose($, now => ({ ...now, blur: clampBlur(amount) }))) }
      }
    }

    return { text: HELP }
  })

  // The scene quickens while the main loop works and blooms once when its turn ends.
  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      await sync($)
      await repaint($)
      await watch($)
      await update($, pulse, () => 'work' as Pulse)
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      await update($, pulse, () => 'done' as Pulse)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    if (e.props.plugin !== $.plugin.name || !isAmbiance(e.props.scene)) {
      return next(e)
    }

    const now = sane(await read($, prefs))
    const beat = now.isReactive ? await read($, pulse) : 'idle'
    const look = LOOKS[e.props.scene]
    const scene = e.props.scene === 'astre' ? tinted(look.scene, now.tint) : look.scene
    const { Svg } = $.ui.resolve(e)

    return <Svg source={scene.replace('__STATE__', sceneClass(now, beat))} alt={look.alt} isInteractive />
  })

  // Around the conversation, on the desktop app: each drawing is an image the app sizes to its row.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.hasSurvey) {
      return next(e)
    }
    const now = sane(await read($, prefs))

    if (!now.hasBand) {
      return next(e)
    }
    const { Box, Svg } = $.ui.resolve(e)
    const isWorking = now.isReactive && e.props.isWorking

    return (
      <Box flexDirection="column" width="100%">
        <Svg
          source={band(toneOf(now.ambiance, now.tint), isWorking, now.isStill)}
          alt={isWorking ? 'Ornement : une comète file sur une ligne d’orbite' : 'Ornement : une ligne d’orbite'}
          width={WIDE}
          height={BAND_HEIGHT}
        />
      </Box>
    )
  })

  // The beacon in the prompt's foot: a small orbit and a word saying where the session stands.
  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }
    const now = sane(await read($, prefs))

    if (!now.hasBeacon) {
      return next(e)
    }
    const { Box, Svg, Text } = $.ui.resolve(e)
    const isWorking = now.isReactive && e.props.isWorking
    const place =
      now.ambiance === 'astre'
        ? `Astre · ${TINT_NAMES[now.tint].toLowerCase()}`
        : LOOKS[now.ambiance].name

    return (
      <Box flexDirection="row" alignItems="center" gap={1}>
        <Svg
          source={beacon(toneOf(now.ambiance, now.tint), isWorking, now.isStill)}
          alt="Ornement"
          width={BEACON_WIDTH}
          height={BEACON_HEIGHT}
        />
        <Text size="footnote" dimColor>
          {isWorking ? 'En orbite' : place}
        </Text>
      </Box>
    )
  })

  // A reply runs along a rail of light, indented from it; the block that opens it carries the mark.
  // A summary block keeps the engine's drawing.
  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.isSummary === true) {
      return next(e)
    }
    const now = sane(await read($, prefs))

    if (!now.hasMark) {
      return next(e)
    }
    const { Box, Svg } = $.ui.resolve(e)
    const tone = toneOf(now.ambiance, now.tint)
    const reply = await next(e)
    const body = (
      <Box flexDirection="column" paddingLeft={3}>
        <Box position="absolute" top={0} bottom={0} left={0} width={2} overflow="hidden">
          <Svg source={rail(tone)} alt="Ornement" width={RAIL_WIDTH} height={RAIL_HEIGHT} />
        </Box>
        {reply}
      </Box>
    )

    if (!e.props.isFirstOfReply) {
      return body
    }

    return (
      <Box flexDirection="column">
        <Svg source={mark(tone, now.isStill)} alt="Ornement" width={WIDE} height={MARK_HEIGHT} />
        {body}
      </Box>
    )
  })

  // The person's own message: a hairline gathering into a star above the bubble, at its side.
  on('ui.render', { component: 'UserMessage' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.task !== undefined || e.props.from !== undefined) {
      return next(e)
    }
    const now = sane(await read($, prefs))

    if (!now.hasMark) {
      return next(e)
    }
    const { Box, Svg } = $.ui.resolve(e)
    const bubble = await next(e)

    return (
      <Box flexDirection="column">
        <Svg
          source={sent(toneOf(now.ambiance, now.tint), now.isStill)}
          alt="Ornement"
          width={WIDE}
          height={SENT_HEIGHT}
        />
        {bubble}
      </Box>
    )
  })

  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }
    const now = sane(await read($, prefs))

    if (!now.hasIcon) {
      return next(e)
    }
    const { Box, Svg } = $.ui.resolve(e)
    const line = await next(e)

    return (
      <Box flexDirection="row" alignItems="center" gap={1}>
        <Svg
          source={icon(toneOf(now.ambiance, now.tint), now.isStill)}
          alt="Ornement"
          width={ICON_SIZE}
          height={ICON_SIZE}
        />
        {line}
      </Box>
    )
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const now = sane(await read($, prefs))
    const veil = veilOf(now)

    return (
      <Box flexDirection="column" gap={1} padding={1}>
        <Text bold>Ambiance</Text>
        <Box flexDirection="column">
          {ORDER.map((id, index) => (
            <Button
              key={`pick-${id}`}
              hotkey={String(index + 1)}
              variant={id === now.ambiance ? 'primary' : 'secondary'}
              onPress={() => {
                void choose($, was => ({ ...was, ambiance: id, veil: null }))
              }}
            >
              {LOOKS[id].name} <Text dimColor>{LOOKS[id].line}</Text>
            </Button>
          ))}
        </Box>
        {now.ambiance === 'astre' ? (
          <Box flexDirection="column" gap={1}>
            <Text bold>Teinte d’Astre</Text>
            <Box flexDirection="row" flexWrap="wrap" gap={1}>
              {TINTS.map(id => (
                <Button
                  key={`tint-${id}`}
                  label={TINT_NAMES[id]}
                  variant={id === now.tint ? 'primary' : 'secondary'}
                  onPress={() => {
                    void choose($, was => ({ ...was, tint: id }))
                  }}
                />
              ))}
            </Box>
            <Text bold>Décor d’Astre</Text>
            <Box flexDirection="row" flexWrap="wrap" gap={1}>
              <Button
                key="color"
                label={`Verre coloré : ${yesNo(now.hasColor)}`}
                onPress={() => {
                  void choose($, was => flip(was, 'hasColor'))
                }}
              />
              <Button
                key="glyphs"
                label={`Signes : ${yesNo(now.hasGlyphs)}`}
                onPress={() => {
                  void choose($, was => flip(was, 'hasGlyphs'))
                }}
              />
              <Button
                key="orbits"
                label={`Orbites : ${yesNo(now.hasOrbits)}`}
                onPress={() => {
                  void choose($, was => flip(was, 'hasOrbits'))
                }}
              />
              <Button
                key="constellation"
                label={`Constellation : ${yesNo(now.hasConstellation)}`}
                onPress={() => {
                  void choose($, was => flip(was, 'hasConstellation'))
                }}
              />
            </Box>
          </Box>
        ) : null}
        <Text bold>Autour de la conversation</Text>
        <Box flexDirection="column">
          <Button
            key="band"
            label={`Bande animée au-dessus de la saisie : ${yesNo(now.hasBand)}`}
            onPress={() => {
              void choose($, was => flip(was, 'hasBand'))
            }}
          />
          <Button
            key="beacon"
            label={`Repère dans le pied de la saisie : ${yesNo(now.hasBeacon)}`}
            onPress={() => {
              void choose($, was => flip(was, 'hasBeacon'))
            }}
          />
          <Button
            key="mark"
            label={`Rail et marques sur les messages : ${yesNo(now.hasMark)}`}
            onPress={() => {
              void choose($, was => flip(was, 'hasMark'))
            }}
          />
          <Button
            key="icon"
            label={`Icône pendant le travail : ${yesNo(now.hasIcon)}`}
            onPress={() => {
              void choose($, was => flip(was, 'hasIcon'))
            }}
          />
        </Box>
        <Text bold>Réglages</Text>
        <Box flexDirection="column">
          <Button
            key="still"
            label={now.isStill ? 'Image fixe : oui (cliquer pour animer)' : 'Image fixe : non (cliquer pour figer)'}
            onPress={() => {
              void choose($, was => ({ ...was, isStill: !was.isStill }))
            }}
          />
          <Button
            key="reactive"
            label={
              now.isReactive
                ? 'Réagit au travail de Claude : oui'
                : 'Réagit au travail de Claude : non'
            }
            onPress={() => {
              void choose($, was => ({ ...was, isReactive: !was.isReactive }))
            }}
          />
        </Box>
        <Box flexDirection="row" gap={1}>
          <Button
            key="veil-less"
            label="Voile −"
            onPress={() => {
              void choose($, was => ({ ...was, veil: clampVeil(veilOf(was) - 0.06) }))
            }}
          />
          <Button
            key="veil-more"
            label="Voile +"
            onPress={() => {
              void choose($, was => ({ ...was, veil: clampVeil(veilOf(was) + 0.06) }))
            }}
          />
          <Button
            key="veil-auto"
            label="Voile auto"
            onPress={() => {
              void choose($, was => ({ ...was, veil: null }))
            }}
          />
        </Box>
        <Box flexDirection="row" gap={1}>
          <Button
            key="blur-less"
            label="Flou −"
            onPress={() => {
              void choose($, was => ({ ...was, blur: clampBlur(blurOf(was) - 4) }))
            }}
          />
          <Button
            key="blur-more"
            label="Flou +"
            onPress={() => {
              void choose($, was => ({ ...was, blur: clampBlur(blurOf(was) + 4) }))
            }}
          />
          <Button
            key="blur-auto"
            label="Flou auto"
            onPress={() => {
              void choose($, was => ({ ...was, blur: null }))
            }}
          />
        </Box>
        <Text dimColor>
          Flou {blurOf(now)} : le verre dépoli des panneaux ; 0 laisse le décor net derrière le texte.
        </Text>
        <Text dimColor>
          Voile {percent(veil)} : plus il est fort, plus le texte est lisible et moins le décor se voit.
        </Text>
      </Box>
    )
  })
}
