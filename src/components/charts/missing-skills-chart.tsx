"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MissingSkillsChartProps {
  skills: string[];
  title?: string;
}

export function MissingSkillsChart({
  skills,
  title = "Top Missing Skills",
}: MissingSkillsChartProps) {
  const data = skills.slice(0, 8).map((skill, i) => ({
    skill: skill.length > 16 ? skill.slice(0, 16) + "…" : skill,
    priority: 100 - i * 10,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis
              type="category"
              dataKey="skill"
              width={100}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                background: "#161b22",
                border: "1px solid #1f2937",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="priority" fill="#f87171" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
