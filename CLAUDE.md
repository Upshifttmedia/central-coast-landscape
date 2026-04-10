# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
npm run lint     # Run ESLint
npm start        # Start production server
```

## Tech Stack

- **Next.js 14** with App Router (`src/app/`)
- **TypeScript** with strict mode; path alias `@/*` → `src/*`
- **Tailwind CSS** with custom theme (see `tailwind.config.ts`)
- **Google Fonts:** Barlow Condensed (`--font-barlow`) and DM Sans loaded via `next/font/google` in `layout.tsx`

## Architecture

**Section-based homepage composition:** `src/app/page.tsx` assembles standalone section components — `HeroSection`, `StatsSection`, `ServicesSection`, `ProjectsSection`, `AboutSection`, `WhyChooseUs`, `QuoteForm`. Inner pages (`/services`, `/projects`, `/about`, `/contact`) follow the same pattern.

**All pages use `"use client"`** and handle their own scroll-triggered animations via `useIntersectionObserver` (from `src/hooks/`).

**Animation patterns:**
- Scroll reveals: `useIntersectionObserver` hook toggles CSS classes/inline styles
- Parallax: `scroll` event listeners with `window.scrollY` calculations in component `useEffect`
- Counters: `useCounter` hook with easing, triggered by intersection
- Infinite ticker: CSS `@keyframes ticker` defined in `tailwind.config.ts`

## Styling Conventions

- Dynamic/animated styles use **inline styles** (e.g., `transform`, `opacity` driven by state)
- Layout, spacing, and responsive design use **Tailwind classes**
- Fluid typography uses `clamp()` in inline styles
- Brand colors defined in `tailwind.config.ts`: `charcoal` (#1A1A1A), `concrete` (#2C2C2C), `amber` (#C8963E)
- CSS custom properties (`--amber`, `--charcoal`, etc.) available globally via `globals.css`

## Key Configuration

- `next.config.js` — remote image domains: `images.unsplash.com`, `plus.unsplash.com`
- Static assets (construction photos) live in `public/`
- `.claude/launch.json` — Claude dev server runs `npm run dev` on port 3000 with `autoPort: true`
