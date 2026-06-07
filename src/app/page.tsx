import Link from "next/link";
import { ArrowRight, Database, Brain, BarChart3, Zap } from "lucide-react";
import { LandingNav } from "@/components/landing/landing-nav";
import { CommandCenterPreview } from "@/components/landing/command-center-preview";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const capabilities = [
  {
    icon: Database,
    title: "Data Extraction",
    description:
      "Parse resumes, GitHub repos, and job descriptions into structured career signals.",
  },
  {
    icon: Brain,
    title: "AI Reasoning",
    description:
      "Azure OpenAI analyzes gaps, rejection risks, and recruiter perception patterns.",
  },
  {
    icon: BarChart3,
    title: "Career Analytics",
    description:
      "ATS scores, skill heatmaps, and match percentages — quantified and trackable.",
  },
  {
    icon: Zap,
    title: "Actionable Roadmaps",
    description:
      "Personalized improvement plans across resume, projects, and skill development.",
  },
];

const pipeline = [
  { step: "01", label: "Ingest", detail: "Resume PDF · GitHub URL · Job Description" },
  { step: "02", label: "Extract", detail: "Skills · Experience · Tech Stack · Requirements" },
  { step: "03", label: "Analyze", detail: "Strengths · Weaknesses · Gap Detection" },
  { step: "04", label: "Deliver", detail: "Scores · Insights · Roadmap · Simulation" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />

      {/* Hero — Command Center, not marketing fluff */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
            <div className="space-y-6 lg:pt-4">
              <Badge variant="primary" className="normal-case tracking-normal">
                AI Meets Data — From Noise to Insight
              </Badge>

              <div className="space-y-3">
                <h1 className="text-2xl lg:text-[28px] font-semibold text-foreground tracking-tight leading-tight">
                  Career intelligence,
                  <br />
                  not career guesswork.
                </h1>
                <p className="text-sm text-muted leading-relaxed max-w-md">
                  CareerLens transforms raw career data into structured intelligence.
                  Understand why you&apos;re getting rejected, what skills you&apos;re
                  missing, and how recruiters actually see your profile.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Link href="/dashboard">
                  <Button>
                    Launch Console
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="secondary">View Demo Data</Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-2 text-xs text-muted-dark">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  Azure OpenAI
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Real-time Analysis
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-dark" />
                  ATS + GitHub + JD
                </span>
              </div>
            </div>

            <CommandCenterPreview />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
          <div className="mb-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted mb-2">
              Platform Capabilities
            </p>
            <h2 className="text-lg font-medium text-foreground tracking-tight">
              From unstructured data to career decisions
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-surface border border-border mb-3">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="text-sm font-medium text-foreground mb-1">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section id="pipeline" className="border-b border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
          <div className="mb-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted mb-2">
              Intelligence Pipeline
            </p>
            <h2 className="text-lg font-medium text-foreground tracking-tight">
              Four stages. One unified output.
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((item, i) => (
              <div
                key={item.step}
                className="relative rounded-lg border border-border bg-card p-4"
              >
                {i < pipeline.length - 1 && (
                  <span className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 text-muted-dark text-xs z-10">
                    →
                  </span>
                )}
                <span className="data-value text-[11px] text-primary font-medium">
                  {item.step}
                </span>
                <h3 className="text-sm font-medium text-foreground mt-1">
                  {item.label}
                </h3>
                <p className="text-xs text-muted mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="intelligence" className="py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-lg border border-border bg-card p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-lg font-medium text-foreground tracking-tight">
                Ready to see your career data clearly?
              </h2>
              <p className="text-sm text-muted mt-2 max-w-lg leading-relaxed">
                Upload your resume, connect GitHub, paste a job description.
                Get scores, gap analysis, and a personalized roadmap in minutes.
              </p>
            </div>
            <Link href="/dashboard" className="shrink-0">
              <Button size="lg">
                Start Analysis
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between text-xs text-muted-dark">
          <span>CareerLens AI</span>
          <span className="data-value">v0.1.0</span>
        </div>
      </footer>
    </div>
  );
}
