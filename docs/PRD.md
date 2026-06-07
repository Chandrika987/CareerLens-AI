# CareerLens AI — Product Requirements Document

## Executive Summary

**Product:** CareerLens AI  
**Tagline:** Transform resumes, GitHub profiles, and job descriptions into actionable career intelligence.  
**Theme:** AI Meets Data — From Noise to Insight  
**Target:** Microsoft Build AI Hackathon 2026

## Problem Statement

Students and job seekers apply to hundreds of roles without understanding:
- Why they are getting rejected
- Which skills they are missing
- Whether their projects are competitive
- How recruiters view their profile
- How closely they match a specific role

Current solutions (resume checkers, GitHub stats, job boards) provide **fragmented** information. Users need a **unified intelligence platform**.

## Solution

An AI-powered Career Intelligence Platform that ingests three data sources and produces unified, actionable insights.

### Input Sources
1. Resume (PDF or text)
2. GitHub Profile URL
3. Job Description (text)

### Output Intelligence
- Multi-dimensional scores (ATS, GitHub, Job Match, Recruiter Readiness, Career Health)
- Gap analysis with learning recommendations
- Rejection risk analysis
- AI recruiter simulation
- Personalized career roadmap

## User Personas

| Persona | Need | Success Metric |
|---------|------|----------------|
| CS Student | Understand why applications fail | Actionable skill gap list |
| Career Switcher | Map transferable skills to target role | Job match percentage |
| New Grad | Make GitHub portfolio recruiter-ready | GitHub appeal score |

## Core User Flow

```
Upload Resume → Provide GitHub URL → Paste Job Description
    → AI Extraction → AI Analysis → Gap Comparison
    → Insight Generation → Personalized Roadmap
```

## Feature Requirements

### F1: Resume Intelligence Engine
- ATS compatibility scoring
- Structure and formatting analysis
- Missing keyword detection
- Weak bullet identification
- Metric/achievement gap detection
- **Outputs:** ATS Score, Strength Score, Recruiter Readiness Score

### F2: GitHub Intelligence Engine
- Repository quality assessment
- README quality scoring
- Contribution activity analysis
- Technology stack diversity
- **Outputs:** GitHub Strength, Technical Credibility, Recruiter Appeal

### F3: Job Match Intelligence
- Resume vs JD comparison
- Missing skills/keywords/technologies
- Learning recommendations
- **Output:** Match percentage with detailed gap table

### F4: AI Career Coach
- Resume improvement plan
- Project improvement plan
- Skill development roadmap
- Interview preparation roadmap
- Prioritized action plan

### F5: Career Insights Dashboard
- All scores in unified view
- Skill distribution visualizations
- Trend tracking
- Recommendation widgets

## Hackathon Differentiators

| Feature | Description | Demo Visibility |
|---------|-------------|-----------------|
| AI Career Health Score | Composite index across all signals | Dashboard hero metric |
| AI Recruiter Simulation | 6-second scan simulation | Insights page |
| Why You May Be Rejected | Ranked rejection analysis | Insights page (highlighted) |
| Top Missing Skills Prediction | AI-ranked skill gaps | Charts + Job Match |
| Personalized Career Roadmap | 4-plan improvement system | Insights tabs |

## Non-Functional Requirements

- Mobile responsive design
- Sub-30s analysis pipeline (with streaming UX for longer runs)
- Demo mode for offline/judge presentations
- Type-safe API contracts (Zod validation)
- Accessible UI (focus rings, ARIA labels, semantic HTML)
- Error, loading, and empty states on all pages

## Success Criteria

1. Judge can run demo in < 3 minutes without API keys (demo mode)
2. Live demo shows real GitHub data extraction
3. Azure OpenAI reasoning visible in analysis quality
4. All 5 features accessible from dashboard navigation
5. Theme "noise → insight" demonstrated in pipeline section

## Out of Scope (Hackathon)

- Payment/billing
- Multi-job comparison
- LinkedIn integration
- Real-time collaboration
- Email notifications

## Implementation Checklist

- [x] Landing page with hero, features, pipeline, CTA
- [x] Dashboard with score cards and charts
- [x] Resume analysis page with ATS scoring
- [x] GitHub analysis with live API fetch
- [x] Job match with gap analysis table
- [x] Career insights with differentiators
- [x] Settings with integration status
- [x] Full analysis API pipeline
- [x] Demo data fallback mode
- [x] Prisma schema for persistence
- [x] Azure OpenAI integration
