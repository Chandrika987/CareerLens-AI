# CareerLens AI — Deployment Guide

## Vercel Deployment

### 1. Prerequisites
- GitHub repository with CareerLens AI code
- Vercel account
- Neon PostgreSQL database (optional for demo)
- Azure OpenAI resource with GPT-4o deployment
- Clerk application (optional)

### 2. Environment Variables

Set in Vercel Project Settings → Environment Variables:

```env
DATABASE_URL=postgresql://...@...neon.tech/careerlens?sslmode=require
AZURE_OPENAI_API_KEY=...
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_DEPLOYMENT=gpt-4o
AZURE_OPENAI_API_VERSION=2024-08-01-preview
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...
GITHUB_TOKEN=ghp_...
DEMO_MODE=false
```

For hackathon demo without external services:
```env
DEMO_MODE=true
```

### 3. Deploy Steps

```bash
# Install Vercel CLI
npm i -g vercel

# From project root
cd careerlens-ai
vercel

# Production deploy
vercel --prod
```

Or connect GitHub repo in Vercel dashboard for automatic deploys.

### 4. Database Setup (Production)

```bash
# Push schema to Neon
npx prisma db push

# Verify
npx prisma studio
```

### 5. Build Configuration

- **Framework Preset:** Next.js
- **Build Command:** `prisma generate && next build`
- **Output Directory:** `.next` (default)
- **Node.js Version:** 20.x

### 6. Post-Deploy Verification

| Check | URL |
|-------|-----|
| Landing page | `/` |
| Dashboard | `/dashboard` |
| API health | `/api/dashboard` |
| Full analysis | POST `/api/analyze/full` |

### 7. Implementation Checklist

- [ ] Set all environment variables in Vercel
- [ ] Run `prisma db push` against Neon
- [ ] Verify Azure OpenAI endpoint and deployment name
- [ ] Test demo mode fallback
- [ ] Test live GitHub analysis
- [ ] Confirm mobile responsive layout
- [ ] Run `npm run build` locally before deploy

### 8. Best Practices

- Use Vercel preview deployments for PR review
- Keep `DEMO_MODE=true` on preview; `false` on production
- Rotate API keys after hackathon if exposed
- Monitor Azure OpenAI usage and set spending limits
- Add `GITHUB_TOKEN` to avoid rate limits during demos
