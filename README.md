# Hermes Monitor

A beautiful, dark-themed web dashboard for monitoring [Hermes Agent](https://github.com/bjesuiter/opencode-acp-skill) and the agentic-stack brain state.

Built with **Next.js 16**, **Tailwind CSS 4**, and **Recharts**.

## Features

- **Overview** — KPI cards (episodes, lessons, failures, skills), 14-day activity sparkline, harness distribution
- **Activity** — Detailed event timeline with success rate tracking
- **Harnesses** — Agent distribution pie chart (Hermes, OpenCode, Claude Code, etc.)
- **Lessons** — Accepted lessons feed with candidate review queue status
- **Skills** — All loaded skills with failure indicators

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3 (for local `.agent/` data access)
- An agentic-stack project with `.agent/` directory

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (reads .agent/ live via API)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The API at `/api/brain` calls `show.py --json` from your `.agent/` directory.

### Deploy to Vercel

```bash
# Export brain data to public/data/
npm run export-data

# Build for production
npm run build

# Or deploy directly
npx vercel --prod
```

For Vercel, data is served from `public/data/brain.json` (static export).

## Project Structure

```
hermes-monitor/
├── src/
│   ├── app/
│   │   ├── api/brain/route.ts    # API proxy to .agent/
│   │   ├── page.tsx              # Overview dashboard
│   │   ├── activity/page.tsx     # Activity timeline
│   │   ├── harnesses/page.tsx    # Harness distribution
│   │   ├── lessons/page.tsx      # Lessons & candidates
│   │   └── skills/page.tsx       # Skills & failures
│   ├── components/
│   │   ├── nav.tsx               # Sidebar navigation
│   │   ├── kpi-card.tsx          # Metric card component
│   │   ├── sparkline.tsx         # Activity bar chart
│   │   └── harness-pie.tsx       # Harness pie chart
│   └── lib/
│       ├── types.ts              # TypeScript types
│       └── brain.ts              # Data fetching helpers
├── scripts/
│   └── export-data.mjs           # Data export for Vercel
├── public/data/                  # Static data exports
├── vercel.json
└── next.config.ts
```

## Color Palette

| Token | Color |
|-------|-------|
| Accent (purple) | `#BF5AF2` |
| Blue | `#0A84FF` |
| Green | `#30D158` |
| Orange | `#FF9F0A` |
| Red | `#FF453A` |
| Background | `#0F172A` |
| Card | `#1E293B` |

## License

MIT