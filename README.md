# Empyrée

**An animated, immersive theme for the Claude Code desktop app.** Five living backdrops behind the
conversation, frosted glass tinted to match, a rail of light along Claude's answers, and a small
ringed planet that orbits while Claude works.

[Version française](README.fr.md)

![Empyrée in the Claude desktop app, Astre ambiance in gold: a hand reaching for a ringed planet behind the conversation](docs/images/screenshot-astre.jpg)

<sub>Screenshot of the Claude desktop app with the default settings. The conversation text is
blurred on purpose. In the app the scene moves: stars twinkle, the planet turns, and everything
quickens while Claude works.</sub>

![Empyrée around the messages: a star and a hairline above yours, a planet and a rail of light along Claude's answers](docs/images/screenshot-messages.jpg)

<sub>Around the conversation: a star and a hairline above your messages, a planet and a rail of
light along Claude's answers. Screenshot of the app, text blurred on purpose.</sub>

## What you get

- **Five ambiances**, each a hand-built animated SVG scene with its own colour palette:
  Genèse, Astre, Ignis, Nyx and Iris.
- **Five tints for Astre**: gold, pink, ice, jade and amethyst. The tint recolours the scene, the
  accent colour and the glass.
- **Tinted glass**: the message box, the sidebar and the panels take the colour of the night
  behind them. You choose how opaque and how blurred.
- **Ornaments around the conversation**: a planet and a hairline above each answer, a rail of
  light down its side, a star above your own messages, a small orbit in the foot of the message
  box, and an optional horizon above it.
- **It reacts**: the scene speeds up while Claude works and blooms once when a turn ends. You can
  also freeze it into a still image.
- **One setting for every session**: change something in one session and the others follow within
  a few seconds.

## The five ambiances

<table>
  <tr>
    <td><img src="docs/images/scene-astre.jpg" alt="Astre: a hand reaching for a ringed planet in a starry night"><br><b>Astre</b> (default): a hand reaching for a ringed planet, orbits, a river of stars.</td>
    <td><img src="docs/images/scene-genese.jpg" alt="Genèse: two hands about to touch in a pale sky"><br><b>Genèse</b>: a painted sky, two hands, a spark. Light and soft.</td>
  </tr>
  <tr>
    <td><img src="docs/images/scene-ignis.jpg" alt="Ignis: orange strokes of fire on deep blue"><br><b>Ignis</b>: strokes of orange fire on deep blue, seen through a grid of characters.</td>
    <td><img src="docs/images/scene-nyx.jpg" alt="Nyx: a spray of white and lavender dust on black"><br><b>Nyx</b>: a spray of white and lavender dust on black.</td>
  </tr>
  <tr>
    <td><img src="docs/images/scene-iris.jpg" alt="Iris: the same spray of dust, iridescent"><br><b>Iris</b>: the same spray, iridescent: blue, gold, pink.</td>
    <td></td>
  </tr>
</table>

### Astre in four more tints

![Astre in pink, ice, jade and amethyst](docs/images/preview-tints.jpg)

<sub>Preview renders. Pink, ice, jade, amethyst.</sub>

## Install

You need the Claude desktop app (Code tab) or Claude Code in a terminal, in a version that
supports mods. Empyrée was built and tested on Claude Code 2.1.325.

**In the desktop app**: click **+** next to the message box, then **Plugins**, **Add marketplace**
with `XdreaMs404/claude-code-empyree`, then **Add plugin**.

**At the prompt of a terminal session**:

```
/plugin install empyree --marketplace XdreaMs404/claude-code-empyree
```

**From a shell**:

```bash
claude plugin install empyree --marketplace XdreaMs404/claude-code-empyree
```

Answer `y` to add the marketplace, then pick the **user** scope so the theme applies to every
session. Sessions that are already open pick it up after `/reload-plugins`.

The backdrop is drawn by the desktop app. A terminal draws no theme, so there the mod stays quiet.

## Use it

Type `/ambiance` to open the settings panel, where every option is a button.

Or type a word after it. The interface speaks French; every word also has an English form.

| Type | English form | What it does |
| --- | --- | --- |
| `/ambiance astre` (`genese`, `ignis`, `nyx`, `iris`) | `genesis` | Pick an ambiance |
| `/ambiance suivante` | `next` | Go to the next ambiance |
| `/ambiance teinte or` (`rose`, `glace`, `jade`, `amethyste`) | `tint gold` (`pink`, `ice`, `jade`, `amethyst`) | Tint Astre |
| `/ambiance voile 40` | `veil 40` | Opacity of the glass over the scene, 15 to 92 (`auto` for the ambiance's own) |
| `/ambiance flou 4` | `blur 4` | Blur of the glass, 0 to 40 (`auto` for the ambiance's own) |
| `/ambiance verre` | `glass` | Tinted glass on or off (Astre) |
| `/ambiance calme` | `still` | Freeze the scene into a still image |
| `/ambiance animee` | `animated` | Let it move again |
| `/ambiance reactif` | `reactive` | React to Claude's work, or not |
| `/ambiance signes` | `glyphs` | The grid of characters in Astre, on or off |
| `/ambiance orbites` | `orbits` | The orbits around the planet, on or off |
| `/ambiance constellation` | `constellation` | The constellation, on or off |
| `/ambiance marque` | `mark` | The planet, rail and star on messages, on or off |
| `/ambiance repere` | `beacon` | The small orbit in the foot of the message box, on or off |
| `/ambiance icone` | `icon` | The planet on the working line, on or off |
| `/ambiance bande` | `band` | The horizon above the message box, on or off |

### Defaults

A fresh install opens on Astre in gold, animated and reactive, glass at 40 % opacity with a blur
of 4, tinted glass on, marks, beacon and icon on, horizon off.

## Good to know

- The theme can colour the message box but not reshape it: its outline and buttons stay the
  app's.
- The planet replaces the app's working mark while Claude thinks. Once Claude runs tools, the app
  draws its own mark on the step line and a mod cannot replace it there.
- Ornaments around the conversation are drawn in the desktop app only. The mobile app should draw
  the backdrop too, but that has not been tested.
- Mods are a young part of Claude Code. A future version of the app may change what a theme is
  allowed to draw.

## Make it yours

Everything lives in [`empyree/`](empyree):

- `hooks/register.tsx`: the ambiances (`LOOKS`), the defaults (`DEFAULTS`), the glass colours
  (`GLASS`), the `/ambiance` command and the panel.
- `hooks/ornaments.ts`: the small SVG drawings around the conversation.
- `hooks/scenes.ts`: the five scenes and their colour palettes, as SVG text.
- `tests/`: what the theme promises, as tests.

To work on a copy:

```bash
git clone https://github.com/XdreaMs404/claude-code-empyree
claude --plugin-dir claude-code-empyree/empyree
```

```bash
claude plugin validate claude-code-empyree/empyree
```

```bash
claude plugin test claude-code-empyree/empyree
```

## Remove

```bash
claude plugin uninstall empyree@empyree
```

```bash
claude plugin marketplace remove empyree
```

## Credits and licence

[MIT](LICENSE). The scenes and ornaments are original SVG drawings made for this theme. The hands
in Genèse and Astre are redrawn after Michelangelo's *Creation of Adam* (public domain).

Empyrée is a community project. It is not made or endorsed by Anthropic.
