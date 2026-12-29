# Khubra Al Hawa Co. — Product UX & Design System Specification

> **Source of Truth**: All product copy, metrics, legal credentials, client references, regional coverage, and contact details are sourced strictly from the attached Khubra Al Hawa Co. (شركة خبراء الهواء لصيانة المعدات) Company Profile. No external claims, response times, certifications, awards, testimonials, or brand logos have been invented.

---

## 1. Product Understanding & Research

### Problem Statement
Multi-site facility managers and procurement leads across Saudi Arabia must vet maintenance vendors quickly for:
- Technical breadth across **HVAC/R, refrigeration, electrical, controls, and MEP** (and explicit clarity on exclusions — e.g., **duct fabrication & installation are not offered**).
- Proof of **controlled-access compliance** (airports, universities, malls, giga-project sites, Royal Commission permits).
- Official corporate readiness (`CR`, Unified National Number, documentation packs, and transparent lineage explaining historical **Air Masters Est.** records).

### Primary & Secondary User Personas

| Persona | Primary Goals | Key Pain Points | Primary Action |
|---|---|---|---|
| **Facility Manager** (Food-service, retail, mall, airport catering) | Confirm equipment capability, geographic coverage in their city, and reliable PPM/corrective workflow | Vendors claiming unverified "24/7" SLAs or hiding scope limits like duct fabrication | **Request a Site Survey** via `contact.html` or direct phone call |
| **Procurement / Vendor Registration Officer** | Verify legal entity status, copy CR/UNN cleanly, audit reference history, and request prequalification pack | Missing registration numbers, unclear historical record names, unlabelled client relationships | **Copy CR/UNN** & **Request Vendor Pack** (`contact.html?type=Vendor+Prequalification`) |

### Differentiators Anchored in Profile Facts
- `587+` client locations served to date across `5` regions of Saudi Arabia.
- `50+` technical and support workforce capacity.
- Controlled-access site history supported by RAMS, airport passes, Royal Commission permits, and PPM/before-and-after documentation.
- Transparent disclaimers regarding historical activity, **Tim Hortons** inspection/proposal activity, and **Air Masters Est.** historical records.

---

## 2. Design Direction & Visual Identity

- **Tone**: Industrial, calm, luminous, and enterprise-authoritative — inspired by modern commercial product clarity (Stripe / Siemens / Google Cloud) rather than noisy decorative templates.
- **Principles**: High signal-to-noise ratio, generous negative space, crisp `1px` hairlines (`#E2E9F0`), subtle layered elevation, disciplined `#1AA3D0` focal accents, balanced `DM Sans` / `IBM Plex Sans Arabic` bilingual typography, and zero gratuitous visual gimmicks.
- **Brand Mark**: Minimal geometric 3-line airflow emblem (inline SVG) paired with English & Arabic legal names. Brand logos of third-party clients are intentionally omitted; client references appear as clean monochrome text tiles.

---

## 3. Color System (Tokens in `styles.css`)

| Token | Value | Role |
|---|---|---|
| `--navy` | `#0A1F38` | Primary brand dark surface (Hero, Process, Coverage, Contact, Dossier) |
| `--navy-soft` | `#102A49` | Elevated dark surface / step badges |
| `--navy-deep` | `#071628` | Footer anchor surface |
| `--panel` | `#163A63` | Secondary brand navy (active icons, labels) |
| `--cyan` | `#1AA3D0` | Primary accent (CTAs, active indicators, progress hairline) |
| `--cyan-hover` | `#148DB5` | Hover state on primary CTA buttons |
| `--cyan-tint` | `#EAF6FB` | Soft accent surface (icon badges, category pills) |
| `--ice` | `#F3F7FA` | Alternating light band background |
| `--white` | `#FFFFFF` | Primary card and light band surface |
| `--text` | `#33475B` | Primary body copy on light backgrounds |
| `--muted` | `#5C7185` | Secondary descriptions, captions, metadata |
| `--line` | `#E2E9F0` | Hairline border on light surfaces |
| `--line-dark` | `rgba(255,255,255,0.12)` | Hairline divider on navy surfaces |
| `--success` / `--success-bg` | `#0F766E` / `#E6F6F4` | Form confirmation feedback |
| `--warning` / `--warning-bg` | `#A16207` / `#FEF7E6` | Scope limitation callout semantics |
| `--error` / `--error-bg` | `#B91C1C` / `#FEECEC` | Inline validation errors |
| `--disabled-bg` / `--disabled-text` | `#EEF2F6` / `#8C9DB0` | Disabled controls |

---

## 4. Typography System

- **Latin**: `DM Sans` (400, 500, 600, 700)
- **Arabic (RTL)**: `IBM Plex Sans Arabic` (400, 500, 600, 700)
- **Monospace**: System monospace stack for drop-in asset filenames & numerical indicators

| Role | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|
| Hero Display (`H1`) | `clamp(2.55rem, 5.2vw, 4.4rem)` | 700 | `1.04` (`1.24` AR) | `-0.035em` (`0` AR) |
| Sub-page Hero (`H1`) | `clamp(2.2rem, 4.6vw, 3.6rem)` | 700 | `1.08` (`1.24` AR) | `-0.03em` (`0` AR) |
| Section Title (`H2`) | `clamp(2rem, 3.8vw, 3rem)` | 700 | `1.10` (`1.25` AR) | `-0.028em` (`0` AR) |
| Card Title (`H3`) | `1.03rem`–`1.28rem` | 700 | `1.25` | `-0.015em` |
| Body Lead | `1.04rem`–`1.15rem` | 400 | `1.62`–`1.65` | `0` |
| Body Regular | `0.93rem`–`1rem` | 400 | `1.6` | `0` |
| Caption / Label | `0.72rem`–`0.82rem` | 600–700 | `1.2` | `0.08–0.1em` EN / `0` AR |
| Button | `0.85rem`–`0.92rem` | 600 | `1` | `0` |

---

## 5. Layout, Grid & Spacing System

- **Base Scale**: `4px` / `8px` increments (`--s-1: 4px` through `--s-24: 96px`).
- **Container**: `max-width: 1240px`, horizontal padding `20px` (mobile) / `36px` (`>= 768px`).
- **Section Padding**: `80px` vertical (mobile) / `116px` vertical (`>= 1024px`).
- **Border Radius**: `--r-sm: 8px`, `--r-md: 14px`, `--r-lg: 20px`, `--r-pill: 999px`.
- **Breakpoints**:
  - Small mobile: `320px`
  - Mobile: `390px` (1-column flow, drawer nav, vertical process timeline)
  - Tablet: `768px` (2-column grids, horizontal 3-col KPI strip)
  - Laptop: `1024px` (split hero, pinned 6-step horizontal process timeline, 3-col gallery/services/projects)
  - Standard desktop: `1280px`
  - Large desktop: `1440px+`

---

## 6. Information Architecture & Multi-Page Structure

```mermaid
flowchart TD
  H["Home (index.html)"] --> A["About (about.html)"]
  H --> C["Contact (contact.html)"]
  H --> S["#services (9 expandable cards)"]
  H --> P["#process (6-step pinned workflow)"]
  H --> PR["#projects (16 filterable sites)"]
  H --> M["#coverage (5-region interactive map)"]
  H --> R["#references (44 searchable text tiles)"]
  H --> G["#gallery (6-slot grid + lightbox)"]
  A --> CRED["#credentials (CR, UNN, 10 docs)"]
  A -->|Request Vendor Pack| C
  C --> FORM["Validated Survey / Prequalification Form (mailto:)"]
  C --> FAQ["Procurement & Scope FAQ"]
```

### Primary Navigation (Shared Across All 3 Pages)
`Home` · `About` · `Services` · `Projects` · `Coverage` · `Contact` | Controls: `EN / العربية` Toggle · `Request a Survey` CTA

---

## 7. User Journey Maps

1. **Facility Manager Survey Journey**: `index.html` Hero → View Capabilities (`#services`, sees Scope Limitation clearly) → Filter `#projects` / check city in `#coverage` → Click `Request a Survey` → `contact.html` → Submit validated form → Pre-filled email to `info@airmasters4hvac.com`.
2. **Procurement Pre-Qualification Journey**: `index.html` → `about.html` → Copy `CR 1010656386` & `UNN 7006766229` → Review 10 available documents & `Air Masters Est.` note → Click **Request Vendor Pack** → Redirects to `contact.html?type=Vendor+Prequalification` with dropdown pre-selected.

---

## 8. Wireframe Blueprints (Desktop)

- **Home (`index.html`)**: `[Sticky Header] → [Split Hero: Copy + Photo Card] → [3-Col Stats] → [About 4-Col + 8 Sectors] → [9-Card Expandable Services + Scope Notice] → [Pinned 6-Step Process + Compliance Chips] → [Filterable 16 Projects] → [Saudi Map + Regional Card] → [Searchable 44 Client Tiles + Disclaimers] → [Uniform 3-Col Gallery + Lightbox] → [Credentials Dossier] → [Contact + Form] → [4-Col Footer]`
- **About (`about.html`)**: `[Sticky Header] → [Breadcrumb Page Hero] → [3-Col Stats] → [4-Col Overview Pillars + 8 Sectors] → [Credentials Dossier + 10 Docs Checklist + Scope Notice] → [Bottom CTA Band] → [Footer]`
- **Contact (`contact.html`)**: `[Sticky Header] → [Breadcrumb Page Hero] → [Split: Direct Contact & Copyable Reg Card | Validated Enquiry Form] → [Procurement FAQ Accordion] → [Footer]`

---

## 9. Reusable Component Library & Interaction States

- **Navigation**: Sticky frosted header, active pill link (`aria-current="page"`), breadcrumbs on sub-pages, mobile slide drawer.
- **Buttons**: Primary cyan pill, Outline light/dark pills, Copy pills (`Copy` → `Copied` toast), Disabled state (`--disabled-bg`), icon arrow micro-shift.
- **Interactive Data**: Filter pill bar (`aria-pressed`/`.is-active`), live search input with focus ring (`0 0 0 4px var(--cyan-ring)`), expandable accordion cards (`grid-template-rows` + `aria-expanded`), native `<details>` FAQ accordion.
- **Forms & Feedback**: Text/Email/Select/Textarea inputs, inline accessible error states (`role="alert"`, `.is-invalid`), success confirmation box (`--success-bg`), toast notifications (`role="status"`), keyboard-navigable Lightbox (`Esc`, `←`, `→`).

---

## 10. Interaction & Micro-Animation Specifications

- **Preloader (`index.html`)**: Minimal `< 1s` progress bar wipe; bypassed under `prefers-reduced-motion`.
- **Smooth Scrolling**: Lenis `1.1.18` synced with GSAP `3.12.5` ScrollTrigger.
- **Scroll-Linked**: `2px` top progress hairline (`scaleX`), gentle hero parallax, once-only stat count-up, desktop-pinned 6-step Process hairline, staggered gentle fade/rise reveals (`transform` & `opacity` only).
- **Transitions**: `cubic-bezier(0.16, 1, 0.3, 1)` (`0.2s` fast, `0.35s` medium).

---

## 11. Accessibility (WCAG 2.2 AA) & Performance

- **Accessibility**: Skip link, semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `aria-current="page"`, `aria-expanded`, `aria-live="polite"`, `role="alert"` inline validation, visible `:focus-visible` cyan outlines, `unicode-bidi: plaintext` for mixed EN/AR punctuation safety, and `@media (prefers-reduced-motion: reduce)` override.
- **Performance**: Zero build step, pure vanilla HTML/CSS/JS, lazy-loaded gallery images (`loading="lazy"`), `fetchpriority="high"` on hero showcase image, pinned CDN versions for Lenis/GSAP, and transform/opacity-only animations.

---

## 12. Quality Control & Developer Handoff Notes

- **Drop-In Assets**: Replace `assets/airport-condensing-units.jpg` (currently an illustrative unbranded visual) and supply the 5 remaining gallery photos (`industrial-water-chiller.jpg`, `package-ac-overhaul.jpg`, `lv-switchgear-inspection.jpg`, `fresh-air-filter-maintenance.jpg`, `control-panel-troubleshooting.jpg`) plus optional `hero-rooftop-hvac-service.jpg`.
- **Files Delivered**:
  - [index.html](../index.html) — Flagship Home Page
  - [about.html](../about.html) — Dedicated About & Credentials Page
  - [contact.html](../contact.html) — Dedicated Contact, Form & FAQ Page
  - [styles.css](../styles.css) — Unified Design System Tokens & Components
  - [main.js](../main.js) — Multi-Page Logic, Validation, RTL Switcher & Motion
  - [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — Complete UX & Design System Documentation
