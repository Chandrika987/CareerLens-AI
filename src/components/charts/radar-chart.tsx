"use client";

import {
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RadarChartProps {
  data: { skill: string; level: number }[];
  title?: string;
}

export function SkillRadarChart({ data, title = "Skill Profile" }: RadarChartProps) {
  const chartData = data.slice(0, 8).map((d) => ({
    skill: d.skill.length > 12 ? d.skill.slice(0, 12) + "…" : d.skill,
    level: d.level,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <RechartsRadar data={chartData} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#1f2937" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: "#94a3b8", fontSize: 10 }} />
            <Radar
              name="Proficiency"
              dataKey="level"
              stroke="#c9f31d"
              fill="#c9f31d"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Tooltip
              contentStyle={{
                background: "#161b22",
                border: "1px solid #1f2937",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
          </RechartsRadar>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
