# CLAUDE.md

An Orca plugin with one theme: Solarized Plus Light, for the app, the editor and the terminal. All data files, no code runs.

## Language

Everything in this repository is written in English: code, comments, docs, commit messages.

## Layout

- `orca-plugin.json`: manifest (`data` execution profile, no capabilities).
- `themes/solarized-plus-light.json`: app tokens and syntax (`tokenColors`).
- `terminal/solarized-plus-light.json`: the 16 ANSI colors, background, foreground, cursor and selection.
- `src/contrast.mjs`: Orca's contrast rules. `scripts/check-contrast.mjs` is its CLI.
- `tests/`: `node --test` checks.
- `assets/`: icon (PNG, square, at least 128) and cover (WEBP, 16:10, under 1 MB).

## Rules for theme changes

- Orca drops both tokens of a pair when their contrast is below 4.5 (3 for git decorations, 2 for rings) and falls back to its default light colors, which looks like white panels. Run `npm run contrast` and `npm test` after every color change.
- Only tokens in Orca's public list are accepted. Unknown ones fail `orca plugin validate .` in strict mode and are ignored when installed.
- Colors in `tokens` and `tokenColors` are hex. The terminal file is its own schema (`schemaVersion` 1).
- Keep grays warm (olive). The Solarized blue-green grays tint tabs and icons blue, because Orca derives some surfaces from `--foreground`.

## Release

A released version is never rebuilt with different bytes. For any change after a release: bump `version` in `orca-plugin.json` and `package.json`, commit, tag `vX.Y.Z` and push the tag. The repository has the `orca-plugin` topic, and Orca's indexer lists tagged versions (status at `https://www.onorca.dev/plugins/TiagoDanin/orca-solarized-plus`).

## Commits

Conventional Commits, one line, English, lowercase, imperative, scope required: `type(scope): description`, 72 characters at most. No trailers or attribution lines.
