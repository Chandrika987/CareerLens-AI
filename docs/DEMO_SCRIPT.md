# CareerLens AI — Hackathon Demo Script (3 minutes)

## Pre-Demo Setup (30 seconds)

1. Open `http://localhost:3000` (or Vercel deployment URL)
2. Confirm demo mode is active (Settings page shows "Demo Mode: Connected")
3. Have sample data ready — or use "Load Sample Data" in wizard

## Demo Flow

### Act 1: The Problem (30 seconds)

**Say:** "Students apply to hundreds of jobs without understanding why they're rejected. CareerLens AI is Google Analytics for your career — it transforms noisy, unstructured career data into actionable intelligence."

**Show:** Landing page hero → scroll to Intelligence Pipeline (4 stages: Ingest → Extract → Analyze → Deliver)

**Highlight:** Theme badge — "AI Meets Data — From Noise to Insight"

---

### Act 2: Data Extraction (45 seconds)

**Navigate:** Dashboard → Analysis Wizard

**Say:** "Users provide three inputs: resume, GitHub profile, and job description."

**Action:** Click "Load Sample Data" → "Run Full Analysis"

**While loading, say:** "Our pipeline extracts structured data — skills, experience, repositories, and job requirements — using Azure OpenAI GPT-4o."

**Show:** Brief loading state, then redirect to Career Insights

---

### Act 3: AI Reasoning & Analytics (60 seconds)

**Navigate:** Dashboard (main)

**Show:**
- 5 score cards: Career Health (76), ATS (72), GitHub (81), Job Match (68), Recruiter Readiness (74)
- Score trend chart — improvement over 6 months
- Skill radar chart — visual skill profile
- Skill heatmap — categorized proficiency levels

**Say:** "Every score is computed from real data extraction and AI reasoning — not static templates."

---

### Act 4: Hackathon Differentiators (60 seconds)

**Navigate:** Career Insights page

**Show in order:**

1. **"Why You May Be Rejected"** (red-highlighted card)
   - "ATS keyword mismatch — 5 critical skills missing"
   - "Insufficient cloud-native experience"
   - Point out severity badges

2. **AI Recruiter Simulation**
   - "6.2 second scan" first impression quote
   - Interview likelihood: 42%
   - Verdict: "Maybe pile"

3. **Top Missing Skills Prediction** (bar chart)
   - Kubernetes, System Design, Terraform

4. **Personalized Career Roadmap** (tabs)
   - Resume plan → Project plan → Skill roadmap → Interview prep → Action items

**Say:** "These aren't generic tips — they're generated from comparing YOUR profile against THIS specific job."

---

### Act 5: Live GitHub Extraction (15 seconds)

**Navigate:** GitHub Analysis

**Action:** Enter `octocat` → Analyze

**Say:** "This fetches live data from the GitHub API and runs AI analysis on repository quality."

---

### Closing (10 seconds)

**Say:** "CareerLens AI — from noise to insight. Data extraction, AI reasoning, analytics, and actionable roadmaps in one platform. Built with Azure OpenAI, Next.js, and Prisma on Neon."

**Show:** Landing page CTA or Settings integration status

---

## Judge Q&A Prep

| Question | Answer |
|----------|--------|
| What AI model? | Azure OpenAI GPT-4o with structured JSON output |
| How does ATS scoring work? | Keyword matching against JD + structure analysis via GPT-4o |
| Can it work offline? | Yes — demo mode with rich mock data, no API keys needed |
| Database? | Prisma schema on Neon PostgreSQL; in-memory for demo |
| What makes it different? | Unified 3-source analysis + recruiter simulation + rejection analysis |
| How do you handle PDFs? | pdf-parse extraction → GPT-4o structured parsing |
| Scalability? | Serverless API routes → background jobs → Prisma persistence |

## Backup Plan

If live analysis fails:
1. Dashboard already loads demo data by default
2. Say: "Let me show our pre-computed analysis pipeline output"
3. All charts and insights pages work with demo data
