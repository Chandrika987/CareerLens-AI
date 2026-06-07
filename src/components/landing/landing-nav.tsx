import Link from "next/link";
import { ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-muted border border-primary/20">
            <ScanSearch className="h-3.5 w-3.5 text-primary" />
          </div>
          <span className="text-sm font-medium text-foreground">CareerLens AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs text-muted">
          <a href="#capabilities" className="hover:text-foreground transition-colors">Capabilities</a>
          <a href="#pipeline" className="hover:text-foreground transition-colors">Pipeline</a>
          <a href="#intelligence" className="hover:text-foreground transition-colors">Get Started</a>
        </nav>

        <Link href="/dashboard">
          <Button size="sm">Launch Console</Button>
        </Link>
      </div>
    </header>
  );
}
