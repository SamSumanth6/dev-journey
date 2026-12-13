# Pricing Page

A one-page pricing site for an imaginary product ("Taskly"). Plain HTML and CSS, mobile-first, built with flexbox.

## What it covers
- Semantic structure: header, nav, main, sections, footer, one `h1`
- Flexbox navbar that wraps on small screens
- Three equal-height pricing cards, with the buttons pinned to the bottom
- Newsletter form with a real label, `type="email"` and `required`
- Design tokens as CSS variables
- Mobile-first layout using `min-width` media queries

## Audit results
- Lighthouse Accessibility: 100
- W3C validator: 0 errors
- Tested at 360px, 768px and 1440px

## Contrast results (WCAG AA needs 4.5:1)
| Text | Colour | Background | Ratio | Passes AA? |
|---|---|---|---|---|
| Body text | #0f172a | #f6f8fb | 16.78 | Yes |
| Body text on cards | #0f172a | #ffffff | 17.85 | Yes |
| Muted text on page background | #52607a | #f6f8fb | 5.96 | Yes |
| Muted text on cards | #52607a | #ffffff | 6.34 | Yes |
| Button text | #ffffff | #0f766e | 5.47 | Yes |
| Outline button text | #0f766e | #ffffff | 5.47 | Yes |

## Layout
- Base styles are for small screens (cards and form stacked)
- From 768px: cards sit in a row and the form sits beside its text
- Content is capped at 1280px and centred