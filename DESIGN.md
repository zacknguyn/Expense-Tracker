---
name: Expense Tracker
description: The Playground Ledger — candy-colored, soft-pillowy expense tracking
colors:
  primary: "#ff8a00"
  neutral-bg: "#f1f3f6"
  neutral-text: "#777885"
  surface: "#ffffff"
  ink: "#0f101a"
  accent-pink: "#ff54bb"
  sky-tint: "#99eeff"
  coral-edge: "#ff8465"
  lavender-mist: "#a1cbfd"
  cotton-sky: "#94ffe8"
  mist-gray: "#c7c7c7"
  pebble-gray: "#b8b8b8"
  true-black: "#000000"
  income: "#0f101a"
  expense: "#ff54bb"
typography:
  display:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.75rem, 8vw, 6rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.031em"
  body:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01px"
  label:
    fontFamily: "Nunito, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
    textTransform: "uppercase"
rounded:
  sm: "10px"
  md: "16px"
  lg: "32px"
  pill: "50px"
  button: "40px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "24px 32px"
    typography: "{typography.body}"
    fontWeight: 700
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "24px 32px"
    transform: "scale(1.02)"
  button-secondary:
    backgroundColor: "{colors.accent-pink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.button}"
    padding: "24px 32px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "24px 32px"
    border: "1px solid rgba(119,120,133,0.3)"
  button-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "24px 32px"
  card-default:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
---

# Design System: Expense Tracker

## 1. Overview

**Creative North Star: "The Playground Ledger"**

A financial tracker that refuses to feel like finance. The Playground Ledger turns the chore of expense tracking into a soft, forgiving habit — big candy-colored buttons you want to press, rounded cards that feel pillowy and warm, and pastel sky gradients that keep the mood light. This is a dashboard designed for the easily overwhelmed: nothing is hidden, nothing is punishing, and every interaction rewards you with a gentle tactile bounce.

The system explicitly rejects the visual language of traditional finance — no dense tables, no judgmental red numbers, no dark trading-terminal vibes. Instead it borrows from toy design, children's apps, and futuristic candy packaging: chunky pill buttons in tangerine and hot pink, 32px card corners that read as inflated cushions, and inset white highlights that suggest internal light rather than external shadow.

**Key Characteristics:**
- Soft and pillowy — every corner is rounded, every surface has give
- Candy-colored — tangerine, hot pink, sky blue, mint, coral, lavender
- Airy and light — pure white canvas, pastel gradient section transitions, no outer shadows
- Forgiving — large tap targets, generous whitespace, nothing below 12px
- Futuristic without being cold — warm tech-forward, not sci-fi

## 2. Colors

The palette splits into warm candy accents (tangerine, hot pink, coral) and cool pastel atmosphere colors (sky tint, cotton sky, lavender mist), all floating on a pure white ground with a single near-black ink for type.

### Primary

- **Tangerine** (`#ff8a00`): The primary action color. Used for the main CTA button, brand mark fill, and Food category marker. Carries the "press me" signal across the interface. Rare enough to mean something.

### Secondary

- **Hot Pink** (`#ff54bb`): The secondary action and expense signal. Used for the secondary CTA button, all negative monetary values, and Rent/Bills category markers. Pairs with tangerine as a duo but never outranks it.

### Tertiary

- **Sky Tint** (`#99eeff`): Decorative accent wash and Transport category marker. Appears in gradient atmospheres and sparkle elements.
- **Coral Edge** (`#ff8465`): Warm accent for Shopping category and decorative inline emphasis.
- **Lavender Mist** (`#a1cbfd`): Section transition gradient anchor and Entertainment category marker. The cool companion to the warm tangerine/pink system.
- **Cotton Sky** (`#94ffe8`): Mint pastel for gradient section backdrops and Health category marker.

### Neutral

- **Ink Black** (`#0f101a`): The single high-contrast ink for all body text, headings, and iconography. Also used for income values (alongside the expense pink) and Salary category. Never grayed out in body copy — always pure.
- **Pure White** (`#ffffff`): Page canvas, card surfaces, button text on chromatic fills, inset highlight wash.
- **Cloud Gray** (`#f1f3f6`): Soft surface wash for alternating section backgrounds and secondary card fills. The only neutral surface — never used as text background where ink-black text sits on it (use pure white for that).
- **Stone** (`#777885`): Secondary body text, helper labels, quiet UI annotations. Reserved for de-emphasized content.
- **Mist Gray** (`#c7c7c7`): Inset shadow color for glassy depth simulation.
- **Pebble Gray** (`#b8b8b8`): Muted neutral for de-emphasized panels.
- **True Black** (`#000000`): Deepest dark fill for illustration cores and shadow bases.

### Named Rules

**The Single-Ink Rule.** All body text, headings, and iconography use Ink Black (`#0f101a`) at full opacity. No secondary gray text for "elegance" — gray is reserved for labels and annotations only. The single high-contrast ink ensures readability without effort, critical for ADHD-compatible design.

**The Restrained-Accent Rule.** Tangerine and hot pink each cover ≤15% of any given screen. Their rarity is the point: when a button is tangerine, the user knows it's the primary action without reading the label.

## 3. Typography

**Display & Body Font:** Nunito (weights 400–900), with ui-sans-serif fallback. A single rounded sans-serif family carries the entire system; the round letterforms are the brand voice.

**Character:** Friendly, open, and approachable — the rounded terminals and wide apertures of Nunito make every screen feel welcoming. The heavy 800–900 weights at large sizes create a chunky candy-wall effect, while 500–700 at body sizes stays readable without feeling dense.

### Hierarchy

- **Display** (900, `clamp(3.75rem, 8vw, 6rem)`, line-height 1, letter-spacing -0.03em): The hero balance number on the Dashboard. Appears once per page, never smaller than 60px. The letter-spacing floor of -0.03em prevents the cramped look of tighter tracking.
- **Headline** (900, `clamp(2rem, 5vw, 3.5rem)`, line-height 1.1, letter-spacing -0.028em): Page titles (Transactions, New Transaction). Also used for the balance label "Your Balance".
- **Title** (800, `clamp(1.5rem, 3vw, 2.25rem)`, line-height 1.2, letter-spacing -0.031em): Section headings within pages (Spending Trend, Spending by Category, Recent Transactions).
- **Body** (500, 1rem, line-height 1.2, letter-spacing -0.01px): Transaction item text, category names, descriptions, paragraph copy. Max line length capped at 75ch. Bold (700) variant used for transaction titles and emphasis.
- **Label** (700, 0.75rem, line-height 1.2, letter-spacing 0.06em, uppercase): Field labels, table column headers, section kickers. Always uppercase with wide tracking for scannability.

### Named Rules

**The One-Family Rule.** Nunito is the only font in the system. No serif pairing, no mono. The rounded letterform is the brand signature; introducing a sharp sans-serif would break the soft-pillowy personality.

**The Display-Once Rule.** The `clamp(3.75rem, 8vw, 6rem)` Display size is reserved for the single hero number on the Dashboard. Using it elsewhere dilutes the moment — the balance is the only number that gets the full candy-wall treatment.

## 4. Elevation

The system deliberately avoids outer drop shadows. Depth is created entirely through inset white highlights, pastel gradient washes, and 32–50px corner radii that make surfaces read as inflated pillows rather than rigid boxes. A card sits on the page not because it casts a shadow, but because its white surface and rounded corners are distinct from the Cloud Gray or gradient background behind it.

### Shadow Vocabulary

- **Card inset shadow** (`rgba(255,255,255,0.32) 0px 5px 32px 12px inset, rgba(255,255,255,0.44) 0px 1px 4px 0px inset`): Applied to every card, device frame, and pill button. Creates a subtle internal glow that makes the surface feel softly lit from within. The only elevation token in the system.

### Named Rules

**The No-Outer-Shadow Rule.** No element casts a drop shadow onto another element. Depth comes from inset highlights, pastel gradient section transitions, and the contrast of Pure White on Cloud Gray. If an element needs to feel raised, scale it up 2% on hover — don't give it a shadow.

## 5. Components

### Buttons

- **Shape:** Fully pill-shaped (40px border-radius). All buttons share this radius regardless of variant, reinforcing the pebble-like feel.
- **Primary ("Tangerine"):** Tangerine (`#ff8a00`) fill, Pure White text, Nunito 700 at 16px, -0.01em tracking, 24px 32px padding. The one button the user should reach for. On hover: `scale(1.02)` with 300ms cubic-bezier(0.16, 1, 0.3, 1). Active: `scale(0.98)`.
- **Secondary ("Pink"):** Hot Pink (`#ff54bb`) fill, same typography and shape as primary. Always appears as a duo with the tangerine button, never solo.
- **Ghost:** Transparent background, Ink Black text, 1px solid border at 30% opacity stone. For cancel/dismiss actions. Same 40px radius and padding.
- **White:** Pure White fill, Ink Black text. Used in the navigation bar "New" CTA as a lighter alternative when the hero already uses tangerine.

### Cards / Containers

- **Corner Style:** 32px border-radius — the visual signature that separates Rainbow from typical 8–12px SaaS card systems.
- **Background:** Pure White when on Cloud Gray or gradient sections. Cloud Gray when used inside a Pure White band.
- **Shadow Strategy:** Inset white highlight only (see Elevation — No-Outer-Shadow Rule). No border, no drop shadow.
- **Internal Padding:** 24–32px (xl spacing), with 24px at mobile and 32px at desktop breakpoints.

### Inputs / Fields

- **Style:** Cloud Gray (`#f1f3f6`) background, no border, 40px pill border-radius, Ink Black text at 14px Nunito 600.
- **Focus:** 2px Tangerine ring at 30% opacity on the background color, background shifts to Pure White. Transition: 300ms cubic-bezier(0.16, 1, 0.3, 1).
- **Placeholder:** Stone (`#777885`) at 60% opacity — meets 4.5:1 contrast against Cloud Gray.
- **Textarea:** 24px border-radius (slightly less pill-like) to distinguish from single-line inputs.

### Navigation

- **Style:** Fixed top bar, Pure White with 80% opacity backdrop blur, bottom border at Cloud Gray 50% opacity. Ink Black text for active links, Stone for inactive. Hover transitions to Ink Black with 300ms ease.
- **Mobile:** Hamburger icon (three stacked lines) opens a full-width dropdown with the same link style plus a full-width tangerine CTA.

### Spending Chart

- **Style:** SVG line chart with an area fill gradient (Tangerine at 15% opacity at bottom, fading to 0% at top). The line itself uses a 270-degree Tangerine-to-Hot Pink gradient. Data points are small circles (3.5px radius) in Tangerine with a 1.5px White stroke. X-axis labels in Stone at 10px Nunito 500.
- **Empty State:** When no data exists, shows centered text: "No spending data yet" in Stone 16px 700.

### Color Dot

- **Style:** 8px rounded solid circle filled with the category's assigned color. Used inline next to category names and transaction items. Enlarged to 10px in the recent transactions list.

## 6. Do's and Don'ts

### Do:

- **Do** use Ink Black (`#0f101a`) at full opacity for all body text, headings, and labels. A single high-contrast ink is the ADHD-compatible choice.
- **Do** use 32px border-radius on all cards, containers, and device frames. This radius is the visual signature.
- **Do** use 40px pill border-radius on all interactive elements — buttons, inputs, nav toasts. They should read as pebbles.
- **Do** use Tangerine (`#ff8a00`) as the primary CTA and Hot Pink (`#ff54bb`) as the secondary CTA. Never swap their hierarchy.
- **Do** use inset white highlights (`--shadow-card`) for depth instead of outer drop shadows.
- **Do** keep the hero display number at `clamp(3.75rem, 8vw, 6rem)` with -0.03em tracking — the candy-wall effect needs the size.
- **Do** use `text-wrap: balance` on headings for even line lengths.
- **Do** respect `prefers-reduced-motion`: replace fade-up animations with instant reveal.

### Don't:

- **Don't** use outer drop shadows on cards. Depth must come from inset white highlights or pastel gradient washes.
- **Don't** add a second font family to the system. Nunito alone carries the voice — a sharp sans-serif breaks the personality.
- **Don't** use red for negative amounts. Use Hot Pink (`#ff54bb`) — it signals "expense" without triggering financial panic.
- **Don't** set body text in Stone (`#777885`). Body copy is Ink Black at full opacity; Stone is for labels and annotations only.
- **Don't** use traditional banking UI patterns (dense tables, tiny fonts, gray-on-gray, fear-driven red alerts).
- **Don't** require categories or notes before saving a transaction — title + amount is the only required pair.
- **Don't** use aggressive "overspent!" warnings or guilt-driven copy. The tone is non-judgmental data.
- **Don't** use side-stripe borders (border-left/right >1px as color accent on cards or list items).
- **Don't** use gradient text (`background-clip: text` with gradient). Use solid Ink Black for all text.
- **Don't** place the display hero text tighter than -0.04em letter-spacing. At -0.03em the letters still breathe.
