import { z } from "zod";
import { analyzeGitHub } from "@/lib/ai/pipeline";
import { apiSuccess, handleApiError } from "@/lib/api-utils";

const schema = z.object({
  url: z.string().min(1, "GitHub URL or username is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = schema.parse(body);
    const analysis = await analyzeGitHub(url);
    return apiSuccess(analysis);
  } catch (error) {
    return handleApiError(error);
  }
}
