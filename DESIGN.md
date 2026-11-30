# S&H Safety Solutions · Design system: "Field Manual"

The site reads like a well-made safety field manual crossed with real safety signage: warm paper, black ink, safety orange, big condensed headlines, numbered chapters and inspection checklists. Safety signage is designed to be read fast, from a distance, by everyone, so the visual language and the accessibility goals point the same way.

**Signature idea, the Hazard Walk:** the home hero is a dark, line-drawn worksite. A flashlight follows the pointer (or your finger), and six hazards light up. Each one opens a card naming the S&H services that address it, with a prefilled "Email about this" button. It explains the business before anyone reads a paragraph.

**Conversion goal:** get a qualified visitor to email or call. Every chapter ends in an email action. Emails open prefilled with a subject and a short template. Phones get a sticky Call / Email bar. The hero keeps to one message and two actions; credentials live on the About and Founder pages.

References studied (patterns only, nothing copied): Apple and Polestar style references (AnimatedWebs) for restraint and type scale; ANSI Z535 signage conventions for color roles.

## Color

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F3EFE6` | Page background |
| `--paper-2` | `#E9E3D6` | Alternate band, cards on paper |
| `--ink` | `#121110` | Text, rules, borders, dark bands |
| `--ink-2` | `#4A453D` | Secondary text on paper |
| `--muted` | `#6A6357` | Labels, metadata on paper |
| `--night` | `#151310` | Dark scene and dark chapters |
| `--snow` | `#F3EFE6` | Text on dark |
| `--snow-2` | `#B8AF9F` | Secondary text on dark |
| `--orange` | `#FF5B1A` | Primary action fill, marks and rules |
| `--orange-display` | `#E04B14` | Orange headline text on paper (3.5:1, large text) |
| `--orange-ink` | `#B23B00` | Orange text and links on paper |
| `--yellow` | `#FFC400` | Caution markers, focus ring |
| `--action-ink` | `#170700` | Text on orange buttons |

One action color (orange). Yellow only for caution markers and focus. No gradient text. All text pairs meet WCAG AA (checked with axe-core).

## Typography

- **Anton** (self-hosted, SIL OFL): display only, uppercase chapter titles and big numbers.
- **Satoshi** (Fontshare, ITF Free Font License, loaded from Fontshare and disclosed in the privacy notice): everything people read.
- **IBM Plex Mono** 500 (self-hosted, OFL): chapter numbers, labels, codes such as 29 CFR references.
- Scale (desktop / phone): display 104/52, h1 80/44, h2 52/34, h3 24/21, lead 20/18, body 17/16, small 14, label 12 mono +0.14em.
- Body line height 1.6, max 66 characters. Display line height 0.95.

## Spacing and layout

8px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Chapters: 128px vertical on desktop, 80px on phones. Content width 1240px; reading width 640px. Chapters are separated by 2px ink rules, not floating cards.

## Texture

A faint paper grain on light sections, a blueprint grid on dark chapters, and a square-dot grid in the Hazard Walk and the closing chapter. All are low-contrast backgrounds that never sit behind text at a level that affects readability.

## Shape and depth

Square corners everywhere, except circular hazard markers. Depth comes from a hard offset shadow (4px 4px 0 ink) on primary buttons and hazard cards, like a printed label. No soft shadows.

## Components

- **Primary button:** orange fill, 2px ink border, hard offset shadow; pressing removes the offset. 52px tall.
- **Secondary button:** paper fill, 2px ink border. On dark: transparent with snow border.
- **Text link:** ink text with a 3px orange underline.
- **Chapter head:** mono chapter number (01, 02…) + Anton title + 2px rule.
- **Checklist:** square checkbox that ticks when scrolled into view (static with reduced motion).
- **Mobile action bar:** fixed bottom, Call and Email, 56px, safe-area aware.
- **Focus:** 3px solid yellow outline with an ink ring, visible on paper and dark.

## Motion (web-studio motion-ux rules)

- Hazard Walk flashlight follows the pointer with a short ease; hazards found are counted. Keyboard: each hazard is a button, and focusing one moves the light to it.
- Headlines: Anton lines slide up behind a mask (expo-out, 80ms stagger).
- Chapters: items rise 24px and fade in once; checklists tick in sequence; the seven-step procedure fills a hazard-stripe bar scrubbed to scroll; numbers count up once.
- Primary buttons: offset shadow collapses on press (120ms).
- `prefers-reduced-motion`: the scene is fully lit, everything shows in its final state, nothing is scrubbed.

## Stack

Vite + React + TypeScript, Tailwind CSS v4 (base layer), GSAP 3 (ScrollTrigger, SplitText) via `@gsap/react`. Hash routes keep old links working (`#services`, `#services/osha`). Deployed by GitHub Actions to GitHub Pages.
