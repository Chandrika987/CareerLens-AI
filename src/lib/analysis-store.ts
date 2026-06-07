import type { FullAnalysisResult } from "./types";
import { DEMO_ANALYSIS } from "./demo-data";

const memoryStore = new Map<string, FullAnalysisResult>();

let latestAnalysisId: string | null = "demo-analysis-001";

memoryStore.set("demo-analysis-001", DEMO_ANALYSIS);

export function saveAnalysis(result: FullAnalysisResult): void {
  memoryStore.set(result.id, result);
  latestAnalysisId = result.id;
}

export function getAnalysis(id: string): FullAnalysisResult | null {
  return memoryStore.get(id) ?? null;
}

export function getLatestAnalysis(): FullAnalysisResult | null {
  if (!latestAnalysisId) return null;
  return memoryStore.get(latestAnalysisId) ?? DEMO_ANALYSIS;
}
