"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface JobMatchChartProps {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export function JobMatchChart({
  matchPercentage,
  matchedSkills,
  missingSkills,
}: JobMatchChartProps) {
  const data = [
    { name: "Matched", value: matchPercentage, color: "#00d4aa" },
    { name: "Gap", value: 100 - matchPercentage, color: "#1f2937" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Job Match Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#161b22",
                  border: "1px solid #1f2937",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex-1 space-y-3 text-xs">
            <div className="text-center sm:text-left">
              <span className="data-value text-3xl font-semibold text-foreground">
                {matchPercentage}%
              </span>
              <p className="text-muted mt-0.5">Overall Match</p>
            </div>
            <div>
              <p className="text-muted-dark mb-1">Matched ({matchedSkills.length})</p>
              <div className="flex flex-wrap gap-1">
                {matchedSkills.slice(0, 5).map((s) => (
                  <span key={s} className="rounded px-1.5 py-0.5 bg-secondary-muted text-secondary text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-muted-dark mb-1">Missing ({missingSkills.length})</p>
              <div className="flex flex-wrap gap-1">
                {missingSkills.slice(0, 5).map((s) => (
                  <span key={s} className="rounded px-1.5 py-0.5 bg-danger/10 text-danger text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
