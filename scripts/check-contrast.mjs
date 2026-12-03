#!/usr/bin/env node
// Usage: node scripts/check-contrast.mjs [theme.json ...]
// Prints every token pair Orca would drop for low contrast. Exit code 1 on any failure.
import { readFileSync } from 'node:fs'
import { failingPairs } from '../src/contrast.mjs'

const files = process.argv.slice(2)
if (files.length === 0) files.push('themes/solarized-plus-light.json')

let failures = 0
for (const file of files) {
  const { tokens } = JSON.parse(readFileSync(file, 'utf8'))
  const failed = failingPairs(tokens)
  for (const f of failed) {
    console.error(`${file}: ${f.surface} ${tokens[f.surface]} / ${f.text} ${tokens[f.text]} = ${f.ratio.toFixed(2)} (min ${f.min})`)
  }
  failures += failed.length
  if (failed.length === 0) console.log(`${file}: all pairs pass`)
}
process.exit(failures ? 1 : 0)
