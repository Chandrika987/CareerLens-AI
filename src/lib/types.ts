export interface ParsedResume {
  skills: string[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  projects: ProjectEntry[];
  certifications: string[];
  summary?: string;
}

export interface ExperienceEntry {
  title: string;
  company: string;
  duration?: string;
  bullets: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year?: string;
}

export interface ProjectEntry {
  name: string;
  description: string;
  technologies: string[];
}

export interface ResumeAnalysis {
  atsScore: number;
  strengthScore: number;
  recruiterReadinessScore: number;
  missingKeywords: string[];
  weakBullets: string[];
  missingMetrics: string[];
  formattingIssues: string[];
  suggestions: string[];
  structureScore: number;
}

export interface GitHubRepoInsight {
  name: string;
  description: string;
  stars: number;
  language: string;
  readmeQuality: "excellent" | "good" | "fair" | "poor" | "missing";
  hasTests: boolean;
  hasCI: boolean;
  lastUpdated: string;
}

export interface GitHubAnalysis {
  username: string;
  strengthScore: number;
  technicalCredibilityScore: number;
  recruiterAppealScore: number;
  languages: { name: string; percentage: number }[];
  totalStars: number;
  totalRepos: number;
  contributionActivity: "high" | "medium" | "low";
  repoInsights: GitHubRepoInsight[];
  missingSignals: string[];
  suggestions: string[];
}

export interface ParsedJobDescription {
  title: string;
  company?: string;
  requiredSkills: string[];
  preferredSkills: string[];
  technologies: string[];
  responsibilities: string[];
  requirements: string[];
  experienceLevel?: string;
}

export interface SkillGapItem {
  skill: string;
  category: string;
  importance: "critical" | "high" | "medium" | "low";
  hasSkill: boolean;
  learningRecommendation?: string;
}

export interface JobMatchAnalysis {
  matchPercentage: number;
  missingSkills: string[];
  missingKeywords: string[];
  missingTechnologies: string[];
  matchedSkills: string[];
  learningRecommendations: string[];
  gapAnalysis: SkillGapItem[];
}

export interface RecruiterSimulation {
  firstImpression: string;
  timeToScan: string;
  standoutElements: string[];
  redFlags: string[];
  interviewLikelihood: number;
  verdict: string;
}

export interface RejectionAnalysis {
  primaryReasons: { reason: string; severity: "high" | "medium" | "low"; explanation: string }[];
  atsFilterRisk: number;
  experienceGap: string;
  skillGapSummary: string;
}

export interface CareerInsights {
  careerHealthScore: number;
  strengths: string[];
  weaknesses: string[];
  topMissingSkills: string[];
  marketAlignment: number;
  competitivePosition: string;
}

export interface CareerRoadmapData {
  resumePlan: RoadmapPhase[];
  projectPlan: RoadmapPhase[];
  skillRoadmap: RoadmapPhase[];
  interviewPlan: RoadmapPhase[];
  actionPlan: { task: string; timeline: string; priority: string }[];
}

export interface RoadmapPhase {
  phase: string;
  duration: string;
  goals: string[];
  actions: string[];
}

export interface FullAnalysisResult {
  id: string;
  resume: ResumeAnalysis;
  github: GitHubAnalysis;
  jobMatch: JobMatchAnalysis;
  insights: CareerInsights;
  rejectionAnalysis: RejectionAnalysis;
  recruiterSimulation: RecruiterSimulation;
  roadmap: CareerRoadmapData;
  scores: {
    ats: number;
    github: number;
    jobMatch: number;
    recruiterReadiness: number;
    careerHealth: number;
  };
  skillDistribution: { skill: string; level: number; category: string }[];
  createdAt: string;
}

export interface DashboardData {
  latestAnalysis: FullAnalysisResult | null;
  scoreHistory: { date: string; ats: number; github: number; jobMatch: number; careerHealth: number }[];
  hasResume: boolean;
  hasGitHub: boolean;
  hasJobDescription: boolean;
}
