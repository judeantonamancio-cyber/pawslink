import { Link } from "wouter";
import { ScanLine, Heart, PawPrint, BookOpen, ArrowRight, ShieldAlert, CheckCircle2, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/AppLayout";
import { pets } from "@/lib/data";
import { useRole, roleLabels, roleTier } from "@/lib/role-context";

const cards = [
  {
    href: "/scan",
    icon: ScanLine,
    title: "QR / NFC Scanner",
    desc: "Identify a stray or verify pet records",
    color: "bg-primary text-primary-foreground",
    testId: "card-scanner",
  },
  {
    href: "/adopt",
    icon: Heart,
    title: "Adoption Bridge",
    desc: "Find your perfect lifestyle match",
    color: "bg-accent text-accent-foreground",
    testId: "card-adoption",
  },
  {
    href: "/my-pets",
    icon: PawPrint,
    title: "My Registered Pets",
    desc: "View EMRs, vax dates & history",
    color: "bg-chart-3 text-white",
    testId: "card-mypets",
  },
  {
    href: "/community",
    icon: BookOpen,
    title: "Community Welfare",
    desc: "Bite protocol & city ordinances",
    color: "bg-chart-4 text-white",
    testId: "card-community",
  },
];

export default function Dashboard() {
  const { role } = useRole();
  const myPets = pets.filter((p) => p.ownerName !== "CAVD Shelter").slice(0, 3);
  const expiredCount = pets.filter((p) => p.vaxStatus === "Expired").length;
  const dueSoonCount = pets.filter((p) => p.vaxStatus === "Due Soon").length;
  const adoptableCount = pets.filter((p) => p.isAdoptable).length;

  return (
    <>
      <PageHeader
        title="Welcome back"
        subtitle="Your pet welfare hub for Butuan City."
      />

      {/* Role + Status Strip */}
      <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="h-3.5 w-3.5" />
            Active Role
          </div>
          <div className="mt-1 text-sm font-bold" data-testid="text-current-role">{roleLabels[role]}</div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">{roleTier[role]}</div>
        </Card>
        <Card className="p-4" data-testid="card-stat-expired">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldAlert className="h-3.5 w-3.5 text-destructive" />
            Vax Expired
          </div>
          <div className="mt-1 text-2xl font-bold text-destructive">{expiredCount}</div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">in registry</div>
        </Card>
        <Card className="p-4" data-testid="card-stat-duesoon">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-accent" />
            Due Soon
          </div>
          <div className="mt-1 text-2xl font-bold text-accent">{dueSoonCount}</div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">within 30 days</div>
        </Card>
        <Card className="p-4" data-testid="card-stat-adoptable">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            Adoptable
          </div>
          <div className="mt-1 text-2xl font-bold text-primary">{adoptableCount}</div>
          <div className="mt-0.5 text-[11px] text-muted-foreground">at CAVD shelter</div>
        </Card>
      </div>

      {/* Big action cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.href} href={c.href} data-testid={c.testId} className="block">
              <Card className="p-5 cursor-pointer hover-elevate active-elevate-2 transition-all h-full">
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base">{c.title}</h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* My pets quick view */}
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          My recent pets
        </h2>
        <Link href="/my-pets" className="text-xs font-medium text-primary hover:underline" data-testid="link-view-all-pets">
          View all
        </Link>
      </div>
      <div className="space-y-2">
        {myPets.length === 0 && (
          <Card className="p-4 text-sm text-muted-foreground">No registered pets yet.</Card>
        )}
        {myPets.map((p) => (
          <Link key={p.id} href={`/pet/${p.id}`} data-testid={`card-pet-${p.id}`} className="block">
            <Card className="p-3 hover-elevate cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-muted text-2xl">
                  {p.photo}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{p.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    #{p.id} · {p.breed} · {p.age}
                  </div>
                </div>
                <Badge
                  variant={p.vaxStatus === "Current" ? "default" : p.vaxStatus === "Due Soon" ? "secondary" : "destructive"}
                  className="text-[10px]"
                >
                  {p.vaxStatus}
                </Badge>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
