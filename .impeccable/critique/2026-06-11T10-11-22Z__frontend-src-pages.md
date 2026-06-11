---
target: the whole app (Dashboard, Transactions, AddExpense)
total_score: 27
p0_count: 0
p1_count: 1
p2_count: 3
timestamp: 2026-06-11T10-11-22Z
slug: frontend-src-pages
---
# Critique: Expense Tracker UI (Round 2)

## Design Health Score

| # | Heuristic | Score | Change | Key Issue |
|---|-----------|-------|--------|-----------|
| 1 | Visibility of System Status | 3/4 | — | Still mock data; real API will show gaps immediately. Saving is fake setTimeout. |
| 2 | Match System / Real World | 4/4 | — | Excellent. Plain English throughout. |
| 3 | User Control and Freedom | 3/4 | +1 | Form draft persisted to sessionStorage. Navigating away no longer destroys data. Still no undo. |
| 4 | Consistency and Standards | 4/4 | +1 | Section rhythm now varied (stats bar ≠ chart ≠ detail grid). Page titles update per route. Solid consistency. |
| 5 | Error Prevention | 2/4 | — | Still just HTML5 required + min=0. No confirmation, no edge case validation. |
| 6 | Recognition Rather Than Recall | 3/4 | — | All nav visible, labels clear. No change. |
| 7 | Flexibility and Efficiency | 2/4 | +1 | Keyboard shortcuts added (`n` → new, `/` → search). No bulk actions yet. Single step up. |
| 8 | Aesthetic and Minimalist Design | 3/4 | +1 | Dashboard now has varied section layouts. "At a Glance" stats bar is lightweight. Still ~15 info items on first load. |
| 9 | Error Recovery | 2/4 | +1 | Draft recovery via sessionStorage works. No API error states yet. |
| 10 | Help and Documentation | 1/4 | — | No tooltips, no help section, no inline guidance beyond empty states. |
| **Total** | | **27/40** | **+5** | **Good — address remaining weak areas** |

### What Changed

The five-point jump came from fixing 5 of the 6 identified issues:
- **+1 User Control** — sessionStorage draft persistence was the highest-impact fix. The number one frustration for ADHD/context-switching users.
- **+1 Consistency** — varied section layouts (stats pills, full-bleed chart, detail grid) replaced the repetitive band→card→band→card rhythm. The page isn't four copies of the same module anymore.
- **+1 Flexibility** — keyboard shortcuts (`n`, `/`) are a small addition but fundamentally change the feel for power users. The bottom-right hint makes them discoverable.
- **+1 Aesthetic** — removing the three large metric cards and replacing them with a compact stat bar reduced visual weight significantly. The Dashboard breathes better now.
- **+1 Error Recovery** — draft persistence means a context-switch mid-form no longer results in lost data. This was the ADHD-compatible gap.

## Anti-Patterns Verdict

Not AI-generated. The varied section layouts now avoid the "four identical bands" tell that was the strongest AI signal in round one. Detector is still clean (0 findings).

## Overall Impression

The gap between "prototype with mock data" and "production app connected to a backend" is now the dominant theme. The UX fixes (persistence, shortcuts, section variety) have closed the ADHD-compatible gaps. The remaining risks are all about what happens when real network calls replace mock data: the app will flash, hang, and break unless skeletons, retries, and error states are added with the API integration.

## Remaining Priority Issues

### P1 — No real async states (loading, error, offline)

**What**: All data is mock. When the backend connects, every Dashboard load will flash empty → data (or fail silently). The "Saving..." on AddExpense is a fake setTimeout that always succeeds.

**Why it matters**: The app will feel broken on first real use. An ADHD user who sees a spinner that hangs will refresh, see the spinner again, and leave. First impression destroyed.

**Fix**: Add loading skeleton components for Dashboard cards, chart, and transaction list. Add inline error states with retry buttons. Replace the fake setTimeout with real async handling (try/catch, loading flag, error state). Add a confirmation toast on successful save.

**Suggested command**: `$impeccable harden /`

### P2 — No styled focus indicators

**What**: PillButton, input fields, and select menus rely on default browser `:focus-visible` outlines. On the tangerine/pink buttons, the default blue outline clashes with the brand color.

**Why it matters**: Sam (accessibility-dependent user) tabs through the interface. The default focus ring on a custom 40px pill button looks broken — it clips at the border-radius and uses the system blue, not the brand tangerine. A styled `focus-visible:ring-2 focus-visible:ring-tangerine/60 focus-visible:ring-offset-2` would fix this across all interactive elements.

**Fix**: Add a styled focus ring to PillButton and form inputs. The `focus:ring-2 focus:ring-tangerine/30` already exists on inputs, but PillButton has none.

**Suggested command**: `$impeccable audit /`

### P2 — Chart empty state fades in unnecessarily

**What**: The Trend section empty state (illustration + text + CTA) uses the same fade-up animation as real data sections.

**Why it matters**: A user with no data sees an animation that makes the "you have no data" experience feel like it's presenting something important. Empty states should appear immediately — the animation suggests there's something to reveal.

**Fix**: Remove `animate-fade-up` from the chart empty state, or use a shorter animation (200ms, no stagger).

**P2 — No bulk actions on Transactions** (unchanged from round 1). Still no way to delete or edit transactions in batch.

## Persona Red Flags — Recheck

**Alex (Power User)**: Keyboard shortcuts (`n`, `/`) now exist. Still no bulk actions or export, but the shortcuts reduce the "forced to click everything" feeling. Abandonment risk lowered from "will leave" to "annoyed but staying."

**Casey (Distracted Mobile)**: Form draft persistence is the biggest win — Casey can now start a transaction, switch apps, and come back without losing data. Dashboard sections still a long scroll, but the stat bar loads faster than 3 cards.

**Sam (Accessibility)**: Reduced-motion fallback added — fade-up animations now disabled on user request. But styled focus indicators are still missing, and the PillButton has no `:focus-visible` treatment beyond browser default.

## Questions

1. **Next step**: The biggest remaining gap is the mock-data-to-API transition. Should I start the Go backend and integrate it, or add loading skeletons / error states to the frontend first so they're ready when the API arrives?

2. **Focus indicators**: Should I add styled `:focus-visible` rings across all interactive elements while we're in the UI polish flow?
