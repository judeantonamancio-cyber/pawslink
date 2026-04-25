import { useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import {
  CheckCircle2, ShieldAlert, ShieldCheck, Shield, MapPin, Plus,
  ArrowLeft, Lock, FileText, Activity, AlertCircle, Eye,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/AppLayout";
import { pets, vaccinationLogs, scanLogs, maskName, maskContact } from "@/lib/data";
import { useRole, roleLabels } from "@/lib/role-context";
import { useToast } from "@/hooks/use-toast";

export default function ScanResult() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { role } = useRole();
  const { toast } = useToast();
  const [logOpen, setLogOpen] = useState(false);
  const [vaccine, setVaccine] = useState("Rabies");
  const [notes, setNotes] = useState("");

  const pet = pets.find((p) => p.id === id);

  if (!pet) {
    return (
      <>
        <PageHeader title="Pet Not Found" subtitle={`No record matches #${id}.`} />
        <Button onClick={() => navigate("/scan")} variant="outline">
          <ArrowLeft className="h-4 w-4" />
          Back to Scanner
        </Button>
      </>
    );
  }

  const petLogs = vaccinationLogs.filter((v) => v.petId === pet.id);
  const petScans = scanLogs.filter((s) => s.petId === pet.id);

  function handleReport() {
    toast({
      title: "Report submitted",
      description: `${pet?.name} has been flagged as a stray. CAVD has been notified.`,
    });
  }

  function handleLogVax() {
    toast({
      title: "Vaccination logged",
      description: `${vaccine} dose recorded for ${pet?.name}.`,
    });
    setLogOpen(false);
    setNotes("");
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
        onClick={() => navigate("/scan")}
        data-testid="button-back-to-scan"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to scanner
      </Button>

      {/* Tier banner */}
      <Card
        className={
          role === "civilian" ? "p-4 mb-4 border-l-4 border-l-muted-foreground" :
          role === "vet" ? "p-4 mb-4 border-l-4 border-l-primary bg-primary/5" :
          "p-4 mb-4 border-l-4 border-l-accent bg-accent/5"
        }
      >
        <div className="flex items-center gap-3">
          {role === "civilian" && <Shield className="h-5 w-5 text-muted-foreground" />}
          {role === "vet" && <ShieldCheck className="h-5 w-5 text-primary" />}
          {role === "admin" && <ShieldAlert className="h-5 w-5 text-accent" />}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">Scan Successful</span>
              <Badge variant="outline" className="text-[10px]" data-testid="badge-tier">
                {role === "civilian" ? "Tier 1" : role === "vet" ? "Tier 2" : "Tier 3"} Access
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Viewing as <span className="font-medium" data-testid="text-viewing-role">{roleLabels[role]}</span>
            </p>
          </div>
        </div>
      </Card>

      {/* Pet identity card */}
      <Card className="p-5 mb-4">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-muted text-4xl">
            {pet.photo}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold leading-tight" data-testid="text-pet-name">{pet.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {pet.breed} · {pet.sex} · {pet.age}
                </p>
              </div>
              <Badge variant={vaxBadgeVariant} data-testid="badge-vax-status">
                {pet.vaxStatus === "Expired" && <AlertCircle className="h-3 w-3 mr-1" />}
                {pet.vaxStatus === "Current" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                {pet.vaxStatus}
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="font-mono px-2 py-0.5 rounded bg-muted">#{pet.id}</span>
              <span>·</span>
              <span className="truncate">Microchip {pet.microchipId}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Section 1: Biodata */}
      <Card className="p-4 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <FileText className="h-3.5 w-3.5" />
          Registered Biodata
        </h3>
        <dl className="space-y-2 text-sm">
          <Row label="Pet ID" value={`#${pet.id}`} />
          <Row label="Name" value={pet.name} />
          <Row
            label="Owner"
            value={role === "civilian" ? maskName(pet.ownerName) : pet.ownerName}
            masked={role === "civilian"}
            testId="text-owner"
          />
          <Row
            label="Contact"
            value={role === "civilian" ? maskContact(pet.ownerContact) : pet.ownerContact}
            masked={role === "civilian"}
            testId="text-contact"
          />
        </dl>
        {role === "civilian" && (
          <p className="mt-3 text-[11px] text-muted-foreground italic">
            Owner details masked. Report a stray below to alert CAVD.
          </p>
        )}
      </Card>

      {/* Section 2: Health (vet & admin see EMR) */}
      <Card className="p-4 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <Activity className="h-3.5 w-3.5" />
          {role === "civilian" ? "Health Status" : "Medical Records (EMR)"}
        </h3>
        <dl className="space-y-2 text-sm">
          <Row label="Rabies Vax" value={pet.vaxStatus} highlight={pet.vaxStatus === "Expired"} />
          {role !== "civilian" && (
            <>
              <Row label="Last Dose" value={pet.vaxLastDose} />
              <Row label="Next Due" value={pet.vaxNextDose} />
            </>
          )}
        </dl>

        {role === "civilian" ? (
          <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" />
            Detailed EMR hidden. Visit the registered vet for full history.
          </div>
        ) : (
          <>
            {petLogs.length > 0 && (
              <div className="mt-3 border-t pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Vaccination History
                </p>
                <div className="space-y-1.5">
                  {petLogs.map((v) => (
                    <div key={v.id} className="text-xs flex justify-between" data-testid={`row-log-${v.id}`}>
                      <span><span className="font-medium">{v.vaccine}</span> · {v.vet}</span>
                      <span className="text-muted-foreground">{v.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <Dialog open={logOpen} onOpenChange={setLogOpen}>
              <DialogTrigger asChild>
                <Button className="mt-3 w-full" size="sm" data-testid="button-log-vaccination">
                  <Plus className="h-4 w-4" />
                  Log new vaccination
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Log Vaccination for {pet.name}</DialogTitle>
                  <DialogDescription>
                    Record will be added to the EMR and visible to all Tier 2+ personnel.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="vaccine">Vaccine</Label>
                    <Input
                      id="vaccine"
                      value={vaccine}
                      onChange={(e) => setVaccine(e.target.value)}
                      data-testid="input-vaccine-name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="notes">Notes (optional)</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Booster, batch number, etc."
                      data-testid="input-vaccine-notes"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setLogOpen(false)}>Cancel</Button>
                  <Button onClick={handleLogVax} data-testid="button-confirm-log">Save record</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        )}
      </Card>

      {/* Section 3: IoT / Scan tracking */}
      <Card className="p-4 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5" />
          IoT Scan Tracking
        </h3>
        {role !== "admin" ? (
          <div className="text-center py-4">
            <Lock className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">
              Geolocation audit trail is restricted to Tier 3 — CAVD Administrators.
            </p>
          </div>
        ) : (
          <>
            <dl className="space-y-2 text-sm">
              <Row label="Last Seen" value={pet.lastSeen} />
              <Row label="Time" value={pet.lastSeenTime} />
            </dl>
            <div className="mt-3 border-t pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Scan Audit Trail
              </p>
              <div className="space-y-2">
                {petScans.map((s) => (
                  <div key={s.id} className="text-xs flex justify-between gap-2" data-testid={`row-scan-${s.id}`}>
                    <div className="min-w-0">
                      <div className="font-medium truncate">{s.location}</div>
                      <div className="text-muted-foreground">{s.scannedBy}</div>
                    </div>
                    <span className="text-muted-foreground whitespace-nowrap">{s.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-3" data-testid="button-view-gps">
              <Eye className="h-4 w-4" />
              View full GPS audit trail
            </Button>
          </>
        )}
      </Card>

      {role === "civilian" && (
        <Button
          variant="destructive"
          className="w-full"
          size="lg"
          onClick={handleReport}
          data-testid="button-report-stray"
        >
          <AlertCircle className="h-4 w-4" />
          Report as Stray / Lost
        </Button>
      )}
    </>
  );
}

function Row({
  label, value, masked, highlight, testId,
}: { label: string; value: string; masked?: boolean; highlight?: boolean; testId?: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd
        className={
          (masked ? "text-muted-foreground italic " : "font-medium ") +
          (highlight ? "text-destructive font-bold" : "")
        }
        data-testid={testId}
      >
        {value}
      </dd>
    </div>
  );
}
