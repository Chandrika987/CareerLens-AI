# CareerLens AI

**Transform resumes, GitHub profiles, and job descriptions into actionable career intelligence.**

> *Google Analytics for Your Career* — **AI Meets Data: From Noise to Insight**

## Quick Start

```bash
cd careerlens-ai
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → **Launch Console** → explore demo data instantly.

## Features

| Feature | Description |
|---------|-------------|
| Resume Intelligence | ATS scoring, keyword gaps, weak bullets, formatting issues |
| GitHub Intelligence | Live repo analysis, README quality, portfolio signals |
| Job Match | Skill gap table, match %, learning recommendations |
| AI Career Coach | 4-plan roadmap: resume, projects, skills, interview |
| Career Dashboard | Scores, trends, radar charts, skill heatmaps |
| **Differentiators** | Career Health Score, Recruiter Simulation, Rejection Analysis |

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, TailwindCSS, Shadcn UI
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL (Neon) + Prisma ORM
- **Auth:** Clerk (optional)
- **AI:** Azure OpenAI GPT-4o
- **Charts:** Recharts
- **Deploy:** Vercel

## Project Structure

```
careerlens-ai/
├── docs/           # PRD, Architecture, Demo Script, Deployment
├── prisma/         # Database schema
├── src/
│   ├── app/        # Pages + API routes
│   ├── components/ # UI, charts, forms
│   ├── hooks/      # Client hooks
│   └── lib/        # AI pipeline, parsers, types
└── vercel.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/resume/upload` | Parse & analyze resume |
| POST | `/api/github/analyze` | Analyze GitHub profile |
| POST | `/api/job/parse` | Parse job description |
| POST | `/api/analyze/full` | Full analysis pipeline |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/analysis/:id` | Get analysis by ID |

## Demo Mode

Set `DEMO_MODE=true` in `.env.local` to run without Azure OpenAI, database, or Clerk. Rich demo data powers all dashboard pages.

## Documentation

- [Product Requirements](docs/PRD.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Demo Script](docs/DEMO_SCRIPT.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run test         # Run tests
npm run db:push      # Push Prisma schema to Neon
npm run db:studio    # Open Prisma Studio
```

## License

MIT — Open Source AI Career Intelligence Platform
