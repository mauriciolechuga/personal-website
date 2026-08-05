---
name: Mauricio Lechuga Portfolio
description: A sharp, modern personal portfolio for a technical digital product & e-commerce specialist.
colors:
  confident-blue: "#2563eb"
  confident-blue-dark: "#60a5fa"
  ink: "#0a0a0a"
  paper: "#fafafa"
  paper-dark: "#0a0a0a"
  surface: "#ffffff"
  surface-dark: "#171717"
  border-light: "#f5f5f5"
  border-dark: "#262626"
  text-secondary: "#737373"
  text-secondary-dark: "#a3a3a3"
typography:
  display:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
  card: "24px"
  hero-card: "40px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "80px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "#262626"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "#404040"
    rounded: "{rounded.xl}"
    padding: "14px 24px"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

# Design System: Mauricio Lechuga Portfolio

## Overview

**Creative North Star: "The Standup Brief"**

Every element reads like a well-run daily standup: crisp, scannable, and traceable back to a real fact. Nothing is decorative for its own sake — a rounded card, a shadow, an accent color only appears because it's doing a job (marking a state, separating a section, drawing the eye to one action). The mood is sharp and modern, not soft-and-friendly: confident whitespace, firm contrast between ink-black and paper-white, and a single restrained blue used sparingly for signal, not decoration.

This is explicitly not a resume-template look. No stock gradients, no generic "SaaS landing page" hero art, no icon soup. The credibility comes from typographic confidence (IBM Plex Sans at real weight contrast — a face with enterprise/engineering pedigree, not another AI-slop default), real content density (achievements, not vague blurbs), and precise, repeatable component geometry — not from visual flourish.

**Key Characteristics:**
- Confident Blue used as a signal color only — status, links, active timeline markers — never as a background fill for large areas outside one intentional full-bleed moment (the contact CTA).
- Firm black/white primary actions; blue is reserved for secondary signals.
- Consistently rounded geometry (never sharp corners) but restrained: rounded, not soft-blobby.
- A full-bleed blue section punctuates an otherwise neutral, paper-toned page to create rhythm without shadows.

## Colors

A near-monochrome neutral base (paper/ink) with one restrained accent; color is used to signal, not decorate.

### Primary
- **Confident Blue** (`#2563eb` light / `#60a5fa` dark): the single accent. Used for the "open to opportunities" status dot, inline emphasis words in the hero, links, the timeline's dot markers, icon accents (download, category icons), the Differentiator Badge (accent border + tinted pill on the one card in a group that matters most), and the visible keyboard-focus ring on every interactive element. Reserved for meaning — status, action, emphasis, focus — never for large decorative fills.

### Neutral
- **Ink** (`#0a0a0a`): primary text in light mode; the page background in dark mode; the fill for primary buttons in light mode.
- **Paper** (`#fafafa`): the page background in light mode; the text color of primary buttons in dark mode.
- **Surface** (`#ffffff` light / `#171717` dark): card and panel backgrounds, sitting one step off the page background.
- **Border** (`#f5f5f5` light / `#262626` dark): hairline dividers between cards, nav, and footer regions — never a heavy stroke.
- **Text Secondary** (`#737373` light / `#a3a3a3` dark): descriptions, metadata, dates, and supporting copy that should recede behind headings.

### Named Rules
**The Signal Rule.** Confident Blue appears on status indicators, links, and small accents — never as a large decorative background outside the one deliberate full-bleed exception (the blue contact CTA). If blue is covering more than a small icon, badge, or line of text, it's being misused.

## Typography

**Display Font:** IBM Plex Sans (with system sans-serif fallback)
**Body Font:** IBM Plex Sans (with system sans-serif fallback)

**Character:** One typeface, carried entirely by weight and size contrast — 700 for anything that needs to command attention, 400-500 for everything that supports it. IBM Plex Sans' engineered, slightly technical letterforms (a face built by IBM for real product/engineering use, not a generic AI-slop default) reinforce the "Sharp & modern" / technical-hybrid positioning on their own, before any copy does the work.

### Hierarchy
- **Display** (700, `clamp(3rem, 6vw, 4.5rem)`, 1.1 line-height, -0.02em tracking): hero headline only.
- **Headline** (700, 2.25rem, 1.2 line-height): section titles ("Experience", "Skills", "Education", "Contact").
- **Title** (700, 1.25rem, 1.3 line-height): card-level headings (job role, degree name).
- **Body** (400, 1rem, 1.6 line-height): descriptions and achievement copy; keep to roughly 60-75ch measure inside cards.
- **Label** (600, 0.75rem, 0.05em uppercase tracking): dates, categories, and metadata tags.

### Named Rules
**The One-Weight-Jump Rule.** Adjacent text elements should differ by a full weight or size step (400→700, body→title), never a half-step — the contrast is the hierarchy.

## Layout

A single `max-w-6xl` (1152px) centered container with `px-6` (24px) horizontal padding at all breakpoints. Vertical rhythm is generous and consistent: `py-20 md:py-28` (80px → 112px) between major sections, creating clear separation without needing dividers except where a full-bleed band already provides one.

Responsive behavior is content-driven, not breakpoint-driven for its own sake: the experience timeline collapses from a fixed two-column layout (desktop, `md:flex-row` — date always left, card always right, never alternating) to a single left-aligned stacked column with a left-side rail (mobile); skills go from a 3-column grid (`lg:grid-cols-3`, chosen because 6 categories divide evenly) down through 2-column (`sm:grid-cols-2`) to 1-column; the nav collapses from an inline link row to a slide-down mobile menu.

Motion carries the layout's entrance: sections fade up (`opacity 0→1`, `y: 30→0`, 0.8s, ease `[0.16, 1, 0.3, 1]`) triggered on scroll (`whileInView`, `margin: -120px` so the animation starts before the section is fully in view); skill cards stagger in at 0.15s intervals. This is restrained, one-directional motion — never bounce, never repeated looping animation outside the small "open to opportunities" status ping.

The Education→Contact seam is a deliberate exception to the standard `py-20 md:py-28` rhythm: Education's bottom padding and Contact's top padding are both trimmed (`pb-12`, `pt-8 md:pt-12`) so the two sections read as one continuous close, rather than the generous separation used everywhere else. Don't "fix" this back to the standard rhythm — the tightness is intentional.

## Elevation & Depth

Depth is ambient and restrained, not structural. Cards sit at `shadow-sm` at rest and lift only slightly to `shadow-md`/`shadow-lg` on hover — a response to interaction, not a baseline visual layer. The page does not lean on shadow for its sense of depth at all: the real depth cue is the blue contact CTA's full-bleed color-block section, which breaks out of the neutral page background entirely, plus soft `blur-3xl` decorative circles inside it for atmosphere.

### Shadow Vocabulary
- **Resting** (`shadow-sm`): default state for all cards (experience, skills, education).
- **Hover** (`shadow-md` to `shadow-lg`): the only elevation change; signals interactivity, never used at rest.
- **Emphasis** (`shadow-xl`/`shadow-2xl`): reserved for the floating back-to-top button and the contact CTA block — the two most attention-getting elements on the page.

### Named Rules
**The Hover-Only Rule.** No card carries a shadow heavier than `shadow-sm` at rest. Depth is earned by interaction, not asserted by default.

## Shapes

Corners are consistently rounded and moderately generous, never sharp, but stop short of "soft blobby": buttons and nav pills use full `rounded-full`/`rounded-xl` (24px) geometry; cards use `rounded-3xl` (24px) up to `rounded-[2.5rem]`/`rounded-[3rem]` (40-48px) for the largest hero-scale containers (education cards, the contact CTA). Borders are hairline (`border` at 1px) and low-contrast, used to separate surfaces rather than to frame them heavily. The timeline uses a thin 2px vertical rule with a small solid-filled circle marker (`border-4` ring) at each entry — the one place a strong stroke is used deliberately, to mark a moment in time.

## Components

### Buttons
- **Shape:** Primary CTAs use `rounded-xl` (24px) or `rounded-full` for compact nav pills.
- **Primary:** Ink-black fill in light mode / paper-white fill in dark mode, inverted text, `px-8 py-4` (large) or `px-4 py-2` (nav pill) padding.
- **Hover:** Fill shifts one neutral step darker/lighter (`neutral-800` / `neutral-200`); no scale or shadow change — the color shift alone carries the feedback, staying crisp rather than bouncy.
- **Secondary:** White/surface background, neutral border, text-neutral-700; border darkens and text goes full-contrast on hover.

### Cards / Containers
- **Corner Style:** `rounded-3xl` (24px) standard; `rounded-[2.5rem]`–`rounded-[3rem]` for hero-scale containers (education entries, contact CTA).
- **Background:** Surface white / neutral-900, one step off the page background.
- **Shadow Strategy:** see Elevation & Depth — `shadow-sm` resting, `shadow-md` on hover only.
- **Border:** hairline neutral-100/800, always present, never heavy.
- **Internal Padding:** generous — `p-8` (32px) standard, up to `p-12`/`p-24` for the hero-scale contact CTA.

### Navigation
- Fixed, full-width, glassmorphic (`backdrop-filter: blur(12px)` over a translucent white/near-black fill) so page content is visible but softened underneath. Hairline bottom border. Link style is plain text at `font-medium`, going full-contrast black/white on hover with no underline. The section currently in view (tracked via `IntersectionObserver`) gets the same full-contrast text plus a 2px Confident Blue underline (`aria-current="location"`) — the one place an underline is used, reserved for live status rather than decoration. Mobile collapses to a slide-down panel with larger touch-friendly link rows (`py-2.5`, ≥44px tap height) and a close (X) toggle. The mobile top bar carries the same one-tap actions as desktop's persistent nav — email and resume download — plus the theme toggle, so contact is never behind an extra tap on either breakpoint. The mobile panel auto-dismisses on scroll and on a tap outside it — a `bg-black/40` scrim sits behind the panel, fading in/out with it, dimming page content without hiding it — it never gets left stuck open over content. The scrim renders via a portal to `document.body` rather than as a nav child: the nav's own `backdrop-filter` creates a containing block that would otherwise clip a `position: fixed` descendant to the nav's own height instead of the viewport.

### Status Badge (signature component)
The small pill badge ("Employed in Waterloo, ON — open to digital product & e-commerce roles") pairs a live-feeling animated ping dot (`animate-ping` ring behind a solid dot) with Confident Blue-tinted text on a pale blue background (`bg-blue-50`/`blue-900/30`) and a matching hairline border. This is the one place motion loops continuously — deliberately, to read as "live status," not decoration.

### Differentiator Badge (signature pattern, reused)
When one card in a group is the evidence for a claim the copy is making, it gets `border-2 border-blue-100 dark:border-blue-900/50` (double the hairline weight of a normal card) plus a small uppercase tinted pill badge (`bg-blue-50 dark:bg-blue-900/30`, `text-blue-700 dark:text-blue-300`) naming why it matters ("Core Strength" on Skills' Technical Foundation card; "Current Role" next to the role title on Experience's current-role card; "Career Pivot" on Experience's Career Break & Upskilling entry — each alongside, not instead of, its tinted focus-area pill). A group can carry more than one highlighted card as long as each badge names a distinct fact (current vs. pivotal), not competing claims to the same "most important" spot. Every non-highlighted sibling card in the same group gets a plain neutral version of the same pill shape (gray text/background) so the contrast — not a second, different device — carries the signal.

**The Reused Differentiator Rule.** When something needs to say "this one matters, and here's specifically why," reuse this accent-border-plus-tinted-pill pattern rather than inventing a second way to say the same thing. Three independent instances (Skills' Core Strength, Experience's Current Role, Experience's Career Pivot) already share it — the next one should too.

### Text Toggle
A no-chrome "Show N more" / "Show less" control for progressively disclosing long lists (Experience achievement bullets beyond the first 3). Styled as plain `text-sm font-semibold` Confident Blue text, no border or background — it reads as a link-level action, not a button, since the surrounding card already supplies enough visual weight. Every Experience card collapses by the same device — no card gets a default-expanded exception. Most collapse at 3 bullets; the three earlier, off-positioning social-strategist roles (pre-2021, not the digital-product/e-commerce focus) collapse tighter at 2 — less initial depth to skim past, using the identical card/toggle, not a different treatment.

### Focus States
Every interactive element (nav links, footer links, buttons, icon links, the Text Toggle) carries an explicit `focus:ring-2 focus:ring-blue-400 focus:ring-offset-2` treatment rather than relying on the browser default outline. This matters most in dark mode, where a default outline can compute to near-black-on-near-black and become effectively invisible against the page's near-black ground.

## Do's and Don'ts

### Do:
- **Do** keep Confident Blue to small, meaningful uses (status, links, icon accents, timeline dots) per the Signal Rule.
- **Do** use full weight/size jumps between hierarchy levels (400→700) rather than subtle half-steps.
- **Do** reserve shadow increases for hover states only — never raise a card's resting shadow.
- **Do** keep corner radii generous and consistent (24px+ on cards, pill/24px on buttons) — never introduce a sharp 0-4px corner.
- **Do** let the blue contact CTA's full-bleed color-block section be the depth statement; don't add shadow to compensate elsewhere.
- **Do** reuse the Differentiator Badge (accent border + tinted pill) whenever something needs to signal "this one matters most" — don't invent a second device for the same job.
- **Do** give every interactive element an explicit `focus:ring-2 focus:ring-blue-400 focus:ring-offset-2` — the default browser outline isn't reliable across all of this system's surface colors.

### Don't:
- **Don't** use blue as a large background fill outside that one intentional full-bleed section.
- **Don't** introduce stock gradients, generic hero illustrations, or icon-soup decoration — the anti-reference is generic template resume sites, and any addition that reads like a Canva resume builder is a regression.
- **Don't** add bounce, scale-pop, or looping motion to interactive elements; entrance motion is a single fade-up, hover feedback is a color/shadow shift only.
- **Don't** invent or embellish achievement metrics or employer facts when touching card content — this is a factual CV, not marketing copy.
