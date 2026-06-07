import { getAnalysis } from "@/lib/analysis-store";
import { DEMO_ANALYSIS } from "@/lib/demo-data";
import { apiSuccess, apiError } from "@/lib/api-utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const analysis = getAnalysis(id);

  if (!analysis) {
    if (id === "demo" || id === "demo-analysis-001") {
      return apiSuccess(DEMO_ANALYSIS);
    }
    return apiError("Analysis not found", 404);
  }

  return apiSuccess(analysis);
}
