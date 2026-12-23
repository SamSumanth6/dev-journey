# Progress Log

**Goal:** frontend → full-stack → AI engineering. Target: remote and international roles.
**Method:** build projects, then review, interview questions and a handbook entry for each.

## DSA (Colt Steele's course)

| # | Section | Status |
|---|---|---|
| 1 | Big O Notation | Done |
| 2 | Analyzing Performance of Arrays and Objects | Done |
| 3 | Problem Solving Approach | Done |
| 4 | Problem Solving Patterns (course §5) | Done |
| 5 | Pattern Challenges (course §6) | Done |
| 6 | Recursion (course §7 and §8) | Not started |

## DSA revision

| # | Topic | Status |
|---|---|---|
| 1 | Week 01 recap: all problems so far | Done |
| 2 | Full recap, newest first, Day 1: Pattern Challenges | Done |
| 3 | Full recap, newest first, Day 2: Patterns, Approach, Arrays and Objects, Big O | Planned |

## Full-stack

| Level | Project | Status |
|---|---|---|
| HTML/CSS Level 1 | Developer profile card | Done |
| HTML/CSS Level 2 | Pricing page (flexbox, forms) | Done |
| HTML/CSS Level 3 | Project dashboard (CSS grid) | Done |
| HTML/CSS Level 4 | CSS variables, dark mode, animations | Not started |

## Sessions

### 2026-12-08
- **DSA:** finished Big O and Analyzing Performance of Arrays and Objects. Wrote brute-force solutions for Contains Duplicate, Two Sum and Product of Array Except Self. Handbook entries for both sections.
- **Full-stack:** set up the repo and README. Built and pushed the profile card (two-column layout, photo, skills, stats).

### 2026-12-10
- **DSA:** finished Problem Solving Approach (the five-step framework). Handbook entry for the section.
- **Full-stack:** built the pricing page: navbar, hero, three plan cards, newsletter form and footer.

### 2026-12-11
- **DSA:** finished Problem Solving Patterns (frequency counter, multiple pointers, sliding window, divide and conquer). Optimized Contains Duplicate, Two Sum and Product of Array Except Self, and solved First Unique Character with the five-step framework. Handbook entry for the section.

### 2026-12-12
- **DSA:** collected the course problems for each pattern (same, validAnagram, sumZero, countUniqueValues, maxSubarraySum, search) with solutions, as a revision reference. Set up the practice problem set.

### 2026-12-13
- **DSA revision:** rewrote Contains Duplicate, First Unique Character and Two Sum from memory, and solved Same Frequency with a frequency counter. Reviewed Are There Duplicates, Is Subsequence, Average Pair, Max Subarray Sum and Min Subarray Length.
- **Full-stack:** finished and audited the pricing page. Rebuilt it mobile-first (stacked cards and form that become rows at 768px, `margin-top: auto` for pinned card buttons, design tokens as variables). Lighthouse Accessibility 100, W3C validator clean, contrast checked against WCAG AA, tested at 360, 768 and 1440px. Level 2 closed.

### 2026-12-14
- **DSA, week 01 recap:** wrote brute-force and improved versions, with complexity notes and tests, for Contains Duplicate, Two Sum, Product of Array Except Self, reverse copy, add two numbers, character count and First Unique Character. Went through every patterns problem (frequency counter, multiple pointers, sliding window, divide and conquer) with a brute-force and an improved version, and answered the six pattern-spotting questions. Collected all solutions, with explanations, in one file.

### 2026-12-15
- **Full-stack:** started Level 3, the project dashboard (CSS grid). Set up the project with a semantic HTML structure (page header, navigation, stats as a description list, an accessible bar chart, a data table with caption and column and row headers, an activity aside) and the CSS boilerplate with design tokens.

### 2026-12-17
- **Full-stack:** wrote the dashboard stylesheet: a page grid with named areas (sidebar and main), a sidebar that becomes a top bar on mobile, page header, stat cards, bar chart, tasks table, status badges and activity list. Tested it in the browser at four widths and fixed the layout bugs found: chart bar heights driven by a CSS variable, default margins on description lists, table row headers, and chart colour contrast.

### 2026-12-18
- **Full-stack:** completed the dashboard project. Added the main content grid (chart and tasks beside the activity list on desktop), stat cards that adapt with `auto-fit` and `minmax()`, a page header grid, and a table that scrolls inside its own box on phones. Mobile-first with breakpoints at 768px and 1024px. Lighthouse Accessibility, W3C validator and a WCAG contrast check all passed. Answered the CSS Grid interview questions. Level 3 closed.
- **DSA:** completed the optional pattern challenges (course section 6): 13 exercises across frequency counter (same frequency, duplicates, construct note, find all duplicates, find pair), multiple pointers (average pair, subsequence), sliding window (max subarray sum, min subarray length, longest substring) and divide and conquer (count zeroes, sorted frequency, rotated array search).

### 2026-12-23
- **DSA, full recap day 1:** worked through all 13 pattern challenge problems, newest first: divide and conquer (rotated array search, sorted frequency, count zeroes), sliding window (longest substring, minimum subarray length, maximum subarray sum), multiple pointers (subsequence, average pair) and frequency counter (find pair, find duplicates, construct note, duplicate arguments, same frequency). Reference solutions saved with plans, complexity notes and tests.

## Revisit
- Redo from memory, files closed: rotated array search, longest substring, find pair
- Full recap day 2: Patterns, Problem Solving Approach, Arrays and Objects, Big O
- Memory check: Valid Anagram and Sum Zero, written with every solution file closed
- Product of Array Except Self, rewritten from memory
- Handbook entry covering HTML/CSS Levels 1 to 3
- Extra patterns from the challenges, added to the Problem Solving Patterns handbook entry