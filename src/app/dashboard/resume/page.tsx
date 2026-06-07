"use client";

import { useState } from "react";
import { FileText, Upload, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { LoadingState } from "@/components/dashboard/loading-state";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { GaugeChart } from "@/components/charts/gauge-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAnalysis } from "@/hooks/use-analysis";
import type { ResumeAnalysis } from "@/lib/types";

export default function ResumeAnalysisPage() {
  const { analysis, loading } = useAnalysis();
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState<ResumeAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const resume = result ?? analysis?.resume;

  async function analyzeResume() {
    setAnalyzing(true);
    setError("");
    try {
      const res = await fetch("/api/resume/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: resumeText }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setResult(json.data.analysis);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  }

  if (loading && !resume) return <LoadingState message="Loading resume analysis..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume Intelligence Engine"
        description="ATS compatibility, structure analysis, and recruiter readiness scoring."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Analyze Resume
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              placeholder="Paste resume text to analyze..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={10}
              aria-label="Resume text input"
            />
            <Button onClick={analyzeResume} disabled={analyzing || !resumeText} className="w-full">
              {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              {analyzing ? "Analyzing..." : "Run ATS Analysis"}
            </Button>
            {error && <p className="text-xs text-danger" role="alert">{error}</p>}
          </CardContent>
        </Card>

        <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
          <GaugeChart value={resume?.atsScore ?? 0} title="ATS Score" subtitle="Keyword & format compatibility" />
          <GaugeChart value={resume?.strengthScore ?? 0} title="Strength Score" subtitle="Overall resume quality" />
          <GaugeChart value={resume?.recruiterReadinessScore ?? 0} title="Recruiter Readiness" subtitle="6-second scan appeal" />
        </div>
      </div>

      {resume && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Score Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "ATS Compatibility", value: resume.atsScore },
                { label: "Structure Quality", value: resume.structureScore },
                { label: "Content Strength", value: resume.strengthScore },
                { label: "Recruiter Appeal", value: resume.recruiterReadinessScore },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted">{item.label}</span>
                    <span className="data-value text-foreground">{item.value}</span>
                  </div>
                  <Progress value={item.value} />
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <InsightPanel
              title="Missing Keywords"
              items={resume.missingKeywords.map((t) => ({ text: t, type: "risk" as const }))}
            />
            <InsightPanel
              title="Weak Bullet Points"
              items={resume.weakBullets.map((t) => ({ text: t, type: "weakness" as const }))}
            />
            <InsightPanel
              title="Missing Metrics"
              items={resume.missingMetrics.map((t) => ({ text: t, type: "weakness" as const }))}
            />
            <InsightPanel
              title="Improvement Suggestions"
              items={resume.suggestions.map((t) => ({ text: t, type: "action" as const }))}
            />
          </div>

          {resume.formattingIssues.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Formatting Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {resume.formattingIssues.map((issue) => (
                    <Badge key={issue} variant="warning" className="normal-case">{issue}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
