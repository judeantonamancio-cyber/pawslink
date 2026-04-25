import { BookOpen, AlertTriangle, ScrollText, Phone, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/AppLayout";
import { biteProtocol, ordinances } from "@/lib/data";

export default function Community() {
  return (
    <>
      <PageHeader
        title="Community Welfare"
        subtitle="Bite management protocols, ordinances, and emergency contacts."
        icon={BookOpen}
      />

      {/* Emergency contacts */}
      <Card className="p-4 mb-6 border-l-4 border-l-destructive bg-destructive/5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-sm">Emergency? Call right away.</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Animal bite incidents are time-sensitive. Get post-exposure prophylaxis within 24 hours.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="destructive" data-testid="button-call-cavd">
                <Phone className="h-4 w-4" />
                CAVD Hotline · 815-1234
              </Button>
              <Button size="sm" variant="outline" data-testid="button-bite-center">
                <MapPin className="h-4 w-4" />
                Nearest Bite Center
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Bite Protocol */}
      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
        Animal bite — first response
      </h2>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        {biteProtocol.map((b) => (
          <Card key={b.step} className="p-4" data-testid={`step-${b.step}`}>
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                {b.step}
              </div>
              <div>
                <h3 className="font-semibold text-sm">{b.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{b.detail}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Ordinances */}
      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
        Laws & ordinances
      </h2>
      <div className="space-y-3">
        {ordinances.map((o) => (
          <Card key={o.title} className="p-4" data-testid={`ordinance-${o.title}`}>
            <div className="flex items-start gap-3">
              <ScrollText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-sm">{o.title}</h3>
                  <Badge variant="outline" className="text-[10px]">PH Law</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{o.summary}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
