"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Code2, Briefcase, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SAMPLE_RESUME = `Alex Chen — Software Engineer
Skills: TypeScript, React, Node.js, Python, PostgreSQL, Docker, Git
Experience: Backend Developer at TechCorp (2022-Present)
- Built REST APIs serving 500K daily requests
- Improved query performance by 35% using PostgreSQL optimization
- Collaborated on microservices migration initiative
Education: BS Computer Science, State University, 2022`;

const SAMPLE_JD = `Senior Full-Stack Engineer — CloudScale Inc.
Requirements: 5+ years experience, TypeScript, React, Node.js, Kubernetes, Terraform, GraphQL, System Design, AWS, CI/CD, microservices architecture.
Responsibilities: Design scalable backend services, lead technical initiatives, mentor junior engineers, implement observability with Datadog.`;

export function AnalysisWizard() {
  const router = useRouter();
  const [resumeText, setResumeText] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);

  async function runAnalysis() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/analyze/full", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: resumeText || SAMPLE_RESUME,
          githubUrl: githubUrl || "octocat",
          jobDescriptionText: jobText || SAMPLE_JD,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error ?? "Analysis failed");
      router.push("/dashboard/insights");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  function loadSamples() {
    setResumeText(SAMPLE_RESUME);
    setGithubUrl("octocat");
    setJobText(SAMPLE_JD);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            Career Analysis Wizard
          </CardTitle>
          <Badge variant="primary">Step {step}/3</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === 1 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-muted">
              <FileText className="h-3.5 w-3.5" />
              Resume (paste text or upload PDF on Resume page)
            </div>
            <Textarea
              placeholder="Paste your resume text here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={8}
              aria-label="Resume text"
            />
            <Button onClick={() => setStep(2)} disabled={!resumeText && false}>
              Next: GitHub
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Code2 className="h-3.5 w-3.5" />
              GitHub Profile URL or username
            </div>
            <Input
              placeholder="https://github.com/username"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              aria-label="GitHub URL"
            />
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Next: Job Description</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Briefcase className="h-3.5 w-3.5" />
              Target Job Description
            </div>
            <Textarea
              placeholder="Paste the job description you're targeting..."
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              rows={8}
              aria-label="Job description"
            />
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
              <Button variant="outline" onClick={loadSamples}>Load Sample Data</Button>
              <Button onClick={runAnalysis} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Run Full Analysis"
                )}
              </Button>
            </div>
          </div>
        )}

        {error && (
          <p className="text-xs text-danger" role="alert">{error}</p>
        )}
      </CardContent>
    </Card>
  );
}
