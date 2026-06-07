import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle } from "lucide-react";

function StatusRow({ label, configured }: { label: string; configured: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <div className="flex items-center gap-2">
        {configured ? (
          <>
            <CheckCircle className="h-4 w-4 text-secondary" />
            <Badge variant="success" className="normal-case">Connected</Badge>
          </>
        ) : (
          <>
            <XCircle className="h-4 w-4 text-muted-dark" />
            <Badge variant="default" className="normal-case">Not configured</Badge>
          </>
        )}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const demoMode = process.env.DEMO_MODE === "true" || process.env.NEXT_PUBLIC_DEMO_MODE === "true";
  const hasAzure = Boolean(process.env.AZURE_OPENAI_API_KEY);
  const hasDb = Boolean(process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("user:password"));
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
  const hasGitHub = Boolean(process.env.GITHUB_TOKEN);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Platform configuration and integration status."
      />

      <Card>
        <CardHeader>
          <CardTitle>Integration Status</CardTitle>
        </CardHeader>
        <CardContent>
          <StatusRow label="Azure OpenAI (GPT-4o)" configured={hasAzure} />
          <StatusRow label="PostgreSQL (Neon)" configured={hasDb} />
          <StatusRow label="Clerk Authentication" configured={hasClerk} />
          <StatusRow label="GitHub API Token" configured={hasGitHub} />
          <StatusRow label="Demo Mode" configured={demoMode} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Environment Variables</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-xs text-muted font-mono">
          <p>AZURE_OPENAI_API_KEY — Azure OpenAI authentication</p>
          <p>AZURE_OPENAI_ENDPOINT — Azure resource endpoint URL</p>
          <p>AZURE_OPENAI_DEPLOYMENT — GPT-4o deployment name</p>
          <p>DATABASE_URL — Neon PostgreSQL connection string</p>
          <p>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY — Clerk public key</p>
          <p>CLERK_SECRET_KEY — Clerk server secret</p>
          <p>GITHUB_TOKEN — Optional GitHub API token</p>
          <p>DEMO_MODE — Enable rich demo data fallback</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>About CareerLens AI</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted leading-relaxed space-y-2">
          <p>
            CareerLens AI transforms resumes, GitHub profiles, and job descriptions
            into actionable career intelligence — &quot;Google Analytics for Your Career.&quot;
          </p>
          <p>
            Turn raw career data into structured intelligence with AI-powered insights, skill gap analysis, and personalized roadmaps.
          </p>
          <p className="text-xs text-muted-dark">Version 0.1.0 · Next.js 15 · Azure OpenAI · Prisma · Clerk</p>
        </CardContent>
      </Card>
    </div>
  );
}
