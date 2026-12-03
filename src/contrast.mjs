// Mirrors the contrast rules Orca applies when it loads a theme: a pair whose
// contrast is too low is dropped (both tokens), and the app falls back to its
// default light colors, which shows up as white panels.

const MIN_TEXT = 4.5
const MIN_ICON = 3
const MIN_RING = 2

// [surface, text, minimum]
export const PAIRS = [
  ['--background', '--foreground', MIN_TEXT],
  ['--background', '--muted-foreground', MIN_TEXT],
  ['--editor-surface', '--foreground', MIN_TEXT],
  ['--editor-surface', '--muted-foreground', MIN_TEXT],
  ['--card', '--card-foreground', MIN_TEXT],
  ['--popover', '--popover-foreground', MIN_TEXT],
  ['--primary', '--primary-foreground', MIN_TEXT],
  ['--secondary', '--secondary-foreground', MIN_TEXT],
  ['--muted', '--muted-foreground', MIN_TEXT],
  ['--accent', '--accent-foreground', MIN_TEXT],
  ['--sidebar', '--sidebar-foreground', MIN_TEXT],
  ['--sidebar-accent', '--sidebar-accent-foreground', MIN_TEXT],
  ['--worktree-sidebar-active', '--sidebar-foreground', MIN_TEXT],
  ['--tab-active', '--tab-active-foreground', MIN_TEXT],
  ['--tab-inactive', '--tab-inactive-foreground', MIN_TEXT],
  ['--tab-inactive', '--tab-active-foreground', MIN_TEXT],
  ['--editor-surface', '--text-link', MIN_TEXT],
  ['--editor-selection', '--foreground', MIN_TEXT],
  ['--diff-added-background', '--foreground', MIN_TEXT],
  ['--diff-added-emphasis', '--foreground', MIN_TEXT],
  ['--diff-removed-background', '--foreground', MIN_TEXT],
  ['--diff-removed-emphasis', '--foreground', MIN_TEXT],
  ['--chat-user-message', '--chat-bold-foreground', MIN_TEXT],
  ['--chat-user-message', '--chat-muted-foreground', MIN_TEXT],
  ['--chat-inline-code', '--chat-inline-code-foreground', MIN_TEXT],
  ['--chat-code-block', '--chat-muted-foreground', MIN_TEXT],
  ['--chat-selection', '--chat-selection-foreground', MIN_TEXT],
  ...['added', 'modified', 'deleted', 'renamed', 'untracked', 'copied', 'ignored'].map(
    (kind) => ['--sidebar', `--git-decoration-${kind}`, MIN_ICON]
  ),
  ['--background', '--ring', MIN_RING],
  ['--sidebar', '--sidebar-ring', MIN_RING],
  ['--tab-active', '--tab-active-indicator', MIN_RING]
]

function channel(value) {
  const v = value / 255
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

export function luminance(hex) {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(h.slice(i, i + 2), 16)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// Returns the pairs that Orca would drop. Pairs with an undefined token are skipped.
export function failingPairs(tokens) {
  const failed = []
  for (const [surface, text, min] of PAIRS) {
    const a = tokens[surface]
    const b = tokens[text]
    if (!a || !b) continue
    const ratio = contrast(a, b)
    if (ratio < min) failed.push({ surface, text, min, ratio })
  }
  return failed
}
