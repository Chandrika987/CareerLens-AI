"use client";

import {
  Activity,
  FileText,
  Code2,
  Target,
  UserCheck,
  Heart,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { ScoreCard } from "@/components/dashboard/score-card";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { LoadingState } from "@/components/dashboard/loading-state";
import { AnalysisWizard } from "@/components/forms/analysis-wizard";
import { ScoreTrendChart } from "@/components/charts/score-trend-chart";
import { SkillRadarChart } from "@/components/charts/radar-chart";
import { SkillHeatmap } from "@/components/charts/skill-heatmap";
import { Badge } from "@/components/ui/badge";
import { useAnalysis } from "@/hooks/use-analysis";
import { SCORE_HISTORY } from "@/lib/demo-data";

export default function DashboardPage() {
  const { analysis, loading } = useAnalysis();

  if (loading) return <LoadingState />;

  const scores = analysis?.scores;
  const insights = analysis?.insights;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Career Intelligence Dashboard"
        description="Google Analytics for your career — unified scores, insights, and recommendations."
        action={
          <Badge variant="primary" className="normal-case">
            Career Health: {scores?.careerHealth ?? 76}
          </Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <ScoreCard
          title="Career Health Score"
          score={scores?.careerHealth ?? 76}
          icon={Heart}
          description="Composite AI career health index"
          trend={4}
        />
        <ScoreCard
          title="ATS Score"
          score={scores?.ats ?? 72}
          icon={FileText}
          description="Applicant tracking compatibility"
          trend={2}
        />
        <ScoreCard
          title="GitHub Score"
          score={scores?.github ?? 81}
          icon={Code2}
          description="Technical portfolio strength"
          trend={1}
        />
        <ScoreCard
          title="Job Match"
          score={scores?.jobMatch ?? 68}
          icon={Target}
          description="Alignment with target role"
          trend={2}
        />
        <ScoreCard
          title="Recruiter Readiness"
          score={scores?.recruiterReadiness ?? 74}
          icon={UserCheck}
          description="6-second recruiter scan score"
          trend={2}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ScoreTrendChart data={SCORE_HISTORY} title="ATS Score Trend" />
        <SkillRadarChart
          data={(analysis?.skillDistribution ?? []).map((s) => ({
            skill: s.skill,
            level: s.level,
          }))}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <InsightPanel
          title="Key Strengths"
          items={(insights?.strengths ?? []).map((t) => ({ text: t, type: "strength" as const }))}
        />
        <InsightPanel
          title="Areas to Improve"
          items={(insights?.weaknesses ?? []).map((t) => ({ text: t, type: "weakness" as const }))}
        />
        <InsightPanel
          title="Priority Actions"
          items={(analysis?.roadmap.actionPlan ?? []).slice(0, 5).map((a) => ({
            text: `${a.task} (${a.timeline})`,
            type: "action" as const,
          }))}
        />
      </div>

      <SkillHeatmap data={analysis?.skillDistribution ?? []} />

      <div className="grid gap-4 lg:grid-cols-2">
        <AnalysisWizard />
        <div className="rounded-lg border border-border bg-card p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-medium">Platform Differentiators</h3>
          </div>
          <ul className="space-y-2 text-xs text-muted">
            <li className="flex items-start gap-2">
              <span className="text-primary">→</span>
              AI Career Health Score — composite index across all signals
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">→</span>
              AI Recruiter Simulation — 6-second scan verdict
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">→</span>
              &quot;Why You May Be Rejected&quot; — ranked rejection analysis
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">→</span>
              Top Missing Skills Prediction — ML-ranked skill gaps
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">→</span>
              Personalized Career Roadmap — 4-plan improvement system
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
