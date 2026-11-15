import type { RenderSurface, ThemeSetArgs } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

// A slash command as the person types it at the prompt.
const typed = (args: string) =>
  ({
    command: 'ambiance',
    args,
    origin: { kind: 'composer' },
    presentation: { isFullscreen: false, columns: 120 },
  }) as const

const backdrop = (scene: string) =>
  ({
    plugin: 'empyree',
    component: 'Backdrop',
    requestId: 'backdrop',
    props: { scene, plugin: 'empyree', glass: { blur: 2, opacity: 0.58 } },
  }) as const

test('a session paints what was stored, and /ambiance changes it', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  mock.store(on, { prefs: { ambiance: 'astre', isStill: false, isReactive: true, veil: null } })
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  // Astre's panels are frosted glass in the hue of its night.
  const astre = sets.at(-1)?.backdrop
  expect(astre && 'scene' in astre ? astre.scene : '').toBe('astre')
  const glass = astre && 'glass' in astre && astre.glass ? astre.glass : { blur: -1, opacity: -1 }
  expect(glass.blur).toBe(4)
  expect(glass.opacity).toBe(0.4)
  expect(/^#[0-9a-f]{6}$/.test(String(glass.tint))).toBe(true)

  const ran = await $.command.run(typed('Ignis'))
  expect(ran.text).toMatch(/Ignis/)
  expect(sets.at(-1)?.backdrop).toEqual({ scene: 'ignis', glass: { blur: 2, opacity: 0.52 } })

  await $.command.run(typed('voile 40'))
  expect(sets.at(-1)?.backdrop).toEqual({ scene: 'ignis', glass: { blur: 2, opacity: 0.4 } })

  const frosted = await $.command.run(typed('flou 18'))
  expect(frosted.text).toMatch(/flou 18/)
  expect(sets.at(-1)?.backdrop).toEqual({ scene: 'ignis', glass: { blur: 18, opacity: 0.4 } })
  await $.command.run(typed('flou auto'))

  // The choice is kept: the next session starts on it.
  sets.length = 0
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(sets.at(-1)?.backdrop).toEqual({ scene: 'ignis', glass: { blur: 2, opacity: 0.4 } })
})

test('each scene draws as one Svg within the size a surface takes', async ($, on) => {
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  mock.store(on, {})
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const scene of ['genese', 'astre', 'ignis', 'nyx', 'iris']) {
    for (const surface of ['desktop', 'mobile'] as const) {
      const ui = await $.ui.mount({ ...backdrop(scene), surface })
      const svg = await ui.find({ type: 'Svg' })
      const source = String(svg?.props.source)

      expect(source.startsWith('<svg ')).toBe(true)
      expect(source.includes('class="idle"')).toBe(true)
      expect(source.length < 131072).toBe(true)
      await ui.unmount()
    }
  }
})

test('a value an earlier version stored is read safely, and calme stills the scene', async ($, on) => {
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  mock.store(on, { prefs: { ambiance: 'aurore', veil: 7 } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.command.run(typed('calme'))

  const ui = await $.ui.mount({ ...backdrop('genese'), surface: 'desktop' })
  const svg = await ui.find({ type: 'Svg' })

  expect(String(svg?.props.source).includes('class="idle still"')).toBe(true)
  await ui.unmount()
})

test('Astre takes a tint and loses what is switched off, the scene keeping its size', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  // What a version before the tints stored: no tint, no switch.
  mock.store(on, { prefs: { ambiance: 'astre', isStill: false, isReactive: true, veil: null } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const gold = await $.ui.mount({ ...backdrop('astre'), surface: 'desktop' })
  const before = String((await gold.find({ type: 'Svg' }))?.props.source)
  expect(before.includes('class="idle"')).toBe(true)
  expect(before.includes('#f3943f')).toBe(true)
  await gold.unmount()

  const ran = await $.command.run(typed('teinte Améthyste'))
  expect(ran.text).toMatch(/améthyste/)
  expect(JSON.stringify(sets.at(-1)?.colors) === JSON.stringify(sets.at(0)?.colors)).toBe(false)
  await $.command.run(typed('signes'))
  await $.command.run(typed('orbites'))

  const violet = await $.ui.mount({ ...backdrop('astre'), surface: 'desktop' })
  const after = String((await violet.find({ type: 'Svg' }))?.props.source)
  expect(after.includes('class="idle ng no"')).toBe(true)
  expect(after.includes('#f3943f')).toBe(false)
  expect(after.length).toBe(before.length + ' ng no'.length)
  expect(/^[\x20-\x7e]*$/.test(after)).toBe(true)
  await violet.unmount()

  // A switch flips without the theme being sent again.
  const sent = sets.length
  await $.command.run(typed('constellation'))
  expect(sets.length).toBe(sent)
})

const BAND = {
  plugin: 'empyree',
  component: 'AbovePrompt',
  requestId: 'above-prompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: true,
    maxRows: 12,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 12 },
    view: {},
  },
} as const

const reply = (isFirstOfReply: boolean) =>
  ({
    plugin: 'empyree',
    component: 'AssistantMessage',
    requestId: isFirstOfReply ? 'm1' : 'm2',
    props: { text: 'Bonjour', isFirstOfReply },
  }) as const

const PROMPT = {
  plugin: 'empyree',
  component: 'UserMessage',
  requestId: 'u1',
  props: { text: 'Bonjour', origin: { kind: 'composer' }, isExpanded: true },
} as const

const HINT = {
  plugin: 'empyree',
  component: 'PromptHint',
  requestId: 'prompt-hint',
  props: { isDraft: false, isWorking: true, hint: '' },
} as const

const SPINNER = {
  plugin: 'empyree',
  component: 'Spinner',
  requestId: 'main',
  props: { word: 'Working', message: null, suffix: '…', mode: 'thinking' },
} as const

test('the ornaments draw on the desktop around what the engine draws', async ($, on) => {
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  // Stands for the engine: its own row at each site.
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })
  mock.store(on, { prefs: { ambiance: 'astre', tint: 'jade', hasBand: true } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const band = await $.ui.mount({ ...BAND, surface: 'desktop' })
  const line = await band.find({ type: 'Svg' })
  expect(String(line?.props.source).includes('class="work"')).toBe(true)
  expect(line?.props.isInteractive === true).toBe(false)
  expect(/^[\x20-\x7e]*$/.test(String(line?.props.source))).toBe(true)
  await band.unmount()

  // Every block of a reply runs along the rail; the one that opens it carries the mark as well.
  const first = await $.ui.mount({ ...reply(true), surface: 'desktop' })
  expect(String((await first.find({ type: 'Svg' }))?.props.source).includes('offset-path')).toBe(true)
  expect((await first.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine')
  await first.unmount()

  const later = await $.ui.mount({ ...reply(false), surface: 'desktop' })
  const thread = String((await later.find({ type: 'Svg' }))?.props.source)
  expect(thread.includes('offset-path')).toBe(false)
  expect(thread.includes('userSpaceOnUse')).toBe(true)
  expect((await later.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine')
  await later.unmount()

  const prompt = await $.ui.mount({ ...PROMPT, surface: 'desktop' })
  expect((await prompt.find({ type: 'Svg' })) == null).toBe(false)
  expect((await prompt.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine')
  await prompt.unmount()

  // The beacon stands in the line's place: the desktop's own hint is empty.
  const hint = await $.ui.mount({ ...HINT, surface: 'desktop' })
  expect(String((await hint.find({ type: 'Svg' }))?.props.source).includes('class="work"')).toBe(true)
  expect((await hint.find({ type: 'Text', text: /orbite/ }))?.text).toBe('En orbite')
  await hint.unmount()

  const spinner = await $.ui.mount({ ...SPINNER, surface: 'desktop' })
  expect((await spinner.find({ type: 'Svg' })) == null).toBe(false)
  expect((await spinner.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine')
  await spinner.unmount()

  // The terminal has no Svg: the engine's own row stands.
  const plain = await $.ui.mount({ ...reply(true), surface: 'terminal' })
  expect((await plain.find({ type: 'Text', text: /engine/ }))?.text).toBe('engine')
  await plain.unmount()

  // Each one is switched off by a word.
  await $.command.run(typed('bande'))
  await $.command.run(typed('repère'))
  await $.command.run(typed('marque'))
  await $.command.run(typed('icone'))

  for (const site of [BAND, HINT, reply(true), reply(false), PROMPT, SPINNER]) {
    const off = await $.ui.mount({ ...site, surface: 'desktop' })
    expect((await off.find({ type: 'Svg' })) == null).toBe(true)
    await off.unmount()
  }
})

test('each ornament is a tree the desktop takes around the node the engine draws', async ($, on) => {
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  mock.store(on, { prefs: { ambiance: 'astre', hasBand: true } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  // Nothing stands for the engine here: `next(e)` answers its own node, and a site that refuses
  // the tree around it (a width on the Box over a message's node, say) leaves no drawing of ours.
  for (const site of [PROMPT, reply(true), reply(false), SPINNER]) {
    const ui = await $.ui.mount({ ...site, surface: 'desktop' })
    expect((await ui.find({ type: 'Svg' })) == null).toBe(false)
    await ui.unmount()
  }
})

test('a choice made in another session is taken up when a turn starts', async ($, on) => {
  const sets: ThemeSetArgs[] = []
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  // The store as a file every session reads: what one writes, the next read of another finds.
  let file: unknown = { ambiance: 'astre', hasBand: true }
  on('store.get', () => ({ value: file }))
  on('store.set', (_, e) => {
    file = e.value

    return { value: undefined }
  })
  // An app draws this session, so it also looks for a new choice on a clock.
  on('session.surfaces', () => ({ value: ['desktop'] }))
  const clock = mock.clock(on)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const shown = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect((await shown.find({ type: 'Svg' })) == null).toBe(false)
  await shown.unmount()

  // Another session stores its choice: no band, the rose tint.
  file = { ambiance: 'astre', tint: 'rose', hasBand: false }
  const sent = sets.length
  await $.turn.start({ text: 'Bonjour', turnId: 't1' })
  expect(sets.length).toBe(sent + 1)

  const hidden = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect((await hidden.find({ type: 'Svg' })) == null).toBe(true)
  await hidden.unmount()

  // With nothing new stored, the next turn sends nothing.
  await $.turn.start({ text: 'Encore', turnId: 't2' })
  expect(sets.length).toBe(sent + 1)

  // With no turn at all, the clock finds the next choice by itself.
  file = { ambiance: 'astre', tint: 'jade', hasBand: true }
  await clock.advance(6000)
  expect(sets.length).toBe(sent + 2)
})

test('English words choose what the French ones do', async ($, on) => {
  mock.store(on, { prefs: { ambiance: 'nyx' } })
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('ui.status', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.surfaces', () => ({ value: [] }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect((await $.command.run(typed('genesis'))).text).toMatch(/Genèse/)
  expect((await $.command.run(typed('tint ice'))).text).toMatch(/Astre \(glace\)/)
  expect((await $.command.run(typed('Tint Amethyst'))).text).toMatch(/Astre \(améthyste\)/)
  expect((await $.command.run(typed('blur 12'))).text).toMatch(/flou 12/)
  expect((await $.command.run(typed('veil 60'))).text).toMatch(/voile 60 %/)
  expect((await $.command.run(typed('band'))).text).toMatch(/bande oui/)
  expect((await $.command.run(typed('still'))).text).toMatch(/image fixe/)
  expect((await $.command.run(typed('animated'))).text).toMatch(/animée/)
})

test('the line that says nobody draws the theme goes once an app attaches', async ($, on) => {
  mock.store(on, { prefs: { ambiance: 'astre' } })
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.attach', (_, e) => ({ clientId: e.clientId }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  // What the status line shows, in order: a text, or undefined once it is cleared.
  const lines: (string | undefined)[] = []
  on('ui.status', (_, e) => {
    lines.push(e.text)

    return { value: undefined }
  })
  // The engine as it answers: nobody draws the theme until an app has joined the session.
  let roster: RenderSurface[] = []
  let asked = 0
  on('session.surfaces', () => ({ value: roster }))
  on('theme.set', () => {
    asked += 1

    return roster.length > 0
      ? { value: { isDrawn: true, requestId: 'backdrop' } }
      : { value: { isDrawn: false, requestId: 'backdrop', reason: 'no attached client draws themes' } }
  })

  // The session starts before its app has joined: the line says why nothing draws.
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(lines.at(-1)).toMatch(/no attached client/)

  // The app joins: the theme is asked again, and the line is cleared.
  roster = ['desktop']
  await $.session.attach({ surface: 'desktop', clientId: 'desktop:default' })
  expect(lines.at(-1)).toBe(undefined)

  // Drawn now, the theme is not sent again when another client joins or a turn starts.
  const sent = asked
  await $.session.attach({ surface: 'mobile', clientId: 'mobile:default' })
  await $.turn.start({ text: 'Bonjour', turnId: 't1' })
  expect(asked).toBe(sent)
})

test('a line left by a start with no app goes at the next turn at the latest', async ($, on) => {
  mock.store(on, { prefs: { ambiance: 'astre' } })
  on('command.register', () => ({ value: { command: 'ambiance' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  const lines: (string | undefined)[] = []
  on('ui.status', (_, e) => {
    lines.push(e.text)

    return { value: undefined }
  })
  let roster: RenderSurface[] = []
  on('session.surfaces', () => ({ value: roster }))
  on('theme.set', () =>
    roster.length > 0
      ? { value: { isDrawn: true, requestId: 'backdrop' } }
      : { value: { isDrawn: false, requestId: 'backdrop', reason: 'no attached client draws themes' } },
  )
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(lines.at(-1)).toMatch(/no attached client/)

  // The app joined without the mod being told: the next message clears the line.
  roster = ['desktop']
  await $.turn.start({ text: 'Bonjour', turnId: 't1' })
  expect(lines.at(-1)).toBe(undefined)
})
