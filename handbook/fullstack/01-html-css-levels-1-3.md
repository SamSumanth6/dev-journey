# HTML/CSS Levels 1 to 3

Projects: profile card (Level 1), pricing page (Level 2), project dashboard (Level 3).

## Semantic HTML
Use elements for what they mean, not how they look.
- **Landmarks:** `<header>`, `<nav aria-label="Main">`, `<main>`, `<footer>`, `<aside>`, `<section>` (give a section a heading or `aria-labelledby`)
- The site `<header>` sits **above** `<main>`. `<main>` holds the page's unique content
- One `<h1>` per page. Headings go in order (h1, h2, h3) and describe structure, not size
- A logo is a link home (`<a>`), not an `<h1>`. A price is a `<p>`, not a heading
- Lists of items use `<ul>` and `<li>`. Navigation is a list of links
- Label and value pairs (stats) are a description list: `<dl>`, `<dt>`, `<dd>`
- Tables: `<caption>`, `<thead>`, `<th scope="col">`, `<th scope="row">`, `<tbody>`. Dates in `<time datetime="...">`
- Forms: every input has a real `<label for="id">`. A placeholder is not a label. `type="email"` and `required` validate with no JavaScript
- Link or button? A link **navigates**. A button **does something** on the page
- External links: `target="_blank"` with `rel="noopener"`
- Images: meaningful `alt` (`""` if decorative), plus `width` and `height` to stop layout jumps
- Keep icons as separate files. Pasted SVG blobs create duplicate ids and fail the validator

## Box model and reset
Every element is content, padding, border, margin. With `box-sizing: border-box`, `width` includes padding and border.
```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; }
```

## CSS variables (design tokens)
```css
:root { --accent: #4338ca; --space-4: 16px; }
.btn { background: var(--accent); padding: var(--space-4); }
```
- Raw colours and sizes live **only** in `:root`. Everywhere else uses `var(--name)`
- Dark mode redefines the same names inside `@media (prefers-color-scheme: dark)`, placed **after** the light block
- Don't add a fallback while building, as in `var(--bar-height, 50%)`. A wrong variable name then fails silently
- CSS variables don't work inside media query conditions, so `768px` and `1024px` stay raw

## The cascade
When rules conflict, the browser decides in this order:
1. A rule that **targets the element** beats a value it only **inherits**, however low its specificity
2. Higher **specificity** wins (id, then class, then element)
3. With equal specificity, the **later** rule wins

Text properties (`color`, `font-size`, `font-weight`) are inherited. Box properties (`padding`, `border`) are not.

**Shorthand trap:** `padding: 4px 0` sets all four sides. Written after `.container` (which sets `padding-inline`), it wiped out the side padding. Use `padding-block` to change only top and bottom.

If a style doesn't apply, open DevTools and look for struck-through rules.

## Flexbox: one direction
```css
.row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
```
- `justify-content` works along the main axis, `align-items` across it. `gap` is the space between items
- `flex: 1` shares free space equally. `flex-shrink: 0` stops an item shrinking
- **Pin buttons to the bottom of equal-height cards:** make the card a flex column and give the button `margin-top: auto`. The auto margin takes all free space above it, so it works whatever the content height
- Use flex for navbars, button rows, and centring one thing

## CSS Grid: two directions
```css
.app {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "sidebar" "main";
}
@media (min-width: 1024px) {
  .app { grid-template-columns: 240px minmax(0, 1fr); grid-template-areas: "sidebar main"; }
}
.site-header { grid-area: sidebar; }
```
- Only **direct children** become grid items
- `fr` is a share of the leftover space. `minmax(a, b)` means at least `a`, at most `b`
- **`1fr` is `minmax(auto, 1fr)`**, so a wide child (like a table) stretches the column past the screen. **`minmax(0, 1fr)`** lets it shrink, so the wide content scrolls inside its own box
- Name areas with `grid-template-areas`. Each string is a row, each name is a cell. Rows need equal cell counts, and areas must be rectangles
- **A misspelt area name fails silently and badly.** One typo sent a header 2184px down the page. Check spelling first
- Areas and tracks are separate: swapping names alone doesn't swap column widths
- `repeat(auto-fit, minmax(9rem, 1fr))` makes responsive columns with no media query. `auto-fit` collapses empty tracks, so few cards stretch to fill the row. `auto-fill` keeps the empty tracks
- Grids nest: the page shell is one grid, the main content is a second one
- Mobile rules leak upward. When a bigger screen needs a different grid, override the rows too (`grid-template-rows: 1fr`)

## Flexbox or Grid?
| | Flexbox | Grid |
|---|---|---|
| Direction | One at a time | Rows and columns together |
| Sizing | Content decides | The layout decides |
| Use for | Navbars, button rows, centring | Page layouts, dashboards, card grids |

Grid for the page, flexbox for the small one-line pieces inside it.

## Mobile-first
Base styles are for small screens. Larger layouts are added with `min-width`, and each block only adds or overrides.
```css
.cards { display: flex; flex-direction: column; }
@media (min-width: 768px) { .cards { flex-direction: row; } }
```
Desktop-first does the reverse with `max-width`, which means undoing styles on small screens.

## Accessibility
- `:focus-visible` shows keyboard focus. Never remove an outline without a replacement
- Contrast: **4.5:1** for normal text, **3:1** for large text and graphics (chart bars). Check every pair, including muted text and badges
- Hide visually but keep for screen readers with a `.visually-hidden` class. Don't use `display: none` for that
- Decorative visuals get `aria-hidden="true"`. Put the real information in hidden text (chart bars say "Monday: 6 tasks completed")
- A scrollable box needs `tabindex="0"` and a name (`role="region"` with `aria-labelledby`) so keyboard users can scroll it
- Keep visual order the same as the HTML order. Reordering with grid breaks keyboard and screen-reader order
- Lighthouse catches about a third of problems. Also press `Tab` through the page and test at 200% zoom

## Patterns worth keeping
- **Data in the HTML, rule in the CSS:** a chart bar is `style="--value: 75"` and `height: calc(var(--value) * 1%)`. One rule handles every bar
- **Scroll a wide table inside a wrapper:** `.table-wrap { overflow-x: auto }` and a `min-width` on the table
- **Style the thing the HTML says it is:** `.nav-list a[aria-current="page"]` styles the active link from the accessibility attribute
- **Sibling separators:** `li + li { border-top: ... }` instead of a border on the last item

## Gotchas
- `<dd>` has a default left margin of 40px. Reset it
- A `th` rule also hits `<th scope="row">`. Scope header styles with `thead th`
- Remove the last row's border with `tbody tr:last-child > *`, which covers both `th` and `td`
- Percentage heights need a parent with a definite height
- A page that only fails at one width: check each grid column for a wide child

## Checklist before calling a page done
1. W3C validator: zero errors
2. Lighthouse Accessibility: 95 or higher
3. Tested at 360, 768, 1024 and 1440px, with no sideways page scroll
4. No raw colours or sizes outside `:root`, and no unused CSS
5. Contrast table in the project README
6. Tab through it with the keyboard