import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const scores = [
  { label: "Career Health", value: 76, color: "bg-primary" },
  { label: "ATS Score", value: 72, color: "bg-secondary" },
  { label: "Job Match", value: 68, color: "bg-warning" },
  { label: "GitHub", value: 81, color: "bg-secondary" },
];

const insights = [
  { type: "risk", text: "ATS keyword mismatch — 5 critical skills missing" },
  { type: "strength", text: "Strong TypeScript/React portfolio with 247 stars" },
  { type: "action", text: "Deploy K8s project to close cloud-native gap" },
];

export function CommandCenterPreview() {
  return (
    <div className="rounded-lg border border-border bg-card intel-grid overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-surface/50">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-[11px] font-medium text-muted uppercase tracking-wider">
            Live Intelligence Console
          </span>
        </div>
        <Badge variant="primary">Demo Data</Badge>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {scores.map((s) => (
            <div key={s.label} className="rounded-md border border-border bg-surface/50 p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-muted">{s.label}</span>
                <span className="data-value text-sm font-medium text-foreground">{s.value}</span>
              </div>
              <Progress value={s.value} indicatorClassName={s.color} />
            </div>
          ))}
        </div>

        <div className="rounded-md border border-border bg-surface/30 p-3 space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted mb-1">
            AI Insights
          </p>
          {insights.map((insight, i) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              <span
                className={`mt-0.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                  insight.type === "risk"
                    ? "bg-danger"
                    : insight.type === "strength"
                      ? "bg-secondary"
                      : "bg-primary"
                }`}
              />
              <span className="text-muted leading-relaxed">{insight.text}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted-dark data-value">
          <span>Recruiter scan: 6.2s</span>
          <span>Interview likelihood: 42%</span>
        </div>
      </div>
    </div>
  );
}
