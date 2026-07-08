---
name: "Morry Store Design System"
description: "Warm, tactile artisanal e-commerce and store management platform designed for clarity, trust, and bilingual elegance."
colors:
  primary: "#974725"
  primary-container: "#d97b54"
  on-primary: "#ffffff"
  on-primary-container: "#531a00"
  secondary: "#406467"
  secondary-container: "#c3eaed"
  on-secondary-container: "#466a6d"
  tertiary: "#006a64"
  tertiary-container: "#16a59c"
  on-tertiary-container: "#003330"
  accent: "#e8b059"
  surface: "#fbf9f8"
  surface-dim: "#dbd9d9"
  surface-low: "#f5f3f3"
  surface-container: "#efeded"
  surface-high: "#eae8e7"
  surface-highest: "#e4e2e2"
  on-surface: "#1b1c1c"
  on-surface-variant: "#55433c"
  outline: "#88736b"
  outline-variant: "#dbc1b8"
  error: "#ba1a1a"
typography:
  display:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "'Plus Jakarta Sans', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "9px"
  lg: "12px"
  xl: "18px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card-container:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
---

# Design System: Morry Store Design System

## 1. Overview

**Creative North Star: "The Artisanal Curator"**

Morry Store embodies a refined blend of warm indie boutique storytelling and high-clarity commerce workflows. Inspired by editorial sanctuaries like Aesop and Kinfolk, the interface welcomes shoppers into an environment that feels tactile, trustworthy, and meticulously curated. Unlike generic e-commerce templates that scream with popups and discount banners, Morry Store invites users into a calm, elevated product showcase where every detail is given space to breathe.

At the same time, design strictly serves commerce and order fulfillment. The interface balances warm storytelling with crisp, high-efficiency shopping interactions. Regional payment steps (such as Vodafone Cash numbers and Cash on Delivery workflows), real-time order tracking indicators, and bilingual layout structures (`RTL` Arabic and `LTR` English) are integrated seamlessly. Whether a customer is exploring artisanal puzzles on their phone or an administrator is processing daily order fulfillments on desktop, the experience remains uncompromised, fast, and physically intuitive.

**Key Characteristics:**
- **Warm & Tactile Presence**: Anchored by Artisanal Terracotta and Slate Teal tones over Warm Alabaster, creating a rich physical identity.
- **Clarity Over Clutter**: Generous whitespace (`16px–32px`) and precise typographic hierarchy let product photography and clear pricing stand out.
- **Responsive Physicality**: Elements react with subtle teal-tinted ambient shadows and crisp `-4px` vertical lifts on hover, giving tangible feedback without heavy motion choreography.
- **Bilingual Equilibrium**: Ergonomic and typographic balance across right-to-left (Arabic) and left-to-right (English) orientations.

## 2. Colors

The Morry Store color palette pairs earthy terracotta warmth with soothing slate teal over a clean, unmixed canvas, delivering an inviting yet authoritative commerce aesthetic.

### Primary
- **Artisanal Terracotta** (`#974725`): The primary brand signature. Used for primary call-to-action buttons, active navigation markers, key price highlights, and brand identity emphasis.
- **Terracotta Container** (`#d97b54`): A lighter, vibrant primary tint used for button hover states, interactive ring focus indicators, and prominent badges.

### Secondary
- **Slate Teal** (`#406467`): A refined, balanced counterweight to terracotta. Used for secondary action buttons, informative callout cards, and section headers that require visual distinction without overpowering primary actions.
- **Teal Container** (`#c3eaed`): A soft, airy background tint for secondary alert bars, active filter pills, and subtle section dividers.

### Tertiary
- **Deep Pine Teal** (`#006a64`): A deep, saturated accent used for high-contrast data indicators and administrative status tags.

### Neutral
- **Warm Alabaster** (`#fbf9f8`): The universal page canvas (`--morry-surface`). Keeps the application bright, clean, and highly legible while avoiding the coldness of pure clinical white (`#ffffff`).
- **Surface Low / Sidebar** (`#f5f3f3`): A gentle off-white tint used to separate sidebars, secondary panels, and administrative backgrounds from the primary card canvas.
- **Surface Container** (`#efeded`): Used for neutral button backgrounds, form input fills, and disabled control states.
- **Outline Variant** (`#dbc1b8`): Soft warm border color (`1px`) dividing cards, table rows, and structural sections.
- **Deep Ink Black** (`#1b1c1c`): The primary foreground text color (`--morry-on-surface`). Delivers maximum contrast (`≥12:1`) against Alabaster canvas.
- **Warm Muted Brown** (`#55433c`): Supporting body text and card descriptions (`--morry-on-surface-variant`). Maintains warmth while exceeding WCAG AA contrast requirements (`≥4.5:1`).

### Accent
- **Boutique Gold** (`#e8b059`): Reserved strictly for product review star ratings, special promotional badges, and premium status highlights.

### Named Rules
**The Artisanal Equilibrium Rule.** The Artisanal Terracotta primary (`#974725`) must never exceed 15% of any given screen surface. Its authority comes from deliberate restraint—reserved primarily for interactive checkout triggers and brand focal points.

**The No-Gray-Text Rule.** Muted or secondary text must never use desaturated cool gray. Always use Warm Muted Brown (`#55433c`) or Outline (`#88736b`) to preserve the warm physical identity across every text layer.

## 3. Typography

**Display Font:** Plus Jakarta Sans (with system `sans-serif` fallback)
**Body Font:** Plus Jakarta Sans (with system `sans-serif` fallback)

**Character:** Plus Jakarta Sans provides a clean, geometric yet humanist clarity that scales effortlessly from impactful hero banners (`700` weight) to dense administrative order tables (`400` weight). Its open apertures and balanced x-height ensure crisp readability across both Latin (`LTR`) and Arabic (`RTL`) scripts.

### Hierarchy
- **Display** (`700` weight, `clamp(2.25rem, 5vw, 3.75rem)`, `1.15` line-height): Hero section headings and prominent storefront banners. Never forced to uppercase.
- **Headline** (`600` weight, `1.75rem` / `28px`, `1.25` line-height): Page titles, checkout section titles, and primary dashboard headers.
- **Title** (`600` weight, `1.25rem` / `20px`, `1.35` line-height): Product card titles, modal headers, and sidebar group titles.
- **Body** (`400` weight, `1rem` / `16px`, `1.6` line-height): Product descriptions, checkout instructions, and narrative copy. Line lengths must be capped at `65–75ch` on content pages to prevent eye fatigue.
- **Label** (`500` weight, `0.875rem` / `14px`, `1.4` line-height, `0.01em` letter-spacing): Form labels, button copy, navigation items, and badge text.

### Named Rules
**The Fixed Rem Product Rule.** For all administrative and interactive product tables (`/admin` and checkout forms), use fixed rem sizes (`1rem`, `0.875rem`) rather than fluid clamp headings to maintain consistent density and predictable input alignment.

**The Readable Line Rule.** Body copy must use `text-wrap: pretty` to prevent typographic orphans, while headings from `h1` through `h3` must use `text-wrap: balance` to maintain clean visual symmetry.

## 4. Elevation

Morry Store employs a **Lifted & Tactile** elevation strategy. Surfaces rest clean and flat on the Warm Alabaster canvas (`#fbf9f8`) defined by crisp, warm borders (`1px solid #dbc1b8`). Depth is introduced purposefully as a response to user interaction (`:hover`, `:focus`) or architectural hierarchy (modals, sticky header).

### Shadow Vocabulary
- **Ambient Small** (`box-shadow: 0 2px 8px rgba(45, 81, 84, 0.06)`): Subtle elevation applied to active navigation pills, dropdown menus, and small interactive cards.
- **Ambient Medium** (`box-shadow: 0 8px 30px rgba(45, 81, 84, 0.08)`): Standard resting elevation for popovers, product quick-view panels, and floating cart summaries.
- **Tactile Hover Lift** (`box-shadow: 0 12px 40px rgba(45, 81, 84, 0.14)`): Combined with a `-4px` vertical transform (`translateY(-4px)`) on product cards (`.card-lift`) to signal clickable affordance.
- **Modal High** (`box-shadow: 0 16px 50px rgba(45, 81, 84, 0.12)`): Reserved strictly for modals, dialog overlays (`<Dialog>`), and slide-over cart drawers (`<Sheet>`).

### Named Rules
**The Flat-By-Default Rule.** Standard content cards and form sections begin flat on the canvas with a `1px` border (`#dbc1b8`). Ambient teal-tinted shadows are earned through interactive states (hovering a card) or stacking context (opening a drawer or modal overlay).

**The No-Dead-Shadow Rule.** Never use pure black shadows (`rgba(0, 0, 0, opacity)`). All shadows must be tinted with deep teal (`rgba(45, 81, 84, opacity)`) to harmonize with the brand's earthy identity.

## 5. Components

### Buttons (`<Button>`)
- **Shape:** Medium rounded corners (`9px` / `var(--radius-md)`) with crisp `1px` border (or transparent on solid primary).
- **Primary:** Artisanal Terracotta (`#974725`), crisp white text (`#ffffff`), `8px 16px` padding (`h-8` or `h-9`), `500` weight label.
- **Hover / Focus:** Hover shifts background to Terracotta Container (`#d97b54`) with a smooth `200ms` transition. Focus rings display a `3px` Terracotta Container ring (`ring-ring/50`).
- **Secondary:** Slate Teal (`#406467`) background with white text (`#ffffff`), lifting slightly on hover (`color-mix` 5% lighter).
- **Outline / Ghost:** Background `transparent` with `1px` border (`#dbc1b8`), transitioning to `#efeded` on hover (`hover:bg-muted`).

### Product Cards (`.card-lift` / `<Card>`)
- **Corner Style:** Large rounded corners (`12px` / `var(--radius-lg)` or `rounded-xl`).
- **Background:** Pure white card surface (`#ffffff` / `--morry-surface-lowest`) over the Alabaster canvas (`#fbf9f8`).
- **Shadow Strategy:** Flat at rest (`1px solid #dbc1b8`). On hover, lifts smoothly (`translateY(-4px)`) and reveals the Tactile Hover shadow (`0 12px 40px rgba(45, 81, 84, 0.14)`).
- **Internal Padding:** `16px` (`--spacing(4)`) around titles, pricing, and action triggers. Images fill top edge (`rounded-t-xl`).

### Inputs / Form Fields (`<Input>`)
- **Style:** `8px` (`h-8`) or `36px` (`h-9`) height, medium rounded radius (`9px`), transparent or container fill (`#efeded`), `1px` border (`#dbc1b8`).
- **Focus:** Border transitions instantly to Terracotta (`#d97b54`) accompanied by a `3px` soft terracotta ring (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- **Error State:** Border shifts to Error Red (`#ba1a1a`) (`aria-invalid:border-destructive`) with a soft red ring (`ring-destructive/20`).

### Navigation (`<Navbar>`)
- **Structure:** `64px` (`h-16`) sticky top bar. Transparent at absolute top of scroll, transitioning cleanly to `bg-white/95 backdrop-blur-md shadow-sm` when scrolled (`scrolled > 20px`).
- **Interactive Links:** `14px` (`text-sm`), `600` font weight (`font-semibold`). Resting state uses Deep Ink Black (`#1b1c1c`), transitioning to Artisanal Terracotta (`#974725`) on hover and for active route indicators (`<NavLink>`).

### Badges & Chips (`<Badge>`)
- **Style:** Small rounded pills (`rounded-[min(var(--radius-md),10px)]`), `6px 12px` padding, `12px` label font (`text-xs font-medium`).
- **Variants:** Primary terracotta fill (`#974725` with white text) for new product tags; soft Teal Container (`#c3eaed` with `#466a6d` text) for category chips and stock status.

## 6. Do's and Don'ts

### Do:
- **Do** maintain a strict 4.5:1 contrast ratio or higher between body text (`#1b1c1c` or `#55433c`) and its background surface (`#fbf9f8` or `#ffffff`).
- **Do** use teal-tinted ambient shadows (`rgba(45, 81, 84, 0.08–0.14)`) to create natural depth that matches the brand's earthy, tactile identity.
- **Do** test every layout and typographic clamp at mobile (`360px`), tablet (`768px`), and desktop (`1280px`) breakpoints across both Arabic (`RTL`) and English (`LTR`) orientations.
- **Do** provide immediate, transparent feedback on interactive states (`:hover`, `:focus-visible`, `:disabled`, `:loading`) using smooth `150ms–250ms` exponential transitions (`ease`).
- **Do** enforce fixed rem scale typography across administrative tables (`/admin`) and checkout inputs to guarantee clean scanning density and precise form usability.

### Don't:
- **Don't** use generic AI-generated "SaaS cream" templates, uncalibrated default UI component themes, or cold clinical white (`#ffffff`) as the global body background.
- **Don't** create cluttered, discount-shouting promotional layouts with aggressive popup overlays or noisy marketing banners.
- **Don't** build monotonous, identical card grids (`repeat(auto-fill, minmax(...))`) without varying spatial rhythm, intentional whitespace, or visual hierarchy.
- **Don't** apply harsh, over-saturated primary palettes or low-contrast gray-on-tint typography (`#888888` on off-white).
- **Don't** animate `<img>` elements directly on `:hover` (no `transform scale-105` on card images). Always animate the card container (`.card-lift` background, border, or shadow) instead.
- **Don't** use side-stripe borders (`border-left > 1px` colored accent) on cards, alerts, or list items. Use full borders, soft background container tints (`#c3eaed` / `#ffdad6`), or icon indicators instead.
- **Don't** use gradient text (`background-clip: text`) with gradient backgrounds. Emphasize headlines via font weight (`700`), exact sizing, and solid Artisanal Terracotta (`#974725`).
- **Don't** add repetitive numbered section eyebrows (`01 · About`, `02 · Shop`) across every section unless the content represents a strict, sequential step-by-step process.
