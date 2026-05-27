# JODGaming8 — Official Gaming Website

A premium dark-themed gaming creator website for **JODGaming8**, featuring glassmorphism panels, neon effects, animated particles, and smooth GSAP/AOS animations across all sections.

## Key Technologies

- **HTML5** — semantic, SEO-optimized structure
- **CSS3** — custom properties, glassmorphism, neon glow effects, responsive grid layouts, custom scrollbar
- **JavaScript (ES6+)** — modular, no build step required
- **GSAP 3 + ScrollTrigger** — hero entrance animations, parallax, scroll-driven batching
- **AOS (Animate On Scroll)** — section reveal animations
- **Font Awesome 6** — icon library
- **Google Fonts** — Orbitron (headings), Rajdhani (body), Share Tech Mono (labels)

## Sections

1. Hero — animated logo, CTA buttons, social links, floating hexagon avatar
2. About — creator journey, skill bars, achievement cards
3. Content — featured video grid with play buttons and metadata
4. Statistics — animated counters (subscribers, views, uploads, community)
5. Gallery — responsive masonry grid with lightbox
6. Social Media — platform cards (YouTube, Discord, Instagram, X, Telegram)
7. Contact — validated contact form with success feedback
8. Footer — quick navigation, social links, copyright

## Running Locally

No build step is needed — this is a pure static site.

```bash
# Using the Netlify CLI (recommended — emulates all Netlify features)
netlify dev

# Or any static server, e.g.:
npx serve .
```

The site is served from the repository root (`publish = "."`).
