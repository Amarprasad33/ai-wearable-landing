---
name: tailwind-canonical-classes
description: Fix and avoid Tailwind CSS v4 "can be written as" warnings (the Tailwind IntelliSense `suggestCanonicalClasses` lint) by rewriting classes to their canonical form with Tailwind's own canonicalizer. Use when an editor shows "The class `max-w-[290px]` can be written as `max-w-72.5`", when asked to clean up, canonicalize or normalize Tailwind classes, before committing UI work in a Tailwind v4 project, and when writing new Tailwind v4 classes (write the canonical form up front). Tailwind v4 only.
---

# Tailwind canonical classes (v4)

Tailwind v4 can express many arbitrary values with a shorter class that
generates the same CSS. Tailwind CSS IntelliSense flags each one with
`tailwindCSS.lint.suggestCanonicalClasses` (default: warning, since
IntelliSense 0.14.28). The lint calls Tailwind's own
`designSystem.canonicalizeCandidates([cls], { rem: rootFontSize })`, one
class at a time.

**Don't rewrite these by hand.** Run the bundled script: it makes the same
call the editor makes, and Tailwind only returns a different class when
the CSS is identical, so nothing visual changes.

## Fix a project

From the project root (Tailwind v4 and `node_modules` installed):

```bash
# 1. Dry run: lists every rewrite grouped by pattern; exits 1 if any
node ~/.claude/skills/tailwind-canonical-classes/scripts/canonicalize.mjs

# 2. Apply
node ~/.claude/skills/tailwind-canonical-classes/scripts/canonicalize.mjs --write

# 3. Confirm nothing is left (should print "No non-canonical classes found.")
node ~/.claude/skills/tailwind-canonical-classes/scripts/canonicalize.mjs
```

If the skill was installed in the project, use `.claude/skills/tailwind-canonical-classes/scripts/canonicalize.mjs`.

Then run the project's type-check, lint and build, and review `git diff`.
If the project has Prettier, format the changed files.

Options:

| Flag | Use |
| --- | --- |
| `--css <file>` | Tailwind entry stylesheet. Default: first `.css` with `@import "tailwindcss"`. |
| `--src <a,b>` | Folders to scan. Default: `app,src,components,pages,lib` (whichever exist). |
| `--rem <px>` | Root font size if not 16 (match the editor's `tailwindCSS.rootFontSize`). |
| `--collapse` | Also merge classes (`w-full h-full` → `size-full`). Off by default: the editor doesn't flag these, and tailwindcss 4.2.1's collapse throws on some sets (the script skips those). |
| `--json` | Machine-readable findings. |

The script loads the design system through the project's own
`@tailwindcss/node` (found directly or via `@tailwindcss/postcss`,
`@tailwindcss/vite` or `@tailwindcss/cli`), so it uses that project's
theme, including custom `@theme` tokens.

## Write canonical classes up front

Verified against tailwindcss 4.2.1, with a 16px root and the default
`--spacing: 0.25rem` (4px):

| Rule | Write this | Not this |
| --- | --- | --- |
| Spacing and sizing in px or rem: value ÷ 4, quarter steps allowed | `max-w-72.5`, `size-5.5`, `mt-4`, `mt-4.25` | `max-w-[290px]`, `size-[22px]`, `mt-[1rem]`, `mt-[17px]` |
| The minus sign goes in front; `1px` is `px`; `100%` is `full` | `-top-1`, `-translate-y-0.5`, `gap-px`, `w-full` | `top-[-4px]`, `translate-y-[-2px]`, `gap-[1px]`, `w-[100%]` |
| Opacity modifiers are whole percentages | `border-white/8`, `bg-white/4.5`, `bg-white/50` | `border-white/[0.08]`, `bg-white/[0.045]`, `bg-white/[0.5]` |
| A value equal to a theme token uses the token name | `tracking-widest`, `rounded-xl`, `rounded-4xl`, `leading-normal`, `leading-6`, `font-semibold`, `aspect-square`, `aspect-video`, `blur-xs`, `grid-cols-3` | `tracking-[0.1em]`, `rounded-[12px]`, `rounded-[32px]`, `leading-[1.5]`, `leading-[24px]`, `font-[600]`, `aspect-[1/1]`, `aspect-[16/9]`, `blur-[4px]`, `grid-cols-[repeat(3,minmax(0,1fr))]` |
| Plain numbers need no brackets | `z-5`, `z-50`, `duration-300`, `delay-150`, `border-12`, `outline-2`, `min-h-11` | `z-[5]`, `z-[50]`, `duration-[300ms]`, `delay-[150ms]`, `border-[12px]`, `outline-[2px]`, `min-h-[44px]` |
| `border-[1px]` is the bare utility | `border` | `border-[1px]` |
| CSS variables use the parentheses shorthand | `bg-(--accent)`, `text-(--muted)` | `bg-[var(--accent)]` |
| A raw `[property:value]` class becomes the matching utility | `bg-position-[…]`, `bg-size-[…]`, `text-[red]`, `print:flex` | `bg-[position:…]`, `bg-[size:…]`, `[color:red]`, `[@media_print]:flex` |
| v4 names and syntax | `flex!`, `grow`, `shrink-0`, `bg-linear-to-r` | `!flex`, `flex-grow`, `flex-shrink-0`, `bg-gradient-to-r` |
| Merged forms (only flagged with `--collapse`) | `size-full`, `my-2`, `mx-2`, `p-4`, `text-sm/relaxed` | `w-full h-full`, `mt-2 mb-2`, `ml-2 mr-2`, `pt-4 pr-4 pb-4 pl-4`, `text-sm leading-relaxed` |

These stay arbitrary (no exact equivalent, so no warning):
`rounded-[10px]`, `w-[50%]`, hex colours like `bg-[#0f0f11]`,
`opacity-[0.55]`, and `text-[14px]` (`text-sm` also sets line height, so
the CSS would differ).

When unsure about a class, ask Tailwind instead of guessing: run the
script on the file, or check the editor's hover.

## Gotchas

- A custom `--spacing` changes the ÷ 4 rule. The script reads the
  project's theme, so trust its output over the table.
- Classes inside a multi-line template literal aren't scanned. Fix those by
  hand using the rules above.
- Warnings in files Tailwind doesn't scan (no `@source` coverage) won't show
  in the editor, but the script still rewrites them, which is harmless.
- Run this after the work is done, not mid-feature, so the diff stays
  readable.
