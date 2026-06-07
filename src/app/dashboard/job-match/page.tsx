"use client";

import { useState } from "react";
import { Target, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { LoadingState } from "@/components/dashboard/loading-state";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { JobMatchChart } from "@/components/charts/job-match-chart";
import { MissingSkillsChart } from "@/components/charts/missing-skills-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAnalysis } from "@/hooks/use-analysis";

export default function JobMatchPage() {
  const { analysis, loading } = useAnalysis();
  const [jobText, setJobText] = useState("");
  const [parsing, setParsing] = useState(false);

  const jobMatch = analysis?.jobMatch;

  async function parseJob() {
    setParsing(true);
    try {
      await fetch("/api/job/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: jobText }),
      });
    } finally {
      setParsing(false);
    }
  }

  if (loading) return <LoadingState message="Loading job match analysis..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job Match Intelligence"
        description="Compare your profile against job requirements with detailed gap analysis."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            Parse Job Description
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder="Paste target job description..."
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            rows={6}
            aria-label="Job description"
          />
          <Button onClick={parseJob} disabled={parsing || !jobText}>
            {parsing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Extract Requirements
          </Button>
          <p className="text-xs text-muted">
            For full match analysis, use the Analysis Wizard on the Dashboard.
          </p>
        </CardContent>
      </Card>

      {jobMatch && (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <JobMatchChart
              matchPercentage={jobMatch.matchPercentage}
              matchedSkills={jobMatch.matchedSkills}
              missingSkills={jobMatch.missingSkills}
            />
            <MissingSkillsChart skills={jobMatch.missingSkills} />
          </div>

          <Card>
            <CardHeader><CardTitle>Skill Gap Analysis</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted text-left">
                      <th className="pb-2 pr-4 font-medium">Skill</th>
                      <th className="pb-2 pr-4 font-medium">Category</th>
                      <th className="pb-2 pr-4 font-medium">Importance</th>
                      <th className="pb-2 pr-4 font-medium">Status</th>
                      <th className="pb-2 font-medium">Recommendation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobMatch.gapAnalysis.map((gap) => (
                      <tr key={gap.skill} className="border-b border-border/50">
                        <td className="py-2 pr-4 text-foreground">{gap.skill}</td>
                        <td className="py-2 pr-4 text-muted">{gap.category}</td>
                        <td className="py-2 pr-4">
                          <Badge
                            variant={
                              gap.importance === "critical" ? "danger" :
                              gap.importance === "high" ? "warning" : "default"
                            }
                            className="normal-case"
                          >
                            {gap.importance}
                          </Badge>
                        </td>
                        <td className="py-2 pr-4">
                          <Badge variant={gap.hasSkill ? "success" : "danger"} className="normal-case">
                            {gap.hasSkill ? "Have" : "Missing"}
                          </Badge>
                        </td>
                        <td className="py-2 text-muted">{gap.learningRecommendation ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <InsightPanel
              title="Missing Keywords"
              items={jobMatch.missingKeywords.map((t) => ({ text: t, type: "risk" as const }))}
            />
            <InsightPanel
              title="Missing Technologies"
              items={jobMatch.missingTechnologies.map((t) => ({ text: t, type: "risk" as const }))}
            />
            <InsightPanel
              title="Learning Recommendations"
              items={jobMatch.learningRecommendations.map((t) => ({ text: t, type: "action" as const }))}
            />
          </div>
        </>
      )}
    </div>
  );
}
