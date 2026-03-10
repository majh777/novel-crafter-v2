# NovelCrafter Studio v2

## Overview
Premium AI-powered novel writing & publishing studio built with Next.js 16, TypeScript, Tailwind CSS v4.

## Architecture
- Next.js App Router with all pages under `src/app/`
- Shared layout via `AppShell` + `Sidebar` components
- Demo data seeded in `src/lib/demo-data.ts`
- No backend/database — purely frontend with mock data

## Key Directories
- `src/app/` — Pages (landing, dashboard, wizard, studio, scenes, covers, reader, quality, exports, analytics, settings)
- `src/components/layout/` — AppShell, Sidebar
- `src/components/ui/` — Badge, ProgressBar, ScoreRing
- `src/lib/` — Demo data, types, utilities

## Commands
- `npm run dev` — Development server
- `npm run build` — Production build
- `npm run lint` — ESLint

## Design Tokens
Theme defined in `src/app/globals.css` using CSS custom properties.
Colors: accent (violet), accent-2 (indigo), accent-3 (purple), gold, success, danger, warning.
