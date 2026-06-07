"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatScore, scoreTone } from "@/lib/utils";

interface GaugeChartProps {
  value: number;
  title: string;
  subtitle?: string;
}

export function GaugeChart({ value, title, subtitle }: GaugeChartProps) {
  const tone = scoreTone(value);
  const rotation = (value / 100) * 180 - 90;

  const arcColor = {
    excellent: "#00d4aa",
    good: "#c9f31d",
    fair: "#fbbf24",
    poor: "#f87171",
  }[tone];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="relative w-40 h-20 overflow-hidden">
          <div
            className="absolute bottom-0 left-1/2 w-36 h-36 rounded-full border-[12px] border-border"
            style={{ transform: "translateX(-50%)" }}
          />
          <div
            className="absolute bottom-0 left-1/2 w-36 h-36 rounded-full border-[12px] border-transparent"
            style={{
              transform: `translateX(-50%) rotate(${rotation}deg)`,
              borderTopColor: arcColor,
              transformOrigin: "center center",
            }}
          />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
            <span className="data-value text-2xl font-semibold text-foreground">
              {formatScore(value)}
            </span>
          </div>
        </div>
        <p className="text-xs text-muted mt-2 capitalize">{tone} readiness</p>
      </CardContent>
    </Card>
  );
}
