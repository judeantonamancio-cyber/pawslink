import { useParams, useLocation, Link } from "wouter";
import { ArrowLeft, ScanLine, Heart, Activity, MapPin, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { pets, vaccinationLogs } from "@/lib/data";
import { PageHeader } from "@/components/AppLayout";
import { useToast } from "@/hooks/use-toast";

export default function PetDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const pet = pets.find((p) => p.id === id);
  const logs = vaccinationLogs.filter((v) => v.petId === id);

  if (!pet) {
    return (
      <>
        <PageHeader title="Pet not found" />
        <Button onClick={() => navigate("/my-pets")} variant="outline">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
      </>
    );
  }

  const vaxBadgeVariant =
    pet.vaxStatus === "Current" ? "default" :
    pet.vaxStatus === "Due Soon" ? "secondary" : "destructive";

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="mb-3 -ml-2"
        onClick={() => window.history.back()}
        data-testid="button-back"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <Card className="p-5 mb-4">
        <div className="flex items-start gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-muted text-5xl">
            {pet.photo}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div>
                <h1 className="text-2xl font-bold leading-tight" data-testid="text-pet-name">{pet.name}</h1>
                <p className="text-sm text-muted-foreground">{pet.breed} · {pet.sex} · {pet.age}</p>
              </div>
              <Badge variant={vaxBadgeVariant}>{pet.vaxStatus}</Badge>
            </div>
            <p className="mt-2 text-sm">{pet.bio}</p>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="font-mono px-2 py-0.5 rounded bg-muted">#{pet.id}</span>
              <span>·</span>
              <span>{pet.microchipId}</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 gap-3 mb-4">
        <Button
          variant="outline"
          className="h-auto py-3 justify-start"
          onClick={() => navigate(`/scan/${pet.id}`)}
          data-testid="button-view-scan"
        >
          <ScanLine className="h-4 w-4" />
          <div className="text-left">
            <div className="text-sm font-semibold">View as a scan</div>
            <div className="text-[11px] text-muted-foreground">See the role-tiered view</div>
          </div>
        </Button>
        {pet.isAdoptable && (
          <Button
            className="h-auto py-3 justify-start"
            onClick={() => toast({ title: `Adoption request sent`, description: `CAVD will contact you about ${pet.name}.` })}
            data-testid="button-adopt"
          >
            <Heart className="h-4 w-4" />
            <div className="text-left">
              <div className="text-sm font-semibold">Request to adopt</div>
              <div className="text-[11px] opacity-90">CAVD will reach out</div>
            </div>
          </Button>
        )}
      </div>

      <Card className="p-4 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <FileText className="h-3.5 w-3.5" /> Owner & Identity
        </h3>
        <dl className="text-sm space-y-2">
          <Row label="Owner" value={pet.ownerName} />
          <Row label="Contact" value={pet.ownerContact} />
          <Row label="Microchip" value={pet.microchipId} />
        </dl>
      </Card>

      <Card className="p-4 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <Activity className="h-3.5 w-3.5" /> Vaccination
        </h3>
        <dl className="text-sm space-y-2">
          <Row label="Status" value={pet.vaxStatus} highlight={pet.vaxStatus === "Expired"} />
          <Row label="Last dose" value={pet.vaxLastDose} />
          <Row label="Next due" value={pet.vaxNextDose} />
        </dl>
        {logs.length > 0 && (
          <div className="mt-3 border-t pt-3 space-y-1.5">
            {logs.map((l) => (
              <div key={l.id} className="text-xs flex justify-between">
                <span><span className="font-medium">{l.vaccine}</span> · {l.vet}</span>
                <span className="text-muted-foreground">{l.date}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5" /> Last seen
        </h3>
        <dl className="text-sm space-y-2">
          <Row label="Location" value={pet.lastSeen} />
          <Row label="When" value={pet.lastSeenTime} />
        </dl>
      </Card>
    </>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={"font-medium " + (highlight ? "text-destructive font-bold" : "")}>{value}</dd>
    </div>
  );
}
