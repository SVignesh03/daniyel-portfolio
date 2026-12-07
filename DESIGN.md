---
name: E.T. Daniyel — Senior Business Analyst Portfolio
description: Functional Specification Dossier visual system pairing mineral-white surfaces, deep forest green conversion anchors, and controlled rose-pink domain classification.
colors:
  primary: "#065F46"
  primary-hover: "#044E3B"
  primary-tint: "#ECFDF5"
  accent-rose: "#E11D48"
  accent-rose-tint: "#FFE4E6"
  accent-rose-ink: "#9F1239"
  surface-canvas: "#F8FAFC"
  surface-card: "#FFFFFF"
  border-hairline: "#E2E8F0"
  ink-primary: "#0F172A"
  ink-secondary: "#334155"
  ink-muted: "#475569"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface-card}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-canvas}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  chip-category:
    backgroundColor: "{colors.accent-rose-tint}"
    textColor: "{colors.accent-rose-ink}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  chip-filter-active:
    backgroundColor: "{colors.accent-rose}"
    textColor: "{colors.surface-card}"
    rounded: "{rounded.full}"
    padding: "8px 14px"
  card-case-study:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
---

# Design System: E.T. Daniyel — Senior Business Analyst Portfolio

## Overview

**Creative North Star: "The Functional Specification Dossier"**

This system translates the discipline of Business Analysis—BRD/SRS clarity, BPMN workflow logic, and UAT sign-off governance—into a calm, high-trust editorial interface modeled after CodeVerse Lab's clean filterable portfolio structure. Rather than relying on decorative stock illustrations or synthetic metric cards, authority comes from crisp structural framing, disciplined typographic hierarchy, and inspectable specification depth.

Every surface alternates intentionally between pure crisp white and soft mineral off-white separated by 1px hairline rules. Deep forest green anchors primary headings and discovery-call conversion actions, while controlled rose-pink classifies engagement domains and active filter states with strict restraint.

**Key Characteristics:**
- Structural 1px hairline grids (`#E2E8F0`) replace heavy drop shadows as the primary spatial organizer.
- Strict dual-accent discipline: deep forest green (`#065F46`) for authority and conversion; controlled rose-pink (`#E11D48` / `#FFE4E6`) for category taxonomy and active filter states.
- Zero kickers above headings, zero decorative gradients, and zero fabricated metrics under strict client NDA rules.

## Colors

The palette pairs cool mineral neutrals with an authoritative forest green primary and a tightly scoped rose-pink classification accent.

### Primary
- **Deep Forest Green** (`#065F46`): Primary section headings, H1 display headline, primary conversion buttons (`Book a Discovery Call`), specification checkmarks, and focus-visible rings.
- **Forest Canopy Hover** (`#044E3B`): Hover and active state for primary forest green buttons.
- **Mint Selection Tint** (`#ECFDF5`): Subtle primary-tinted surface reserve.

### Secondary
- **Controlled Rose-Pink** (`#E11D48`): Solid active filter pill background (paired with pure white `#FFFFFF` text for 4.70:1 WCAG AA contrast and a solid `#FFFFFF` / `#9F1239` inner count pill), and business-rule bullet markers inside the detail drawer.
- **Rose Tint** (`#FFE4E6`): Background fill for engagement category badges and methodology stage badges.
- **Deep Rose Ink** (`#9F1239`): Accessible text ink on `#FFE4E6` rose-tint chips (6.45:1 WCAG AA/AAA contrast).

### Neutral
- **Crisp White** (`#FFFFFF`): Elevated specification cards, hero background, methodology strip cells, detail drawer body, and bottom CTA container.
- **Mineral Off-White** (`#F8FAFC`): Primary page canvas, case study grid section ground, deliverable pills, and drawer header/footer bands.
- **Hairline Slate** (`#E2E8F0`): 1px structural borders and internal divider rules across all sections and cards.
- **Ink Slate** (`#0F172A`): Card titles, strong inline emphasis, and secondary button text.
- **Body Slate** (`#334155`): Primary narrative copy and drawer specification bullets.
- **Muted Slate** (`#475569`): Supporting section descriptions and business problem summaries.

### Named Rules
**The Two-Role Accent Rule.** Forest green (`#065F46`) owns authority and conversion; rose-pink (`#E11D48` / `#FFE4E6`) owns domain classification and active filter selection. Neither color is used as ambient page decoration.

## Typography

**Display Font:** `Schibsted Grotesk` (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** `Schibsted Grotesk` (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** `Geist Mono` (with `ui-monospace, monospace` fallback)

**Character:** Crisp Nordic grotesque proportions with strong legibility at both display and dense specification-list sizes, paired sparingly with monospace strictly for engagement index codes (`ENG-01`–`ENG-05`), numeric counts, and sequential stage identifiers (`Stage 01`–`Stage 04`).

### Hierarchy
- **Display** (700, `3.25rem` desktop / `2.25rem` mobile, `1.08` line-height, `-0.03em` tracking): Hero positioning headline in `#065F46`.
- **Headline** (700, `1.875rem` desktop / `1.5rem` mobile, `1.2` line-height, `-0.02em` tracking): Section titles (`Selected CodeVerse Lab Engagements`, `How I Work`, `Need Clarity Before You Build?`).
- **Title** (700, `1.25rem`, `1.3` line-height): Case study card titles and methodology stage headings.
- **Body** (400, `1rem`–`1.125rem`, `1.65`–`1.75` line-height, max `65ch`): Editorial intro, problem statements, BA approaches, and functional scope lists.
- **Label** (600, `0.75rem`, `1.4` line-height): Engagement codes (`ENG-01`), category chips, deliverable pills, and drawer specification section headers (`font-mono` strictly on codes, numeric counts, and step digits `01`–`04`).

### Named Rules
**The No-Kicker Rule.** Headings stand on their own without uppercase eyebrow labels stacked above them.
**The Honest Mono Rule.** `Geist Mono` is reserved exclusively for tabular counts, stage indices, and engagement codes—never as a decorative stand-in for prose.

## Layout

The page uses a single centered `max-w-6xl` (`1152px`) container with `16px` / `24px` / `32px` responsive horizontal padding (`px-4 sm:px-6 lg:px-8`) and alternating `#FFFFFF` / `#F8FAFC` full-bleed bands separated by 1px `#E2E8F0` borders:
1. Sticky top navbar (`64px` height) with single-row desktop links (scroll-active state) collapsing to a dismissible menu drawer under `768px`, plus an always-visible mobile `Book a Call` CTA.
2. Asymmetric 12-column hero (`8` columns narrative + CTAs + NDA-safe call note, `4` columns compact `248px` framed portrait card) followed immediately above the fold by the 3-column horizontal `Core Practice Pillars` ledger.
3. Filterable case study grid (`1` column mobile, `2` columns tablet/desktop, with an odd 5th card spanning `2` columns cleanly in a two-column internal split; URL-synced `?category=` & `?study=`).
4. Four-stage methodology grid (`1` column mobile, `2` columns tablet, `4` columns desktop) sharing unified 1px hairline cell borders.
5. Bottom CTA banner and co-branded footer.

## Elevation & Depth

Surfaces are flat by default and establish hierarchy through `#FFFFFF` vs. `#F8FAFC` tonal contrast and 1px `#E2E8F0` borders. Ambient shadow appears only on interactive elevation states: hovering a case study card (`0 10px 28px -12px rgba(6, 95, 70, 0.16)`) and opening the modal specification drawer (`0 25px 50px -12px rgba(15, 23, 42, 0.25)` over a `rgba(15, 23, 42, 0.45)` backdrop).

### Named Rules
**The Flat-By-Default Rule.** Rested containers never carry drop shadows; depth is earned only by interactive card hover and modal drawer overlays.

## Shapes

Controlled rectangular geometry with consistent corner radii: `8px` (`rounded-lg`) for primary/secondary buttons, stakeholder tags, and navbar controls; `12px` (`rounded-xl`) for case study cards, hero practice ledger, and methodology strip; `16px` (`rounded-2xl`) for the bottom CTA banner and mobile sheet top corners; and `9999px` (`rounded-full`) reserved for filter tabs and category/co-brand badges. All stroked borders are uniform `1px solid` (no one-sided accent bars).

## Components

### Buttons
- **Shape:** `8px` radius (`rounded-lg`).
- **Primary:** Deep forest green `#065F46` fill, pure white `#FFFFFF` semibold text, `12px 20px` padding (compact `8px 16px` in navbar).
- **Hover / Focus:** Transitions to `#044E3B` on hover; crisp `2px solid #065F46` focus ring with `2px` offset.
- **Secondary:** `#F8FAFC` fill, `#0F172A` text, `1px solid #E2E8F0` border, shifting to `#FFFFFF` with `#065F46` border tint on hover.

### Chips
- **Category & Stage Badge:** `#FFE4E6` fill, `#9F1239` text (WCAG AA compliant), `1px solid #FECDD3` border, `9999px` pill radius (`6px` radius on Stage badges).
- **Filter Tab (Active / Inactive):** Active uses `#E11D48` solid fill with `#FFFFFF` text and `#FFFFFF` / `#9F1239` count badge; inactive uses `#FFFFFF` fill with `#334155` text, `#475569` count badge, and `#E2E8F0` border, shifting toward `#FFE4E6` / `#9F1239` on hover (`min-height: 44px`).
- **Deliverable Pill:** `#F8FAFC` fill, `#334155` text, `1px solid #E2E8F0` border, `6px` radius (2 distinguishing highlights per grid card; complete list inside the drawer).

### Cards / Containers
- **Corner Style:** `12px` (`rounded-xl`).
- **Background:** `#FFFFFF` on `#F8FAFC` canvas.
- **Shadow Strategy:** Flat at rest; subtle forest-tinted lift on hover alongside `#065F46` border emphasis.
- **Border:** `1px solid #E2E8F0`.
- **Internal Padding:** `24px` mobile / `28px` desktop.

### Navigation
- Sticky `64px` solid `#FFFFFF` header housing `"E.T. Daniyel"` wordmark, a bordered `"CodeVerse Lab"` external link (`#F8FAFC` / `#E2E8F0`), four scroll-tracked anchor links (`About`, `Case Studies`, `Process`, `Contact`), primary `"Book a Discovery Call"` CTA (compact `"Book a Call"` on `<640px`), and an `Esc`/outside-click dismissible mobile menu below `768px`.

### Specification Drawer (Signature Component)
- Accessible slide-over dialog (`max-w-2xl` right panel on desktop, bottom sheet on mobile) displaying Problem Statement, Requirement Artifacts Produced, Stakeholder Groups Aligned, Key Business Rules & Edge Cases Resolved, Functional Scope Delivered, and Prev/Next engagement traversal with `Esc` close, focus trap, and trigger focus restoration.

## Do's and Don'ts

### Do:
- **Do** use `#9F1239` (not raw `#E11D48`) for text inside `#FFE4E6` rose-tint badges so all category chips exceed 4.5:1 WCAG 2.1 AA contrast.
- **Do** preserve `1px solid #E2E8F0` hairlines as the primary separation mechanism between cards, ledger rows, and methodology stages.
- **Do** keep all case study descriptions anonymized and grounded in BA deliverables without fabricated metrics.

### Don't:
- **Don't** add eyebrow/kicker labels above section or hero headings.
- **Don't** add dark-mode overrides, generic stock illustrations, or decorative gradient blobs.
- **Don't** use one-sided accent bars (`border-l-4`) on cards or callouts.

