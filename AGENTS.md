# AGENTS.md — JODGaming8 Project Architecture

## Overview

Pure static site (no framework, no build step). Three core files are served directly from the repo root via Netlify's CDN.

## File Structure

```
/
├── index.html        # All HTML — single page, 8 sections
├── style.css         # All styles — CSS custom properties, no preprocessor
├── script.js         # All JS — GSAP, AOS, particles, counters, lightbox, form
├── netlify.toml      # Publish dir, cache headers, security headers
├── README.md
└── AGENTS.md
```

## CSS Architecture

- **CSS custom properties** defined in `:root` — all colors, spacing, fonts, transitions reference vars
- **`.glass` utility class** — reusable glassmorphism panel (backdrop-filter + semi-transparent border)
- **`.btn`, `.btn-primary`, `.btn-ghost`** — button system with ripple pseudo-element
- **Section pattern**: every section uses `.section` (padding) + `.container` (max-width centering) + `.section-header`
- **Breakpoints**: 1024px (tablet), 900px (hero collapse), 640px (mobile nav), 420px (tiny screens)
- **No external CSS frameworks** — all styles hand-written

## JavaScript Architecture

- Single `script.js`, no modules, no bundler
- Execution order:
  1. Loader hides after 2.4s → `initHeroAnimations()` fires GSAP timeline
  2. `IntersectionObserver` triggers stat counters and skill bar animations on scroll
  3. GSAP `ScrollTrigger.batch()` handles card entrance animations
  4. Canvas particle system runs its own `requestAnimationFrame` loop
- Custom cursor uses a two-element dot+ring system with lerp smoothing (disabled on touch devices via `(pointer: fine)` media query)
- Lightbox uses inline background gradients as placeholder images (no external image URLs)

## Design Tokens

| Token | Value | Usage |
|---|---|---|
| `--cyan` | `#00f5ff` | Primary accent, glow effects |
| `--purple` | `#7b2fff` | Secondary accent, gradients |
| `--bg-base` | `#05050d` | Page background |
| `--font-head` | Orbitron | All headings, nav, labels |
| `--font-body` | Rajdhani | Body text |
| `--font-mono` | Share Tech Mono | Labels, counters, badges |

## Non-Obvious Decisions

- **Particle canvas is `position: fixed`** — stays behind all content without affecting scroll performance
- **Hero section uses `.hero-wrap` (not `.container`)** — needs `display: grid` for two-column layout while `.container` is used by other sections for single-column centering
- **Stats counter uses `formatNumber()`** — humanizes large numbers (847000 → "847K") for display, raw target stored in `data-target`
- **Gallery lightbox uses CSS gradients** — avoids broken image URLs; captions identify each panel
- **`cursor: none` on body** — replaced by custom cursor JS; mobile breakpoint restores `cursor: auto`
- **AOS `once: true`** — elements animate in only on first scroll-past, not on scroll-back, for performance
