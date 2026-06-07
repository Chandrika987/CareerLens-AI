import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface InsightItem {
  text: string;
  type?: "strength" | "weakness" | "action" | "risk";
}

interface InsightPanelProps {
  title: string;
  items: InsightItem[];
  emptyMessage?: string;
}

const dotColors = {
  strength: "bg-secondary",
  weakness: "bg-warning",
  action: "bg-primary",
  risk: "bg-danger",
};

export function InsightPanel({ title, items, emptyMessage }: InsightPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-xs text-muted">{emptyMessage ?? "No insights available."}</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                    dotColors[item.type ?? "action"]
                  }`}
                />
                <span className="text-muted leading-relaxed flex-1">{item.text}</span>
                {item.type && (
                  <Badge variant="default" className="normal-case shrink-0">
                    {item.type}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
