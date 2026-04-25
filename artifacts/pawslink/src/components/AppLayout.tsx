import { Link, useLocation } from "wouter";
import { type ReactNode } from "react";
import { Home, ScanLine, Heart, FileText, BookOpen, PawPrint, ShieldCheck } from "lucide-react";
import { useRole, roleLabels, type Role } from "@/lib/role-context";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const navItems = [
  { path: "/", label: "Home", icon: Home, testId: "nav-home" },
  { path: "/scan", label: "Scan", icon: ScanLine, testId: "nav-scan" },
  { path: "/adopt", label: "Adopt", icon: Heart, testId: "nav-adopt" },
  { path: "/my-pets", label: "My Pets", icon: PawPrint, testId: "nav-my-pets" },
  { path: "/community", label: "Community", icon: BookOpen, testId: "nav-community" },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { role, setRole } = useRole();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <PawPrint className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-bold tracking-tight">PawsLink</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">CAVD Butuan</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  data-testid={item.testId}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover-elevate",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ShieldCheck className="hidden sm:block h-4 w-4 text-muted-foreground" />
            <Select value={role} onValueChange={(v) => setRole(v as Role)}>
              <SelectTrigger className="h-9 w-[150px] sm:w-[180px] text-xs" data-testid="select-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="civilian" data-testid="role-civilian">{roleLabels.civilian}</SelectItem>
                <SelectItem value="vet" data-testid="role-vet">{roleLabels.vet}</SelectItem>
                <SelectItem value="admin" data-testid="role-admin">{roleLabels.admin}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-6 pb-24 md:pb-6">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur">
        <div className="mx-auto grid max-w-5xl grid-cols-5">
          {navItems.map((item) => {
            const active = location === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                data-testid={`${item.testId}-mobile`}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium hover-elevate",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className={cn("h-5 w-5", active && "stroke-[2.5]")} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      {Icon && (
        <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
      )}
      <div>
        <h1 className="text-2xl font-bold tracking-tight" data-testid="text-page-title">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  );
}
