---
target: the whole app (Dashboard, Transactions, AddExpense)
total_score: 22
p0_count: 0
p1_count: 3
p2_count: 3
timestamp: 2026-06-11T10-03-29Z
slug: frontend-src-pages
---
# Critique: Expense Tracker UI

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | "Saving..." on AddExpense works, but it's a fake setTimeout — no real async feedback. No loading skeletons on Dashboard. |
| 2 | Match System / Real World | 4/4 | Excellent. Plain English throughout ("Income", "Expense", "Balance"). Familiar finance terms, no jargon. |
| 3 | User Control and Freedom | 2/4 | Cancel on AddExpense works, but form state is lost on navigation away. No undo for any action. No way to clear individual filters on Transactions (only reset-all). |
| 4 | Consistency and Standards | 3/4 | Strong visual consistency (Nunito, 32px cards, same layout). But the section rhythm on Dashboard is monotonous — every section same structure. |
| 5 | Error Prevention | 2/4 | HTML5 required + min=0 on amount is basic. No confirmation before save. No validation for edge cases (special chars, extreme values). |
| 6 | Recognition Rather Than Recall | 3/4 | All nav visible. Category dots + labels. Filters visible on Transactions. No hidden menus. Solid. |
| 7 | Flexibility and Efficiency | 1/4 | No keyboard shortcuts. No bulk actions. No recent-items list. Single path only. |
| 8 | Aesthetic and Minimalist Design | 2/4 | Clean individually, but Dashboard shows 4 sections at once (~20 info items). Too much for first view. Section layout is templated. |
| 9 | Error Recovery | 1/4 | No error states exist (mock data). Every view is happy path. Real API would expose gaps immediately. |
| 10 | Help and Documentation | 1/4 | Empty states give guidance on Transactions, but no tooltips, no help section, no inline hints. |
| **Total** | | **22/40** | **Acceptable — significant improvements needed** |

## Anti-Patterns Verdict

**Does this look AI-generated?**

Not at first glance. The candy palette (tangerine + hot pink), inset shadow system, and Nunito one-family approach give it real personality. The detector found zero banned patterns (no gradient text, no side-stripe borders, no glassmorphism, no numbered section markers).

Where it betrays AI scaffolding is the **layout rhythm**: every section on the Dashboard is a full-width band → max-width container → heading → card. Four identical sections in a row. That's the "AI section generator" reflex — one pattern repeated with different content. A human designer would vary the layout: a full-bleed hero, then a split layout, then a dense grid, then a single-column detail panel.

The hero-metric template (big number, small label, supporting stats, CTAs) is also a category-reflex: it's how every SaaS dashboard opens.

## Overall Impression

The color and typography personality is genuinely strong — this already looks more interesting than 80% of expense trackers. The ADHD-compatible ambition (large targets, clear labels, forgiving spacing) is evident in the individual components.

But the Dashboard layout fights that ambition by showing everything at once. And the complete absence of real async states (loading, error, empty, offline) means the app will feel broken the moment it connects to the backend. The priority is: protect the ADHD-compatible promise by reducing first-load overwhelm, then add the states that make the app feel production-grade.

## What's Working

1. **Color system is on brand and distinctive.** Tangerine CTAs are unmistakable. Hot Pink for expenses instead of red is the single best design decision — it signals "money out" without triggering financial panic. Users will remember this app by that choice.
2. **Typography is cohesive.** One font (Nunito), one family across every role. The rounded letterforms are genuinely ADHD-friendly: they're soft, open, and easy to scan. No font-pairing complexity that would demand cognitive work.
3. **AddExpense form is well-scoped.** Two required fields (title + amount), smart defaults for everything else. The type toggle (expense/income) is prominent and tactile. For a user in the middle of a transaction, this form respects their time.

## Priority Issues

### P1 — Dashboard cognitive overload for ADHD users

**What**: The Dashboard presents 4 content sections in one scroll: Hero (balance + CTAs) → 3 Metric Cards → Spending Chart → Details (category bars + recent transactions). That's ~20 distinct information elements visible above the scroll fold across 4 sections.

**Why it matters**: PRODUCT.md says "ADHD-compatible — minimal cognitive load, nothing hidden." But the first load demands attention-splitting across 4 information zones. The working memory ceiling is 4 items; this page presents 20. An ADHD user will feel the urge to "skim past all this stuff" to find what matters.

**Fix**: Reduce Dashboard to 2 sections max on first load. Make the 3 metric cards or the chart secondary (behind a toggle or scroll-reveal). Lead with balance + one most-relevant insight (e.g. "You spent $X on Food this week"). The rest is drill-down.

**Suggested command**: `$impeccable distill /` or `$impeccable layout /`

### P1 — No loading/error states for real data

**What**: Every view uses mock data. There's no loading skeleton, no error state, no offline indicator, no retry mechanism. The "Saving..." on AddExpense is a fake setTimeout — always succeeds.

**Why it matters**: When the backend connects, every Dashboard load will flash empty → data (or error). Every form submission will either hang or fail without feedback. For an ADHD user, an unresponsive form that doesn't confirm save is the fastest path to abandonment.

**Fix**: Add skeleton states for Dashboard cards, chart, and transaction list. Add error states with retry buttons. Replace the fake setTimeout with real async handling. Add a confirmation toast on successful save.

**Suggested command**: `$impeccable harden /`

### P1 — Repetitive section rhythm on Dashboard

**What**: The Dashboard alternates `bg-cloud-gray` → `bg-pure-white` → `bg-cloud-gray` → `bg-pure-white` with identical 32px rounded cards in every section. Hero is the only section that breaks the pattern (gradient background, no card container).

**Why it matters**: Four sections, four identical containers. The layout reads as templated — a pattern repeated with different content rather than a designed composition. PRODUCT.md says "futuristic" but this layout is 2023 SaaS scaffolding.

**Fix**: Vary section layouts. Make the metrics section an inline stat bar (no cards). Make the chart section a full-bleed gradient wash instead of a contained box. Make the details section a masonry or split layout. Break the rhythmic predictability.

**Suggested command**: `$impeccable layout /`

### P2 — Form state lost on navigation

**What**: If an ADHD user starts typing a transaction on AddExpense, navigates to Dashboard to check their balance, then hits Back — the form is empty. All progress lost.

**Why it matters**: ADHD users context-switch constantly. Losing form state on every navigation break is a compounding frustration that kills the habit the app is trying to build.

**Fix**: Persist form draft to sessionStorage or React state that survives navigation. Show a "Resume draft?" prompt if the user returns with unsaved data.

**Suggested command**: `$impeccable harden /`

### P2 — No `prefers-reduced-motion` fallback

**What**: All `.animate-fade-up` classes run unconditionally. No `@media (prefers-reduced-motion: reduce)` override.

**Why it matters**: DESIGN.md explicitly says "respect reduced motion." For users with vestibular disorders, the 700ms staggered fade-up on every section can cause physical discomfort.

**Fix**: Add `@media (prefers-reduced-motion: reduce) { .animate-fade-up { animation: none; opacity: 1; transform: none; } }` to the CSS.

**Suggested command**: `$impeccable audit /`

### P3 — No page-specific document titles

**What**: `<title>` always reads "Expense Tracker" regardless of route.

**Why it matters**: Tab-switching ADHD users rely on tab titles for context. "Dashboard - Expense Tracker" vs "Transactions - Expense Tracker" costs nothing and helps mental orientation.

**Fix**: Use `document.title` in each page component.

### P3 — Empty states are functional but uninspired

**What**: "No spending data yet" and "No transactions yet" are correct but generic.

**Why it matters**: First-run / empty-state moments are the brand's first impression. This is the opportunity to make the "ADHD-compatible, futuristic, easy-going" personality shine with a playful illustration or a single CTA.

**Fix**: Add a playful SVG illustration and a single next-action CTA. The existing "+ Add Transaction" button is good — pair it with a visual.

**Suggested command**: `$impeccable onboard /`

## Persona Red Flags

### Alex (Power User)
- **No keyboard shortcuts.** Must click every action. No `/` to search, no `n` for new transaction, no `Esc` to close.
- **No bulk actions on Transactions.** Must delete or edit transactions one at a time. Would abandon after 3 manual entries.
- **No export.** Can't get data out. A power user tracks expenses to analyze them later; locked-in data is a non-starter.

### Casey (Distracted Mobile)
- **Dashboard is 4-section scroll.** On mobile, that's easily 6-8 thumb-swipes before seeing everything. Would benefit from collapsing metric cards into a single row.
- **Form loses state on interruption.** Casey gets interrupted mid-entry. If she switches to check a notification and returns, the form is empty.
- **Top nav actions are thumb-unfriendly.** "Expns" logo and hamburger are at the top — hard to reach one-handed. But the pill buttons and large tap targets partially compensate.

### Sam (Accessibility-Dependent)
- **No reduced-motion fallback.** Fade-up animations run unconditionally. Would trigger nausea for users with vestibular disorders.
- **Focus indicators are browser-default.** No styled `:focus-visible` outlines. On a custom button element (PillButton with `<button>`), the default outline is visible but ugly.
- **Chart dots at 3.5px are too small.** On a 200px SVG, 3.5px circles are the minimum for sighted users. For low-vision users at 200% zoom, these are hard to distinguish.

## Minor Observations

- The "Expns" brand name in the logo might be unclear as an abbreviation of "Expenses" — "Expnse" or "Spend" would be more intuitive.
- Mobile hamburger menu animations (rotating lines) are not accessible via `prefers-reduced-motion`.
- AddExpense form "Note" textarea uses 24px radius while other inputs use 40px — intentional distinction or inconsistency?
- The `-0.031em` tracking on section headings (28-38px) is tight but within bounds. The product register reference says product UIs don't need fluid clamp scales, but the headings currently use fixed px values, which is more appropriate.
- SpendingChart x-axis labels at 10px might be too small on mobile — needs testing at 375px viewport.

## Questions to Consider

- "What if the Dashboard showed just the balance + one insight on first load, and everything else was a tap away?"
- "Does the AddExpense form need real categories at all for an ADHD-friendly flow? What if title-only was enough and AI categorized it later?"
- "What would this look like if the metrics cards were horizontal stat pebbles instead of vertical cards?"
