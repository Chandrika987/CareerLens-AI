"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ScoreTrendChartProps {
  data: { date: string; ats: number; github: number; jobMatch: number; careerHealth: number }[];
  title?: string;
}

export function ScoreTrendChart({ data, title = "Score Trends" }: ScoreTrendChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: "#161b22",
                border: "1px solid #1f2937",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "11px" }} />
            <Line type="monotone" dataKey="careerHealth" stroke="#c9f31d" strokeWidth={2} dot={false} name="Career Health" />
            <Line type="monotone" dataKey="ats" stroke="#00d4aa" strokeWidth={2} dot={false} name="ATS" />
            <Line type="monotone" dataKey="github" stroke="#60a5fa" strokeWidth={2} dot={false} name="GitHub" />
            <Line type="monotone" dataKey="jobMatch" stroke="#fbbf24" strokeWidth={2} dot={false} name="Job Match" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
