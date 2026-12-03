import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { contrast, failingPairs } from '../src/contrast.mjs'

const read = (path) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'))
const manifest = read('orca-plugin.json')
const theme = read('themes/solarized-plus-light.json')
const terminal = read('terminal/solarized-plus-light.json')

test('contrast matches the WCAG reference values', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(1), '21.0')
  assert.equal(contrast('#777777', '#777777').toFixed(1), '1.0')
})

test('app theme declares the two tokens Orca requires', () => {
  assert.equal(theme.base, 'light')
  assert.ok(theme.tokens['--background'])
  assert.ok(theme.tokens['--foreground'])
})

test('no token pair falls under the contrast Orca enforces', () => {
  assert.deepEqual(failingPairs(theme.tokens), [])
})

test('every color in the theme is a hex value', () => {
  for (const [name, value] of Object.entries(theme.tokens)) {
    assert.match(value, /^#[0-9a-f]{6}$/i, name)
  }
  for (const rule of theme.tokenColors) {
    const fg = rule.settings.foreground
    if (fg) assert.match(fg, /^#[0-9a-f]{6}$/i, rule.name)
  }
})

test('terminal palette defines all 16 ANSI colors', () => {
  const names = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
  for (const n of names) {
    assert.match(terminal.terminal[n], /^#[0-9a-f]{6}$/i, n)
    const bright = `bright${n[0].toUpperCase()}${n.slice(1)}`
    assert.match(terminal.terminal[bright], /^#[0-9a-f]{6}$/i, bright)
  }
})

test('terminal text is readable on its background', () => {
  const { background, foreground } = terminal.terminal
  assert.ok(contrast(background, foreground) >= 7)
})

test('manifest points at files that exist', () => {
  for (const t of manifest.contributes.themes) read(t.path)
  for (const t of manifest.contributes.terminalThemes) read(t.path)
})
