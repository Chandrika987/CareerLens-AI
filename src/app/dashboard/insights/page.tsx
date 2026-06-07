"use client";

import {
  AlertTriangle,
  Brain,
  MessageSquare,
  Route,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { LoadingState } from "@/components/dashboard/loading-state";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { ScoreCard } from "@/components/dashboard/score-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MissingSkillsChart } from "@/components/charts/missing-skills-chart";
import { useAnalysis } from "@/hooks/use-analysis";

export default function CareerInsightsPage() {
  const { analysis, loading } = useAnalysis();

  if (loading) return <LoadingState message="Generating career insights..." />;

  const insights = analysis?.insights;
  const rejection = analysis?.rejectionAnalysis;
  const recruiter = analysis?.recruiterSimulation;
  const roadmap = analysis?.roadmap;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Career Insights & AI Coach"
        description="AI-powered rejection analysis, recruiter simulation, and personalized career roadmap."
        action={
          <Badge variant="primary" className="normal-case flex items-center gap-1">
            <Brain className="h-3 w-3" />
            AI Career Health: {insights?.careerHealthScore ?? 76}
          </Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ScoreCard
          title="Career Health Score"
          score={insights?.careerHealthScore ?? 76}
          icon={TrendingUp}
          description="Unified career intelligence index"
        />
        <ScoreCard
          title="Market Alignment"
          score={insights?.marketAlignment ?? 68}
          icon={Brain}
          description="Fit with current market demands"
        />
        <ScoreCard
          title="Interview Likelihood"
          score={recruiter?.interviewLikelihood ?? 42}
          icon={MessageSquare}
          description="AI recruiter simulation score"
        />
        <ScoreCard
          title="ATS Filter Risk"
          score={rejection?.atsFilterRisk ?? 72}
          icon={AlertTriangle}
          description="Risk of automated rejection"
        />
      </div>

      <Card className="border-danger/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-danger">
            <AlertTriangle className="h-4 w-4" />
            Why You May Be Rejected
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {rejection?.primaryReasons.map((reason, i) => (
            <div key={i} className="rounded-md border border-border bg-surface/50 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">{reason.reason}</span>
                <Badge
                  variant={reason.severity === "high" ? "danger" : reason.severity === "medium" ? "warning" : "default"}
                  className="normal-case"
                >
                  {reason.severity}
                </Badge>
              </div>
              <p className="text-xs text-muted leading-relaxed">{reason.explanation}</p>
            </div>
          ))}
          <div className="grid gap-3 sm:grid-cols-2 mt-2">
            <div className="text-xs">
              <span className="text-muted-dark">Experience Gap: </span>
              <span className="text-muted">{rejection?.experienceGap}</span>
            </div>
            <div className="text-xs">
              <span className="text-muted-dark">Skill Gap: </span>
              <span className="text-muted">{rejection?.skillGapSummary}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-secondary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-secondary" />
            AI Recruiter Simulation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md bg-surface/50 border border-border p-4">
            <p className="text-xs text-muted-dark mb-1">
              First impression ({recruiter?.timeToScan} scan):
            </p>
            <p className="text-sm text-foreground leading-relaxed italic">
              &quot;{recruiter?.firstImpression}&quot;
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div>
              <p className="data-value text-2xl font-semibold">{recruiter?.interviewLikelihood}%</p>
              <p className="text-xs text-muted">Interview Likelihood</p>
            </div>
            <div className="flex-1">
              <Progress value={recruiter?.interviewLikelihood ?? 0} indicatorClassName="bg-secondary" />
            </div>
          </div>

          <p className="text-sm font-medium text-foreground">
            Verdict: <span className="text-muted font-normal">{recruiter?.verdict}</span>
          </p>

          <div className="grid gap-4 lg:grid-cols-2">
            <InsightPanel
              title="Standout Elements"
              items={(recruiter?.standoutElements ?? []).map((t) => ({ text: t, type: "strength" as const }))}
            />
            <InsightPanel
              title="Red Flags"
              items={(recruiter?.redFlags ?? []).map((t) => ({ text: t, type: "risk" as const }))}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <InsightPanel
          title="Career Strengths"
          items={(insights?.strengths ?? []).map((t) => ({ text: t, type: "strength" as const }))}
        />
        <InsightPanel
          title="Career Weaknesses"
          items={(insights?.weaknesses ?? []).map((t) => ({ text: t, type: "weakness" as const }))}
        />
      </div>

      <MissingSkillsChart
        skills={insights?.topMissingSkills ?? []}
        title="Top Missing Skills Prediction"
      />

      {insights?.competitivePosition && (
        <Card>
          <CardHeader><CardTitle>Competitive Position</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted leading-relaxed">{insights.competitivePosition}</p>
          </CardContent>
        </Card>
      )}

      {/* Personalized Career Roadmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="h-4 w-4 text-primary" />
            Personalized Career Roadmap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="resume">
            <TabsList>
              <TabsTrigger value="resume">Resume</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="interview">Interview</TabsTrigger>
              <TabsTrigger value="actions">Actions</TabsTrigger>
            </TabsList>

            {(["resume", "projects", "skills", "interview"] as const).map((tab) => {
              const plans = {
                resume: roadmap?.resumePlan,
                projects: roadmap?.projectPlan,
                skills: roadmap?.skillRoadmap,
                interview: roadmap?.interviewPlan,
              }[tab];

              return (
                <TabsContent key={tab} value={tab}>
                  <div className="space-y-3">
                    {(plans ?? []).map((phase, i) => (
                      <div key={i} className="rounded-md border border-border bg-surface/50 p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">{phase.phase}</span>
                          <Badge variant="default" className="normal-case">{phase.duration}</Badge>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          <div>
                            <p className="text-[11px] text-muted-dark uppercase mb-1">Goals</p>
                            <ul className="text-xs text-muted space-y-1">
                              {phase.goals.map((g, j) => <li key={j}>• {g}</li>)}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[11px] text-muted-dark uppercase mb-1">Actions</p>
                            <ul className="text-xs text-muted space-y-1">
                              {phase.actions.map((a, j) => <li key={j}>→ {a}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              );
            })}

            <TabsContent value="actions">
              <div className="space-y-2">
                {(roadmap?.actionPlan ?? []).map((action, i) => (
                  <div key={i} className="flex items-center justify-between rounded-md border border-border bg-surface/50 px-4 py-3">
                    <span className="text-xs text-foreground">{action.task}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="normal-case">{action.timeline}</Badge>
                      <Badge
                        variant={action.priority === "critical" ? "danger" : action.priority === "high" ? "warning" : "default"}
                        className="normal-case"
                      >
                        {action.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
