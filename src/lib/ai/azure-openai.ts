import OpenAI from "openai";

export function isAzureOpenAIConfigured(): boolean {
  return Boolean(
    process.env.AZURE_OPENAI_API_KEY &&
      process.env.AZURE_OPENAI_ENDPOINT &&
      process.env.AZURE_OPENAI_DEPLOYMENT
  );
}

export function getAzureOpenAIClient(): OpenAI | null {
  if (!isAzureOpenAIConfigured()) return null;

  const endpoint = process.env.AZURE_OPENAI_ENDPOINT!.replace(/\/$/, "");
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT!;
  const apiVersion = process.env.AZURE_OPENAI_API_VERSION ?? "2024-08-01-preview";

  return new OpenAI({
    apiKey: process.env.AZURE_OPENAI_API_KEY!,
    baseURL: `${endpoint}/openai/deployments/${deployment}`,
    defaultQuery: { "api-version": apiVersion },
    defaultHeaders: { "api-key": process.env.AZURE_OPENAI_API_KEY! },
  });
}

export async function chatCompletionJSON<T>(
  systemPrompt: string,
  userPrompt: string
): Promise<T | null> {
  const client = getAzureOpenAIClient();
  if (!client) return null;

  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT!;

  try {
    const response = await client.chat.completions.create({
      model: deployment,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.3,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) return null;

    return JSON.parse(content) as T;
  } catch (error) {
    console.error("Azure OpenAI error:", error);
    return null;
  }
}
