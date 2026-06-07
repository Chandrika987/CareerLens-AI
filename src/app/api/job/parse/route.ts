import { z } from "zod";
import { parseJobDescription } from "@/lib/ai/pipeline";
import { apiSuccess, handleApiError } from "@/lib/api-utils";

const schema = z.object({
  text: z.string().min(50, "Job description must be at least 50 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text } = schema.parse(body);
    const parsed = await parseJobDescription(text);
    return apiSuccess(parsed);
  } catch (error) {
    return handleApiError(error);
  }
}
