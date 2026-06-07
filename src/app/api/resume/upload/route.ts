import { z } from "zod";
import { parseResume, analyzeResume } from "@/lib/ai/pipeline";
import { extractTextFromPDF, validateResumeText } from "@/lib/parsers/resume";
import { apiSuccess, handleApiError } from "@/lib/api-utils";

const textSchema = z.object({
  text: z.string().min(50),
});

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";

    let resumeText: string;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") as File | null;
      const textField = formData.get("text") as string | null;

      if (file) {
        const buffer = Buffer.from(await file.arrayBuffer());
        resumeText = validateResumeText(await extractTextFromPDF(buffer));
      } else if (textField) {
        resumeText = validateResumeText(textField);
      } else {
        return handleApiError(new Error("Provide a PDF file or resume text"));
      }
    } else {
      const body = await request.json();
      const { text } = textSchema.parse(body);
      resumeText = validateResumeText(text);
    }

    const parsed = await parseResume(resumeText);
    const analysis = await analyzeResume(resumeText, parsed);

    return apiSuccess({ parsed, analysis, textLength: resumeText.length });
  } catch (error) {
    return handleApiError(error);
  }
}
