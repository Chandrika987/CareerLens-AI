import { chatCompletionJSON } from "./azure-openai";
import {
  RESUME_PARSE_SYSTEM,
  RESUME_ANALYSIS_SYSTEM,
  GITHUB_ANALYSIS_SYSTEM,
  JOB_PARSE_SYSTEM,
  FULL_ANALYSIS_SYSTEM,
} from "./prompts";
import { fetchGitHubProfile } from "../github/fetch-profile";
import { DEMO_ANALYSIS } from "../demo-data";
import type {
  ParsedResume,
  ResumeAnalysis,
  GitHubAnalysis,
  ParsedJobDescription,
  FullAnalysisResult,
} from "../types";

function isDemoMode(): boolean {
  return process.env.DEMO_MODE === "true";
}

export async function parseResume(text: string): Promise<ParsedResume> {
  const result = await chatCompletionJSON<ParsedResume>(
    RESUME_PARSE_SYSTEM,
    `Parse this resume:\n\n${text.slice(0, 12000)}`
  );
  if (result) return result;

  return {
    skills: extractSkillsFromText(text),
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    summary: text.slice(0, 200),
  };
}

export async function analyzeResume(
  text: string,
  parsed: ParsedResume,
  jobKeywords?: string[]
): Promise<ResumeAnalysis> {
  const keywordHint = jobKeywords?.length
    ? `\nTarget job keywords to check: ${jobKeywords.join(", ")}`
    : "";

  const result = await chatCompletionJSON<ResumeAnalysis>(
    RESUME_ANALYSIS_SYSTEM,
    `Analyze this resume:${keywordHint}\n\n${text.slice(0, 10000)}\n\nParsed skills: ${parsed.skills.join(", ")}`
  );

  if (result) return result;

  return heuristicResumeAnalysis(text, parsed);
}

export async function analyzeGitHub(
  profileUrl: string
): Promise<GitHubAnalysis> {
  const profile = await fetchGitHubProfile(profileUrl);

  const totalStars = profile.repos.reduce((s, r) => s + r.stargazersCount, 0);
  const langTotal = Object.values(profile.languages).reduce((a, b) => a + b, 0);
  const languages = Object.entries(profile.languages)
    .map(([name, bytes]) => ({
      name,
      percentage: langTotal > 0 ? Math.round((bytes / langTotal) * 100) : 0,
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 6);

  const repoSummary = profile.repos
    .slice(0, 10)
    .map(
      (r) =>
        `${r.name}: ${r.description ?? "no desc"}, ${r.language ?? "unknown"}, ${r.stargazersCount} stars, updated ${r.updatedAt}`
    )
    .join("\n");

  const result = await chatCompletionJSON<Omit<GitHubAnalysis, "username" | "totalStars" | "totalRepos" | "languages">>(
    GITHUB_ANALYSIS_SYSTEM,
    `Analyze GitHub profile for ${profile.user.username}:\nBio: ${profile.user.bio}\nRepos: ${profile.user.publicRepos}\nFollowers: ${profile.user.followers}\n\nRepositories:\n${repoSummary}`
  );

  if (result) {
    return {
      username: profile.user.username,
      totalStars,
      totalRepos: profile.user.publicRepos,
      languages: languages.length ? languages : [{ name: "Unknown", percentage: 100 }],
      ...result,
    };
  }

  return heuristicGitHubAnalysis(profile.user.username, profile, totalStars, languages);
}

export async function parseJobDescription(text: string): Promise<ParsedJobDescription> {
  const result = await chatCompletionJSON<ParsedJobDescription>(
    JOB_PARSE_SYSTEM,
    `Parse this job description:\n\n${text.slice(0, 10000)}`
  );

  if (result) return result;

  return {
    title: "Software Engineer",
    requiredSkills: extractSkillsFromText(text),
    preferredSkills: [],
    technologies: [],
    responsibilities: [],
    requirements: [],
  };
}

export async function runFullAnalysis(params: {
  resumeText: string;
  githubUrl: string;
  jobDescriptionText: string;
}): Promise<FullAnalysisResult> {
  if (isDemoMode() && !process.env.AZURE_OPENAI_API_KEY) {
    return { ...DEMO_ANALYSIS, id: `demo-${Date.now()}`, createdAt: new Date().toISOString() };
  }

  const [parsedResume, parsedJob, githubData] = await Promise.all([
    parseResume(params.resumeText),
    parseJobDescription(params.jobDescriptionText),
    analyzeGitHub(params.githubUrl).catch(() => null),
  ]);

  const resumeAnalysis = await analyzeResume(
    params.resumeText,
    parsedResume,
    [...parsedJob.requiredSkills, ...parsedJob.technologies]
  );

  const githubAnalysis =
    githubData ??
    (await analyzeGitHub(params.githubUrl).catch(() => heuristicGitHubAnalysis("unknown", null, 0, [])));

  const fullResult = await chatCompletionJSON<{
    matchPercentage: number;
    missingSkills: string[];
    missingKeywords: string[];
    missingTechnologies: string[];
    matchedSkills: string[];
    learningRecommendations: string[];
    gapAnalysis: FullAnalysisResult["jobMatch"]["gapAnalysis"];
    careerHealthScore: number;
    strengths: string[];
    weaknesses: string[];
    topMissingSkills: string[];
    marketAlignment: number;
    competitivePosition: string;
    rejectionReasons: FullAnalysisResult["rejectionAnalysis"]["primaryReasons"];
    atsFilterRisk: number;
    experienceGap: string;
    skillGapSummary: string;
    recruiterSimulation: FullAnalysisResult["recruiterSimulation"];
    roadmap: FullAnalysisResult["roadmap"];
    skillDistribution: FullAnalysisResult["skillDistribution"];
  }>(
    FULL_ANALYSIS_SYSTEM,
    JSON.stringify({
      resume: { parsed: parsedResume, analysis: resumeAnalysis },
      github: githubAnalysis,
      job: parsedJob,
      jobDescription: params.jobDescriptionText.slice(0, 8000),
    })
  );

  if (!fullResult) {
    return buildFallbackAnalysis(resumeAnalysis, githubAnalysis, parsedJob);
  }

  const careerHealth = Math.round(
    (resumeAnalysis.atsScore +
      githubAnalysis.strengthScore +
      fullResult.matchPercentage +
      resumeAnalysis.recruiterReadinessScore) /
      4
  );

  return {
    id: `analysis-${Date.now()}`,
    createdAt: new Date().toISOString(),
    resume: resumeAnalysis,
    github: githubAnalysis,
    jobMatch: {
      matchPercentage: fullResult.matchPercentage,
      missingSkills: fullResult.missingSkills,
      missingKeywords: fullResult.missingKeywords,
      missingTechnologies: fullResult.missingTechnologies,
      matchedSkills: fullResult.matchedSkills,
      learningRecommendations: fullResult.learningRecommendations,
      gapAnalysis: fullResult.gapAnalysis,
    },
    insights: {
      careerHealthScore: fullResult.careerHealthScore || careerHealth,
      strengths: fullResult.strengths,
      weaknesses: fullResult.weaknesses,
      topMissingSkills: fullResult.topMissingSkills,
      marketAlignment: fullResult.marketAlignment,
      competitivePosition: fullResult.competitivePosition,
    },
    rejectionAnalysis: {
      primaryReasons: fullResult.rejectionReasons,
      atsFilterRisk: fullResult.atsFilterRisk,
      experienceGap: fullResult.experienceGap,
      skillGapSummary: fullResult.skillGapSummary,
    },
    recruiterSimulation: fullResult.recruiterSimulation,
    roadmap: fullResult.roadmap,
    scores: {
      ats: resumeAnalysis.atsScore,
      github: githubAnalysis.strengthScore,
      jobMatch: fullResult.matchPercentage,
      recruiterReadiness: resumeAnalysis.recruiterReadinessScore,
      careerHealth: fullResult.careerHealthScore || careerHealth,
    },
    skillDistribution: fullResult.skillDistribution,
  };
}

function extractSkillsFromText(text: string): string[] {
  const known = [
    "TypeScript", "JavaScript", "Python", "Java", "Go", "Rust", "C++", "C#",
    "React", "Next.js", "Node.js", "Vue", "Angular", "Docker", "Kubernetes",
    "AWS", "Azure", "GCP", "PostgreSQL", "MongoDB", "Redis", "GraphQL",
    "REST", "CI/CD", "Terraform", "Git", "Linux", "SQL", "NoSQL",
    "Machine Learning", "TensorFlow", "PyTorch", "System Design",
  ];
  const lower = text.toLowerCase();
  return known.filter((s) => lower.includes(s.toLowerCase()));
}

function heuristicResumeAnalysis(text: string, parsed: ParsedResume): ResumeAnalysis {
  const hasMetrics = /\d+%|\$\d+|\d+\+|\d+ users|\d+ requests/i.test(text);
  const skillCount = parsed.skills.length;
  const bulletCount = (text.match(/^[\s•\-*]/gm) ?? []).length;

  const atsScore = Math.min(95, 45 + skillCount * 3 + bulletCount * 2);
  const strengthScore = Math.min(90, 50 + (hasMetrics ? 15 : 0) + skillCount * 2);
  const recruiterScore = Math.min(88, 48 + (hasMetrics ? 20 : 5) + Math.min(bulletCount, 10) * 2);

  return {
    atsScore,
    strengthScore,
    recruiterReadinessScore: recruiterScore,
    structureScore: bulletCount > 5 ? 75 : 55,
    missingKeywords: [],
    weakBullets: bulletCount < 3 ? ["Add more detailed bullet points with achievements"] : [],
    missingMetrics: hasMetrics ? [] : ["Add quantified metrics to experience bullets"],
    formattingIssues: [],
    suggestions: [
      "Quantify achievements with specific numbers and percentages",
      "Align skills section with target job description keywords",
      "Use consistent formatting for dates and section headers",
    ],
  };
}

function heuristicGitHubAnalysis(
  username: string,
  profile: Awaited<ReturnType<typeof fetchGitHubProfile>> | null,
  totalStars: number,
  languages: { name: string; percentage: number }[]
): GitHubAnalysis {
  const repoCount = profile?.user.publicRepos ?? 0;
  const score = Math.min(90, 40 + Math.min(totalStars, 100) * 0.3 + repoCount * 2);

  return {
    username,
    strengthScore: score,
    technicalCredibilityScore: Math.min(85, score - 5),
    recruiterAppealScore: Math.min(88, score + 3),
    totalStars,
    totalRepos: repoCount,
    contributionActivity: totalStars > 50 ? "high" : totalStars > 10 ? "medium" : "low",
    languages: languages.length ? languages : [{ name: "Unknown", percentage: 100 }],
    repoInsights: (profile?.repos ?? []).slice(0, 5).map((r) => ({
      name: r.name,
      description: r.description ?? "",
      stars: r.stargazersCount,
      language: r.language ?? "Unknown",
      readmeQuality: r.description ? "fair" : "missing",
      hasTests: false,
      hasCI: false,
      lastUpdated: r.updatedAt.split("T")[0],
    })),
    missingSignals: ["Add README documentation to all public repositories"],
    suggestions: [
      "Pin your best repositories to your GitHub profile",
      "Add comprehensive README files with setup instructions",
      "Enable CI/CD with GitHub Actions on active projects",
    ],
  };
}

function buildFallbackAnalysis(
  resume: ResumeAnalysis,
  github: GitHubAnalysis,
  job: ParsedJobDescription
): FullAnalysisResult {
  const demo = { ...DEMO_ANALYSIS };
  const matched = resume.atsScore > 0
    ? job.requiredSkills.filter((s) =>
        demo.jobMatch.matchedSkills.some((m) => m.toLowerCase().includes(s.toLowerCase()))
      )
    : demo.jobMatch.matchedSkills;

  const matchPct = Math.round(
    (matched.length / Math.max(job.requiredSkills.length, 1)) * 100
  );

  return {
    ...demo,
    id: `analysis-${Date.now()}`,
    createdAt: new Date().toISOString(),
    resume,
    github,
    scores: {
      ats: resume.atsScore,
      github: github.strengthScore,
      jobMatch: matchPct || demo.scores.jobMatch,
      recruiterReadiness: resume.recruiterReadinessScore,
      careerHealth: Math.round((resume.atsScore + github.strengthScore + (matchPct || 68) + resume.recruiterReadinessScore) / 4),
    },
  };
}
