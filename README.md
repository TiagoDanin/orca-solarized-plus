# Solarized Plus for Orca

Solarized Light for [Orca](https://orca.dev): app, editor and terminal in one theme. It starts from the official Solarized Light port and changes what made it hard to read: heavy borders, gray terminal text, washed-out ANSI colors and white panels on some screens.

![Solarized Plus Light](assets/cover.webp)

## Install

From Orca: open Settings, Plugins, search for `Solarized Plus`, then press Install. Or from a terminal:

```
orca plugin install TiagoDanin/orca-solarized-plus
```

Then pick the theme in two places:

- Settings, Appearance, Light theme: **Solarized Plus Light**.
- Settings, Appearance, terminal theme: **Solarized Plus Light**.

The plugin only has data files, so Orca installs it without asking for access.

## What changes from the stock Solarized Light

| Area | Stock | Solarized Plus |
| --- | --- | --- |
| Borders and inputs | `#93a1a1` | `#e6dfc9` and `#e0d9c2` |
| App text | `#586e75` | `#403f33` (warm olive, no blue tint) |
| Secondary text | `#435b63` | `#686550` |
| Sidebar, cards | `#eee8d5` | `#f5eedb` |
| Terminal text | `#657b83` | `#375058` |
| Terminal `brightBlack` (dim text) | `#002b36` | `#52696f` |
| ANSI green, yellow, cyan, blue | `#859900` `#b58900` `#2aa198` `#268bd2` | `#566600` `#7d5c00` `#137069` `#145f96` |

It also sets every public Orca theme token (tabs, split dividers, chat, diff, git decorations, charts), so no screen depends on Orca's defaults. Syntax colors cover diffs, CSS selectors, parameters and Markdown lists on top of the usual scopes.

## Contrast

Orca checks the contrast of token pairs, such as `--background` with `--muted-foreground`, and requires 4.5. When a pair fails it drops both tokens and falls back to its default colors, which shows as white panels. This theme keeps every pair above the limit, and the repository checks it:

```
npm run contrast
```

If you change a color, run it before you publish.

## Development

```
npm test            # node --test: tokens, terminal palette, contrast
npm run contrast    # lists the token pairs Orca would drop
npm run validate    # orca plugin validate .
```

Load it in a running Orca while you edit:

```
orca plugin dev load .
```

Orca reloads the theme when the files change. A published version is never rebuilt with different files, so bump `version` in `orca-plugin.json` and push a new `vX.Y.Z` tag for any change.

## Credits

Based on the Solarized Light port in [stablyai/orca-plugins](https://github.com/stablyai/orca-plugins/tree/main/plugins/solarized-light-theme) and on the [Solarized](https://ethanschoonover.com/solarized/) palette by Ethan Schoonover. The [better-solarized](https://github.com/edheltzel/vscode-better-solarized) VS Code theme guided the syntax colors. MIT, see [LICENSE](LICENSE).
