# CSS Boilerplate: How to Structure a Stylesheet

## Order of a stylesheet (general → specific)
| # | Section | What goes in it |
|---|---|---|
| 1 | Reset | `box-sizing: border-box`, `body { margin: 0 }`, images block. 5 lines max |
| 2 | Variables | colours, fonts, spacing scale, radius, max-width, on `:root` |
| 3 | Dark theme | same variable names, new values, **after** the light block |
| 4 | Base | `body`, headings, links, `:focus-visible`. No classes |
| 5 | Layout | `.container` and other reusable wrappers |
| 6 | Components | one block per component, mobile styles only |
| 7 | Media queries | `min-width` queries that add larger layouts |

Why the order: with equal specificity the later rule wins, so general rules go first and specific rules last.

## Rules
1. Raw colours and pixel values live **only** in `:root`. Everywhere else uses `var(--name)`.
2. Mobile-first: base styles are for small screens, `min-width` adds larger ones.
3. One class name style, used consistently (`kebab-case` or `block__element`).
4. Delete any rule you don't use.
5. Style in the order the page reads, and commit after each component.
6. Never remove `outline` without a replacement. Use `:focus-visible`.
7. Always test at 360px, 768px and 1440px.

## Variables pattern
```css
:root { --accent: #0F766E; --space-4: 16px; }
.btn { background: var(--accent); padding: var(--space-4); }
```
Dark mode redefines the same names:
```css
@media (prefers-color-scheme: dark) { :root { --accent: #2DD4BF; } }
```

## Mobile-first pattern
```css
.row { display: flex; flex-direction: column; gap: var(--space-4); }
@media (min-width: 768px) { .row { flex-direction: row; } }
```

## Centred container pattern
```css
.container { width: 100%; max-width: var(--max-width); margin-inline: auto; padding-inline: var(--space-4); }
```

## Debugging
- Right-click, then Inspect. Check the box model in the Computed tab.
- A struck-through rule means something else wins: a more specific selector, a later rule, or a rule that targets the element directly instead of an inherited value.
- Press `Tab` to check keyboard focus.
- DevTools → Rendering → emulate `prefers-color-scheme` to test dark mode.

## New project checklist
- [ ] HTML structure done and validated first
- [ ] Boilerplate pasted, tokens updated for this design
- [ ] Components styled in page order, committed one by one
- [ ] No raw hex or pixel values outside `:root`
- [ ] No unused CSS
- [ ] Tested at 360, 768 and 1440px
- [ ] Lighthouse Accessibility 95 or higher