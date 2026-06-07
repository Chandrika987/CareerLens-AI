import { z } from "zod";
import { runFullAnalysis } from "@/lib/ai/pipeline";
import { saveAnalysis } from "@/lib/analysis-store";
import { apiSuccess, handleApiError } from "@/lib/api-utils";

const schema = z.object({
  resumeText: z.string().min(50, "Resume text must be at least 50 characters"),
  githubUrl: z.string().min(1, "GitHub URL is required"),
  jobDescriptionText: z.string().min(50, "Job description must be at least 50 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = schema.parse(body);

    const result = await runFullAnalysis(input);
    saveAnalysis(result);

    return apiSuccess(result);
  } catch (error) {
    return handleApiError(error);
  }
}
