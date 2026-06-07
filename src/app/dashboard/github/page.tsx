"use client";

import { useState } from "react";
import { Code2, Loader2, Star, GitFork } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { LoadingState } from "@/components/dashboard/loading-state";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { ScoreCard } from "@/components/dashboard/score-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAnalysis } from "@/hooks/use-analysis";
import type { GitHubAnalysis } from "@/lib/types";

export default function GitHubAnalysisPage() {
  const { analysis, loading } = useAnalysis();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<GitHubAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const github = result ?? analysis?.github;

  async function analyzeGitHub() {
    setAnalyzing(true);
    setError("");
    try {
      const res = await fetch("/api/github/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setResult(json.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  }

  if (loading && !github) return <LoadingState message="Loading GitHub analysis..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="GitHub Intelligence Engine"
        description="Repository quality, contribution activity, and technical credibility analysis."
      />

      <Card>
        <CardContent className="pt-5">
          <div className="flex gap-2">
            <Input
              placeholder="GitHub URL or username (e.g. octocat)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              aria-label="GitHub profile URL"
            />
            <Button onClick={analyzeGitHub} disabled={analyzing || !url}>
              {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Code2 className="h-4 w-4" />}
              Analyze
            </Button>
          </div>
          {error && <p className="text-xs text-danger mt-2" role="alert">{error}</p>}
        </CardContent>
      </Card>

      {github && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <ScoreCard title="GitHub Strength" score={github.strengthScore} icon={Code2} />
            <ScoreCard title="Technical Credibility" score={github.technicalCredibilityScore} icon={Star} />
            <ScoreCard title="Recruiter Appeal" score={github.recruiterAppealScore} icon={GitFork} />
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <Card>
              <CardContent className="pt-5 text-center">
                <p className="data-value text-2xl font-semibold">{github.totalRepos}</p>
                <p className="text-xs text-muted">Repositories</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5 text-center">
                <p className="data-value text-2xl font-semibold">{github.totalStars}</p>
                <p className="text-xs text-muted">Total Stars</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5 text-center">
                <Badge variant="secondary" className="normal-case text-sm">
                  {github.contributionActivity}
                </Badge>
                <p className="text-xs text-muted mt-2">Activity Level</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-5 text-center">
                <p className="text-sm font-medium text-foreground">@{github.username}</p>
                <p className="text-xs text-muted mt-1">Profile</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle>Language Distribution</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {github.languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-3">
                    <span className="text-xs text-muted w-24">{lang.name}</span>
                    <div className="flex-1 h-2 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full bg-secondary rounded-full"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                    <span className="data-value text-xs text-muted-dark w-8">{lang.percentage}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Repository Insights</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {github.repoInsights.map((repo) => (
                  <div key={repo.name} className="rounded-md border border-border bg-surface/50 p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">{repo.name}</span>
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span className="flex items-center gap-1"><Star className="h-3 w-3" />{repo.stars}</span>
                        <Badge variant="default" className="normal-case">{repo.language}</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-muted mb-2">{repo.description}</p>
                    <div className="flex gap-2">
                      <Badge variant={repo.readmeQuality === "excellent" || repo.readmeQuality === "good" ? "success" : "warning"} className="normal-case">
                        README: {repo.readmeQuality}
                      </Badge>
                      {repo.hasTests && <Badge variant="secondary" className="normal-case">Tests</Badge>}
                      {repo.hasCI && <Badge variant="secondary" className="normal-case">CI/CD</Badge>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <InsightPanel
              title="Missing Portfolio Signals"
              items={github.missingSignals.map((t) => ({ text: t, type: "risk" as const }))}
            />
            <InsightPanel
              title="Improvement Suggestions"
              items={github.suggestions.map((t) => ({ text: t, type: "action" as const }))}
            />
          </div>
        </>
      )}
    </div>
  );
}
