import { getLatestAnalysis } from "@/lib/analysis-store";
import { SCORE_HISTORY, DEMO_ANALYSIS } from "@/lib/demo-data";
import { apiSuccess } from "@/lib/api-utils";

export async function GET() {
  const latest = getLatestAnalysis() ?? DEMO_ANALYSIS;

  return apiSuccess({
    latestAnalysis: latest,
    scoreHistory: SCORE_HISTORY,
    hasResume: true,
    hasGitHub: true,
    hasJobDescription: true,
  });
}
