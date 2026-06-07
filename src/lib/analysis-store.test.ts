import { describe, it, expect, beforeEach } from "vitest";
import { saveAnalysis, getAnalysis, getLatestAnalysis } from "./analysis-store";
import type { FullAnalysisResult } from "./types";
import { DEMO_ANALYSIS } from "./demo-data";

describe("analysis-store", () => {
  const mockAnalysis: FullAnalysisResult = {
    ...DEMO_ANALYSIS,
    id: "test-analysis-001",
    createdAt: new Date().toISOString(),
  };

  it("saves and retrieves analysis by id", () => {
    saveAnalysis(mockAnalysis);
    const result = getAnalysis("test-analysis-001");
    expect(result).not.toBeNull();
    expect(result?.id).toBe("test-analysis-001");
  });

  it("returns latest analysis after save", () => {
    saveAnalysis(mockAnalysis);
    const latest = getLatestAnalysis();
    expect(latest?.id).toBe("test-analysis-001");
  });

  it("returns null for unknown id", () => {
    expect(getAnalysis("nonexistent-id-xyz")).toBeNull();
  });
});
