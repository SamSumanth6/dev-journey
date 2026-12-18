# Pulse: Project Dashboard

A one-page dashboard for an imaginary project tool. Plain HTML and CSS, mobile-first, built with CSS Grid.

## What it covers
- Page grid with named areas (sidebar and main), redefined at 1024px
- Second grid for the content: header, stats, chart, tasks and activity
- Stat cards that adapt with `repeat(auto-fit, minmax())`
- Bar chart built from a grid, with accessible text for screen readers
- Tasks as a real table that scrolls inside its own box on phones
- Design tokens as CSS variables
- Mobile-first layout using `min-width` media queries at 768px and 1024px

## Audit results
- Lighthouse Accessibility (mobile): passed (95 or higher)
- Lighthouse Accessibility (desktop): passed (95 or higher)
- W3C validator: 0 errors
- Tested at 360px, 768px, 1024px and 1440px: passed

## Contrast results
Text needs 4.5:1 (WCAG AA). Graphics need 3:1.

| Item | Colour | Background | Ratio | Passes? |
|---|---|---|---|---|
| Body text on page background | #111827 | #f3f4f8 | 16.14 | Yes |
| Body text on cards | #111827 | #ffffff | 17.74 | Yes |
| Muted text on page background | #5b6475 | #f3f4f8 | 5.42 | Yes |
| Muted text on cards | #5b6475 | #ffffff | 5.96 | Yes |
| Search placeholder | #5b6475 | #ffffff | 5.96 | Yes |
| Active nav link | #4338ca | #eef2ff | 7.07 | Yes |
| Avatar initials | #ffffff | #4338ca | 7.90 | Yes |
| Badge: Done | #166534 | #dcfce7 | 6.49 | Yes |
| Badge: In review | #92400e | #fef3c7 | 6.37 | Yes |
| Badge: Blocked | #991b1b | #fee2e2 | 6.80 | Yes |
| Chart bars (graphic) | #6366f1 | #ffffff | 4.47 | Yes |
| Chart peak bar (graphic) | #4338ca | #ffffff | 7.90 | Yes |

## Layout
- Phones: one column, navigation on top, stats in two columns
- From 768px: stats in four columns
- From 1024px: sidebar on the left, chart and tasks beside the activity list