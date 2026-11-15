// The small drawings around the conversation: a band above the prompt and a beacon in its foot, a
// mark and a rail on each reply, a mark on each of the person's messages, an icon beside the line
// that says Claude is working. Each is one SVG the app draws as an image,
// so it is plain ASCII, loads nothing and animates with CSS alone.
//
// None has a viewBox: a drawing takes the width it is given, and what must follow that width is
// written in percent (positions) or in vw (movement), which an SVG image reads off its own box.

import type { Ambiance, Tint } from '../types'
import { ASTRE_TINTS } from './scenes'

/** The colours an ornament is drawn in, taken from the look in place. */
export type Tone = {
  /** The look's accent. */
  accent: string
  /** A paler accent, for what glows. */
  light: string
  /** Hairlines and far stars. */
  line: string
  /** The brightest point: white on a dark look, a deep accent on a light one. */
  bright: string
}

const TONES: Record<Exclude<Ambiance, 'astre'>, Tone> = {
  genese: { accent: '#a8691f', light: '#c08a45', line: '#6b7a8c', bright: '#7d4a10' },
  ignis: { accent: '#ff8533', light: '#ffd0a6', line: '#c9c2b5', bright: '#ffffff' },
  nyx: { accent: '#a9a2ff', light: '#dedbff', line: '#c9c9d8', bright: '#ffffff' },
  iris: { accent: '#5aa8ff', light: '#cfe4ff', line: '#c9c9d8', bright: '#ffffff' },
}

/** The tones of the look in place; Astre's follow its tint. */
export const toneOf = (ambiance: Ambiance, tint: Tint): Tone => {
  if (ambiance !== 'astre') {
    return TONES[ambiance]
  }
  const { accent, light, line } = ASTRE_TINTS[tint]

  return { accent, light, line, bright: '#ffffff' }
}

const HEAD = '<svg xmlns="http://www.w3.org/2000/svg" class="'
const REST =
  '.still *{animation:none!important}@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
const SPARK = 'M0-17Q.9-.9 17 0Q.9 .9 0 17Q-.9 .9-17 0Q-.9-.9 0-17z'

const globe = (id: string, tone: Tone): string =>
  `<radialGradient id="${id}" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/>` +
  `<stop offset=".5" stop-color="${tone.light}"/><stop offset="1" stop-color="${tone.accent}"/></radialGradient>`

const glow = (id: string, tone: Tone): string =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${tone.accent}" stop-opacity=".5"/>` +
  `<stop offset="1" stop-color="${tone.accent}" stop-opacity="0"/></radialGradient>`

/** Where the far stars of the band sit: percent across, pixels down, radius. */
const FAR: readonly (readonly [number, number, number])[] = [
  [4, 9, 0.9],
  [11, 24, 0.7],
  [19, 6, 1.1],
  [27, 17, 0.8],
  [38, 5, 0.7],
  [61, 6, 0.8],
  [72, 16, 1],
  [80, 5, 0.7],
  [89, 22, 0.8],
  [96, 10, 0.9],
]

export const BAND_HEIGHT = 40

/**
 * The band above the prompt: the limb of a world rising behind the message box, its glow breathing,
 * far stars over it and a small ringed world crossing the sky; while Claude works the glow
 * quickens, sparks rise off the limb and a comet runs the sky.
 */
export const band = (tone: Tone, isWorking: boolean, isStill: boolean): string =>
  `${HEAD}${isWorking ? 'work' : 'idle'}${isStill ? ' still' : ''}"><style>` +
  '.g{animation:g 60s linear infinite}@keyframes g{from{transform:translateX(-4vw)}to{transform:translateX(104vw)}}' +
  '.work .g{animation-duration:18s}.still .g{transform:translateX(76vw)}' +
  '.b{animation:b 30s ease-in-out infinite alternate}@keyframes b{from{transform:translateY(6px)}to{transform:translateY(-3px)}}' +
  '.work .b{animation-duration:9s}' +
  ".m{offset-path:path('M9.5 0A9.5 2.8 0 1 1 -9.5 0A9.5 2.8 0 1 1 9.5 0');offset-rotate:0deg;animation:m 3.8s linear infinite}" +
  '@keyframes m{to{offset-distance:100%}}.work .m{animation-duration:1.5s}' +
  '.t{animation:t 3.8s ease-in-out infinite alternate}@keyframes t{from{opacity:.14}to{opacity:.9}}' +
  '.t1{animation-delay:-1.2s;animation-duration:2.9s}.t2{animation-delay:-2.3s;animation-duration:4.7s}' +
  '.u{animation:u 7s ease-in-out infinite alternate}@keyframes u{from{opacity:.5}to{opacity:.95}}' +
  '.work .u{animation-duration:1.5s}.still .u{opacity:.7}' +
  '.c{opacity:0}.work .c{opacity:1;animation:c 2.6s cubic-bezier(.45,0,.25,1) infinite}' +
  '@keyframes c{from{transform:translateX(-14vw)}to{transform:translateX(114vw)}}.still .c{opacity:0}' +
  '.r{opacity:0}.work .r{animation:r 2.1s ease-out infinite}.work .r1{animation-delay:-.7s}.work .r2{animation-delay:-1.4s}' +
  '@keyframes r{0%{opacity:0;transform:translateY(0)}18%{opacity:.95}100%{opacity:0;transform:translateY(-24px)}}' +
  '.still .r{opacity:0}' +
  '.work .l{animation:l 1.2s ease-in-out infinite alternate}@keyframes l{from{opacity:.55}to{opacity:1}}' +
  `${REST}</style><defs>` +
  `<radialGradient id="u"><stop offset="0" stop-color="${tone.light}" stop-opacity=".8"/>` +
  `<stop offset=".3" stop-color="${tone.accent}" stop-opacity=".42"/>` +
  `<stop offset=".62" stop-color="${tone.accent}" stop-opacity=".13"/>` +
  `<stop offset="1" stop-color="${tone.accent}" stop-opacity="0"/></radialGradient>` +
  `<linearGradient id="a"><stop offset=".2" stop-color="${tone.line}" stop-opacity="0"/>` +
  `<stop offset=".33" stop-color="${tone.light}" stop-opacity=".55"/>` +
  `<stop offset=".5" stop-color="${tone.bright}" stop-opacity=".95"/>` +
  `<stop offset=".67" stop-color="${tone.light}" stop-opacity=".55"/>` +
  `<stop offset=".8" stop-color="${tone.line}" stop-opacity="0"/></linearGradient>` +
  `<linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="${tone.accent}" stop-opacity=".3"/>` +
  `<stop offset=".1" stop-color="${tone.accent}" stop-opacity="0"/></linearGradient>` +
  `<linearGradient id="b"><stop offset="0" stop-color="${tone.light}" stop-opacity="0"/>` +
  `<stop offset="1" stop-color="${tone.bright}"/></linearGradient>` +
  `${globe('p', tone)}${glow('h', tone)}</defs>` +
  '<ellipse class="u" cx="50%" cy="41" rx="46%" ry="30" fill="url(#u)"/>' +
  '<ellipse cx="50%" cy="112" rx="62%" ry="88" fill="url(#s)"/>' +
  '<ellipse class="l" cx="50%" cy="112" rx="62%" ry="88" fill="none" stroke="url(#a)" stroke-width="1.2"/>' +
  FAR.map(
    ([x, y, r], i) =>
      `<circle class="t t${i % 3}" cx="${x}%" cy="${y}" r="${r}" fill="${i % 2 === 0 ? tone.light : tone.line}"/>`,
  ).join('') +
  [44, 50, 56]
    .map((x, i) => `<circle class="r r${i}" cx="${x}%" cy="${i === 1 ? 25 : 26}" r="1.2" fill="${tone.bright}"/>`)
    .join('') +
  '<g transform="translate(0 8)"><g class="c"><rect x="-120" y="-.9" width="120" height="1.8" rx=".9" fill="url(#b)"/>' +
  `<circle r="8" fill="url(#h)"/><circle r="2.1" fill="${tone.bright}"/></g></g>` +
  '<g transform="translate(0 13)"><g class="g"><g class="b"><circle r="14" fill="url(#h)"/><g transform="rotate(-14)">' +
  `<ellipse rx="9.5" ry="2.8" fill="none" stroke="${tone.light}" stroke-width=".9" opacity=".75"/></g>` +
  '<circle r="4.7" fill="url(#p)"/><g transform="rotate(-14)">' +
  `<circle class="m" r="1.3" fill="${tone.bright}"/></g></g></g></g></svg>`

export const MARK_HEIGHT = 18

/** Where the rail of a reply runs, in pixels from its left edge: under the mark's world. */
const AXIS = 7

/**
 * The mark above a reply: a small ringed world and its moon, and a hairline leaving it that a
 * glint runs along now and then.
 */
export const mark = (tone: Tone, isStill: boolean): string =>
  `${HEAD}${isStill ? 'still' : 'idle'}"><style>` +
  ".m{offset-path:path('M6.6 0A6.6 2.2 0 1 1 -6.6 0A6.6 2.2 0 1 1 6.6 0');offset-rotate:0deg;animation:m 4.2s linear infinite}" +
  '@keyframes m{to{offset-distance:100%}}.still .m{offset-distance:12%}' +
  '.k{opacity:0;animation:k 8s ease-in-out infinite}' +
  '@keyframes k{0%{opacity:0;transform:translateX(0)}6%{opacity:1}55%{opacity:0;transform:translateX(44vw)}100%{opacity:0;transform:translateX(44vw)}}' +
  `${REST}</style><defs>` +
  `<linearGradient id="a"><stop offset="0" stop-color="${tone.accent}" stop-opacity=".9"/>` +
  `<stop offset=".45" stop-color="${tone.line}" stop-opacity=".34"/>` +
  `<stop offset="1" stop-color="${tone.line}" stop-opacity="0"/></linearGradient>` +
  `<linearGradient id="k"><stop offset="0" stop-color="${tone.bright}" stop-opacity="0"/>` +
  `<stop offset="1" stop-color="${tone.bright}"/></linearGradient>${globe('p', tone)}</defs>` +
  '<rect x="20" y="8.5" width="58%" height="1" fill="url(#a)"/>' +
  '<rect class="k" x="20" y="8" width="30" height="2" rx="1" fill="url(#k)"/>' +
  `<circle cx="22%" cy="9" r="1.5" fill="${tone.light}" opacity=".85"/>` +
  `<circle cx="34%" cy="9" r="1.1" fill="${tone.light}" opacity=".55"/>` +
  `<circle cx="44%" cy="9" r=".8" fill="${tone.line}" opacity=".5"/>` +
  `<g transform="translate(${AXIS} 9)"><g transform="rotate(-18)">` +
  `<ellipse rx="6.6" ry="2.2" fill="none" stroke="${tone.light}" stroke-width=".8" opacity=".7"/></g>` +
  '<circle r="3.4" fill="url(#p)"/><g transform="rotate(-18)">' +
  `<circle class="m" r="1.1" fill="${tone.bright}"/></g></g></svg>`

export const RAIL_WIDTH = 14
/** Taller than any reply: the box that holds the rail cuts it at the reply's foot. */
export const RAIL_HEIGHT = 4096

/** The rail down the left of a reply: a thread of light, bright where the reply starts. */
export const rail = (tone: Tone): string =>
  `${HEAD}idle"><defs><linearGradient id="a" gradientUnits="userSpaceOnUse" x2="0" y2="200">` +
  `<stop offset="0" stop-color="${tone.accent}" stop-opacity=".85"/>` +
  `<stop offset="1" stop-color="${tone.line}" stop-opacity=".24"/></linearGradient></defs>` +
  `<rect x="${AXIS - 0.5}" width="1" height="200" fill="url(#a)"/>` +
  `<rect x="${AXIS - 0.5}" y="200" width="1" height="${RAIL_HEIGHT - 200}" fill="${tone.line}" opacity=".24"/></svg>`

export const SENT_HEIGHT = 12

/** The mark above one of the person's messages: a hairline that gathers into a star, at the right. */
export const sent = (tone: Tone, isStill: boolean): string =>
  `${HEAD}${isStill ? 'still' : 'idle'}"><style>` +
  '.s{transform-box:fill-box;transform-origin:center;animation:s 3.4s ease-in-out infinite alternate}' +
  '@keyframes s{from{opacity:.55;transform:scale(.72)}to{opacity:1;transform:scale(1)}}' +
  `${REST}</style><defs>` +
  `<linearGradient id="a"><stop offset="0" stop-color="${tone.line}" stop-opacity="0"/>` +
  `<stop offset=".6" stop-color="${tone.line}" stop-opacity=".32"/>` +
  `<stop offset="1" stop-color="${tone.accent}" stop-opacity=".85"/></linearGradient></defs>` +
  '<rect x="60%" y="5.5" width="37%" height="1" fill="url(#a)"/>' +
  `<circle cx="84%" cy="6" r="1.3" fill="${tone.light}" opacity=".8"/>` +
  `<circle cx="74%" cy="6" r=".9" fill="${tone.line}" opacity=".5"/>` +
  '<svg x="100%" overflow="visible"><g transform="translate(-8 6) scale(.36)">' +
  `<path class="s" d="${SPARK}" fill="${tone.light}"/></g></svg></svg>`

export const BEACON_WIDTH = 30
export const BEACON_HEIGHT = 14

/** The beacon in the prompt's foot: a small orbit, its moon quick while Claude works. */
export const beacon = (tone: Tone, isWorking: boolean, isStill: boolean): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -7 30 14" class="${isWorking ? 'work' : 'idle'}${isStill ? ' still' : ''}"><style>` +
  ".m{offset-path:path('M11 0A11 4 0 1 1 -11 0A11 4 0 1 1 11 0');offset-rotate:0deg;animation:m 6s linear infinite}" +
  '@keyframes m{to{offset-distance:100%}}.work .m{animation-duration:1.4s}.still .m{offset-distance:12%}' +
  '.n{animation-delay:-3s}.work .n{animation-delay:-.7s}.still .n{offset-distance:62%}' +
  `${REST}</style><defs>${globe('p', tone)}</defs>` +
  `<ellipse rx="11" ry="4" fill="none" stroke="${tone.light}" stroke-width=".7" opacity=".55"/>` +
  `<circle r="2.6" fill="url(#p)"/><circle class="m" r="1.2" fill="${tone.bright}"/>` +
  `<circle class="m n" r=".9" fill="${tone.light}"/></svg>`

export const ICON_SIZE = 16

/** The icon beside the working line: a ringed world and a moon going round it. */
export const icon = (tone: Tone, isStill: boolean): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 16 16" class="${isStill ? 'still' : 'idle'}"><style>` +
  ".m{offset-path:path('M6.7 0A6.7 2.5 0 1 1 -6.7 0A6.7 2.5 0 1 1 6.7 0');offset-rotate:0deg;animation:m 1.5s linear infinite}" +
  `@keyframes m{to{offset-distance:100%}}.still .m{offset-distance:12%}${REST}</style>` +
  `<defs>${globe('p', tone)}</defs><g transform="rotate(-20)">` +
  `<ellipse rx="6.7" ry="2.5" fill="none" stroke="${tone.light}" stroke-width=".7" opacity=".6"/></g>` +
  '<circle r="3.3" fill="url(#p)"/><g transform="rotate(-20)">' +
  `<circle class="m" r="1.15" fill="${tone.bright}"/></g></svg>`
