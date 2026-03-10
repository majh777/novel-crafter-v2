# NovelCrafter Studio v2

A premium AI-powered novel writing and publishing studio. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Project Dashboard** — Overview of all novels with status cards, quality scores, and progress tracking
- **Novel Creation Wizard** — Step-by-step wizard for concept, genre, voice, target length, pipeline presets, and model routing
- **Generation Studio** — Real-time pipeline visualization with stage progress, logs, metrics, and quality scorecards
- **Scene Architect** — Chapter blueprint with expandable scene trees, POV tracking, location, and mood metadata
- **Cover Lab** — Gallery of AI-generated cover variations with selection states, ratings, and prompt details
- **Manuscript Reader** — Polished reading view with adjustable font size, chapter navigation, and editorial tools
- **Quality & Readiness** — Multi-dimensional scoring (coherence, voice, pacing, grammar, originality) with heatmaps and checklists
- **Export Center** — EPUB, DOCX, PDF, HTML, and source bundle exports with distribution compatibility info
- **Analytics & Portfolio** — Creative output charts, cost breakdowns, model usage, and achievement badges
- **Settings** — Model routing defaults (Claude/DeepSeek/GPT), API key management, themes, and notifications

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: CSS animations + Framer Motion (available)
- **Charts**: Recharts (available), custom CSS bar charts

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel --yes
```

### Option 2: Git Push

1. Push this repo to GitHub
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Deploy with default settings (no environment variables required)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── dashboard/         # Project dashboard
│   ├── new-novel/         # Novel creation wizard
│   ├── studio/            # Generation studio
│   ├── scenes/            # Scene architect
│   ├── covers/            # Cover lab gallery
│   ├── reader/            # Manuscript reader
│   ├── quality/           # Quality scoring
│   ├── exports/           # Export center
│   ├── analytics/         # Analytics & portfolio
│   └── settings/          # App settings
├── components/
│   ├── layout/            # AppShell, Sidebar
│   └── ui/                # Badge, ProgressBar, ScoreRing
└── lib/
    └── demo-data.ts       # Realistic demo data & utilities
```

## Design

- Dark luxury editorial aesthetic with glass morphism
- Cinematic gradients (violet → indigo → purple)
- Premium typography using Playfair Display + Geist
- Staggered fade-in animations and shimmer effects
- Responsive glass cards with subtle borders
