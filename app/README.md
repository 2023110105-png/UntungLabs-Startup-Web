# UntungLabs

> Marketing site for UntungLabs — a product lab building operational tools for modern businesses in Indonesia.

## Overview

UntungLabs develops an integrated ecosystem of business tools:

- **untungPOS** — Point-of-sale for retail and F&B with multi-outlet sync and offline-first mode
- **untungINSIGHT** — Analytics and automated reporting across sales channels
- **untungCOMMERCE** — Unified inventory and order management for omnichannel sellers

This repository contains the public-facing marketing site, built as a single-page application with scroll-driven section navigation.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [React](https://react.dev) 19 + [Vite](https://vitejs.dev) |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) v3 |
| Animation | [GSAP](https://greensock.com/gsap) + ScrollTrigger |
| Icons | [Lucide React](https://lucide.dev) |
| Fonts | Space Grotesk (headings), DM Sans (body), JetBrains Mono (terminal) |

## Project Structure

```
app/
├── index.html              # Entry HTML with Google Fonts preload
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind theme + font/display tokens
├── postcss.config.js       # PostCSS with Tailwind + Autoprefixer
├── src/
│   ├── main.tsx            # Application entry point
│   ├── App.tsx             # React Router setup
│   ├── index.css           # Global styles, CSS variables, custom animations
│   ├── pages/
│   │   └── Home.tsx        # Landing page composition
│   └── sections/
│       ├── Navigation.tsx      # Fixed top nav with scroll-aware blur
│       ├── Hero.tsx            # Terminal-animated hero section
│       ├── Positioning.tsx     # Value prop with SVG visual
│       ├── ProductEcosystem.tsx # Three product cards
│       ├── HowItWorks.tsx      # 4-step timeline
│       ├── Capabilities.tsx    # Bento grid capabilities
│       ├── Vision.tsx          # Manifesto + founder story pillars
│       ├── Pricing.tsx         # Beta pricing tiers
│       ├── Team.tsx            # Founder profile
│       ├── Integrations.tsx    # Integration partner grid
│       ├── SocialProof.tsx     # Beta status + honest metrics
│       ├── CTA.tsx             # Waitlist form (name, email, business type)
│       └── Footer.tsx          # Links + social
```

## Features

- **Scroll-driven animations** via GSAP ScrollTrigger for every section
- **Interactive terminal** in Hero with live typing effect and keyboard input
- **Functional waitlist form** in CTA with validation and success state
- **Responsive design** from mobile to desktop
- **Dark-first UI** with unified `#0a0a0f` canvas and `#141419` surface tokens

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
cd app
npm install
```

### Development

```bash
npm run dev
```

The development server will start at `http://localhost:5173`.

### Build

```bash
npm run build
```

Static output is generated to `dist/`, ready for deployment on Vercel, Netlify, or any static host.

### Lint

```bash
npm run lint
```

## Customization

- **Colors & theme**: Edit `tailwind.config.js` and CSS variables in `src/index.css`
- **Waitlist endpoint**: Update the submit handler in `src/sections/CTA.tsx`
- **Team / founder**: Replace placeholder data in `src/sections/Team.tsx`
- **Integrations**: Add or remove partners in `src/sections/Integrations.tsx`

## License

Proprietary — © 2025 UntungLabs. All rights reserved.

## Contact

For early access, partnerships, or feedback: visit the [live site](https://untunglabs.id) or use the waitlist form.

---

Built with intention in Jakarta, Indonesia.
