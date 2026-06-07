# CareerLens AI — System Architecture

## Design Decisions

### 1. Next.js App Router (Full-Stack Monolith)
**Decision:** Single Next.js 15 application for frontend + API routes.  
**Rationale:** Hackathon velocity — one deploy, shared types, no CORS complexity. Scales to Vercel serverless.

### 2. Azure OpenAI with Heuristic Fallback
**Decision:** GPT-4o via Azure OpenAI for all reasoning; heuristic + demo data when unavailable.  
**Rationale:** Judges can demo without API keys; production uses enterprise-grade Azure AI.

### 3. In-Memory Analysis Store + Prisma
**Decision:** Hot path uses in-memory store; Prisma schema ready for Neon PostgreSQL persistence.  
**Rationale:** Demo works without database provisioning; schema supports production scale.

### 4. Optional Clerk Auth
**Decision:** Clerk middleware only activates when keys are present.  
**Rationale:** Zero-friction demo access; production-ready auth when configured.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (React 19)                        │
│  Landing │ Dashboard │ Resume │ GitHub │ Job Match │ Insights│
└──────────────────────────┬──────────────────────────────────┘
                           │ fetch()
┌──────────────────────────▼──────────────────────────────────┐
│                   Next.js API Routes                         │
│  /api/resume/upload  /api/github/analyze  /api/job/parse    │
│  /api/analyze/full   /api/dashboard       /api/analysis/:id │
└──────┬──────────────┬──────────────┬────────────────────────┘
       │              │              │
┌──────▼──────┐ ┌─────▼─────┐ ┌─────▼──────────────────────┐
│ pdf-parse   │ │ GitHub API │ │ Azure OpenAI (GPT-4o)      │
│ Resume Text │ │ Public API │ │ Structured JSON extraction │
└─────────────┘ └───────────┘ └────────────────────────────┘
       │              │              │
┌──────▼──────────────▼──────────────▼────────────────────────┐
│                    AI Pipeline (pipeline.ts)                   │
│  Parse → Analyze → Compare → Insight → Roadmap              │
└──────────────────────────┬──────────────────────────────────┘
                           │
              ┌────────────▼────────────┐
              │  Analysis Store (memory) │
              │  Prisma → Neon (prod)    │
              └─────────────────────────┘
```

## AI Pipeline Stages

| Stage | Input | Processing | Output |
|-------|-------|------------|--------|
| 1. Resume Parse | Raw text/PDF | GPT-4o extraction | Structured resume JSON |
| 2. Resume Analyze | Parsed + JD keywords | GPT-4o ATS analysis | ATS/strength scores |
| 3. GitHub Fetch | Profile URL | GitHub REST API | Repos, languages, stats |
| 4. GitHub Analyze | Profile data | GPT-4o + heuristics | Portfolio scores |
| 5. Job Parse | JD text | GPT-4o extraction | Requirements JSON |
| 6. Full Analysis | All structured data | GPT-4o reasoning | Match, gaps, roadmap |
| 7. Fallback | Any failure | Heuristics + demo data | Complete analysis object |

## Folder Structure

```
src/
├── app/
│   ├── api/           # REST API endpoints
│   ├── dashboard/     # Protected app pages
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Landing page
├── components/
│   ├── charts/        # Recharts visualizations
│   ├── dashboard/     # Dashboard-specific UI
│   ├── forms/         # Analysis wizard
│   ├── landing/       # Marketing components
│   └── ui/            # Shadcn-style primitives
├── hooks/             # Client data hooks
└── lib/
    ├── ai/            # Azure OpenAI + pipeline
    ├── github/        # GitHub API client
    ├── parsers/       # PDF/text parsers
    ├── types.ts       # Shared TypeScript types
    └── demo-data.ts   # Rich demo dataset
```

## API Design

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/resume/upload` | Parse + analyze resume |
| POST | `/api/github/analyze` | Fetch + analyze GitHub |
| POST | `/api/job/parse` | Parse job description |
| POST | `/api/analyze/full` | Run complete pipeline |
| GET | `/api/dashboard` | Dashboard aggregate data |
| GET | `/api/analysis/:id` | Single analysis result |

All responses: `{ success: boolean, data?: T, error?: string }`

## Security Considerations

- Zod validation on all API inputs
- PDF size limits via parser validation
- GitHub token optional (rate limit awareness)
- Clerk auth on dashboard when configured
- No secrets in client bundle (server-only env vars)

## Scalability Path

1. **Hackathon:** In-memory store, demo mode, serverless APIs
2. **MVP:** Neon PostgreSQL via Prisma, Clerk auth, Azure OpenAI
3. **Scale:** Background job queue for analysis, Redis cache, CDN for assets

## Best Practices Applied

- Strict TypeScript throughout
- Shared types between API and UI
- Component composition over inheritance
- Server components where possible; client only for interactivity
- Progressive enhancement (demo works without any external service)
