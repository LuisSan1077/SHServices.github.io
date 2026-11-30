# S&H Safety Solutions · Design system

Direction: **survey map at dusk.** Cinematic dark sections (hero, engagement steps, founder quote, call to action, footer) alternate with warm, light reading sections, the way Apple's product pages switch between dark showcase bands and bright explanation. The brand's safety amber stays the one action color. The signature visual is a living 3D contour map, like a site survey drawn in light, behind the hero.

Not based on UXKIN examples (not connected). Built from the existing brand plus the person's request for an Apple-style mix of dark and light.

## Color

| Token | Value | Role |
|---|---|---|
| `--night` | `#0E0C09` | Dark sections, hero, footer background |
| `--night-2` | `#17140F` | Raised surfaces on dark |
| `--night-line` | `#2C271F` | Borders and dividers on dark |
| `--paper` | `#F5F2EC` | Light section background |
| `--paper-2` | `#ECE7DD` | Alternate light band, quiet cards |
| `--paper-line` | `#DDD6C8` | Borders and dividers on light |
| `--ink` | `#16130E` | Text on light (16.9:1 on paper) |
| `--ink-2` | `#5B5447` | Secondary text on light (6.9:1) |
| `--snow` | `#F3EEE4` | Text on dark |
| `--snow-2` | `#A39A8A` | Secondary text on dark (6.6:1) |
| `--amber` | `#FFB42E` | Primary: buttons, terrain lines, highlights on dark |
| `--amber-ink` | `#17120A` | Text on amber buttons |
| `--amber-deep` | `#9A5800` | Amber text and links on light (5.6:1 on paper) |
| `--amber-wash` | `#FFF1D6` | Highlight background on light |

One action color (amber). The old coral accent is retired so the Contact button and the main call to action look the same.

## Typography

- **Satoshi** (400, 500, 700, 900; Indian Type Foundry, loaded from Fontshare under the ITF Free Font License) for everything people read; **IBM Plex Mono** (500, self-hosted, OFL) only for small labels, eyebrows and step numbers.
- Display headlines use Satoshi 900 with −0.045em tracking.
- Scale (desktop / phone): display 92/48px, h1 64/40, h2 48/32, h3 24/21, lead 21/18, body 17/16, small 14, label 12 mono uppercase +0.14em.
- Headings 700, tracking −0.035em at display sizes, line height 1.02–1.1. Body line height 1.6, max 68 characters.

## Spacing

8px base: 8, 12, 16, 24, 32, 48, 64, 96, 144. Sections 144px tall padding on desktop, 88px on phones. Content width 1200px; reading width 680px.

## Shape and depth

Radius 14px for cards and panels, 999px for buttons and chips. No drop shadows on light; dark sections get depth from light (the terrain glow), not shadows.

## Components

- **Buttons:** primary = amber pill with amber-ink text; secondary = 1px outline in the section's text color; quiet = text link with arrow. Hover lifts brightness, focus shows a 3px amber ring offset 3px.
- **Navigation:** sticky translucent bar, dark over the hero, blurred background; collapses to a full-screen menu under 900px.
- **Cards:** light cards use paper-2 and a paper-line border; dark cards use night-2 and night-line. No three-identical-card grids: services are a grouped list, steps a track.
- **Inputs:** 52px tall, 1px border, 12px radius, label above, error text below in `#B42318`.

## Stack

Vite + React + TypeScript, Tailwind CSS v4 (base layer), GSAP 3 with ScrollTrigger and SplitText via `@gsap/react`. Hash routes (`#services`, `#services/osha`) keep every old link working. Deployed by GitHub Actions to GitHub Pages.

## Motion

- Hero: WebGL contour terrain drifts slowly, tilts toward the pointer and flattens as you scroll. Static SVG contours when WebGL is missing; frozen frame with `prefers-reduced-motion`.
- Headlines: SplitText line reveal behind a mask (expo-out, 90ms stagger) on every page load.
- Hero copy drifts up and fades as you scroll past it; the header tucks away on scroll down and returns on scroll up.
- Sections: items fade up 28px once as they enter (ScrollTrigger.batch); the home statement brightens word by word, scrubbed to scroll; the steps track and truck are scrubbed; stats count up once.
- Everything runs inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`; with reduced motion the final state shows immediately.
- Never block reading; nothing loops except the terrain.

## Imagery and icons

No photos and no stock. Visual weight comes from type, the terrain, contour linework and the existing line icons (stroke 2, round joins).
