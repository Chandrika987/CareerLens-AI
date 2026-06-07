"use client";

import { useEffect, useState } from "react";
import type { FullAnalysisResult } from "@/lib/types";
import { DEMO_ANALYSIS } from "@/lib/demo-data";

export function useAnalysis() {
  const [analysis, setAnalysis] = useState<FullAnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/dashboard");
        const json = await res.json();
        if (json.success) {
          setAnalysis(json.data.latestAnalysis);
        } else {
          setAnalysis(DEMO_ANALYSIS);
        }
      } catch {
        setAnalysis(DEMO_ANALYSIS);
        setError("Using demo data — API unavailable");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return { analysis, loading, error };
}
