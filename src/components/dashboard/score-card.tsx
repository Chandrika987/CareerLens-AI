import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { formatScore, scoreTone } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const toneColors = {
  excellent: "bg-secondary",
  good: "bg-primary",
  fair: "bg-warning",
  poor: "bg-danger",
};

const toneBadge = {
  excellent: "success" as const,
  good: "primary" as const,
  fair: "warning" as const,
  poor: "danger" as const,
};

interface ScoreCardProps {
  title: string;
  score: number;
  description?: string;
  icon: LucideIcon;
  trend?: number;
}

export function ScoreCard({ title, score, description, icon: Icon, trend }: ScoreCardProps) {
  const tone = scoreTone(score);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xs text-muted font-normal">{title}</CardTitle>
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-surface border border-border">
          <Icon className="h-3.5 w-3.5 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-2 mb-3">
          <span className="data-value text-3xl font-semibold text-foreground">
            {formatScore(score)}
          </span>
          <Badge variant={toneBadge[tone]} className="mb-1 normal-case">
            {tone}
          </Badge>
          {trend !== undefined && (
            <span className={cn("text-xs mb-1 data-value", trend >= 0 ? "text-secondary" : "text-danger")}>
              {trend >= 0 ? "+" : ""}{trend}%
            </span>
          )}
        </div>
        <Progress value={score} indicatorClassName={toneColors[tone]} />
        {description && (
          <p className="text-xs text-muted mt-2 leading-relaxed">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
