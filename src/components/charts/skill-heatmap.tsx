"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SkillHeatmapProps {
  data: { skill: string; level: number; category: string }[];
  title?: string;
}

function levelColor(level: number): string {
  if (level >= 80) return "bg-secondary/80";
  if (level >= 60) return "bg-primary/60";
  if (level >= 40) return "bg-warning/50";
  if (level >= 20) return "bg-danger/40";
  return "bg-surface border border-border";
}

export function SkillHeatmap({ data, title = "Skill Heatmap" }: SkillHeatmapProps) {
  const categories = [...new Set(data.map((d) => d.category))];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.map((cat) => {
            const skills = data.filter((d) => d.category === cat);
            return (
              <div key={cat}>
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted mb-2">
                  {cat}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {skills.map((s) => (
                    <div
                      key={s.skill}
                      className={cn(
                        "rounded-md px-3 py-2 flex items-center justify-between",
                        levelColor(s.level)
                      )}
                    >
                      <span className="text-xs text-foreground truncate">{s.skill}</span>
                      <span className="data-value text-[11px] text-muted-dark ml-2">{s.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-3 mt-4 text-[10px] text-muted-dark">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-secondary/80" /> Expert</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-primary/60" /> Proficient</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-warning/50" /> Developing</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-danger/40" /> Gap</span>
        </div>
      </CardContent>
    </Card>
  );
}
