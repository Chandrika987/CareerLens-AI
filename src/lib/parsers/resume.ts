export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const pdfParse = (await import("pdf-parse")).default;
    const data = await pdfParse(buffer);
    return data.text.trim();
  } catch (error) {
    console.error("PDF parse error:", error);
    throw new Error("Failed to parse PDF. Try pasting resume text instead.");
  }
}

export function validateResumeText(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 50) {
    throw new Error("Resume text is too short. Please provide more content.");
  }
  if (trimmed.length > 50000) {
    throw new Error("Resume text exceeds maximum length.");
  }
  return trimmed;
}
