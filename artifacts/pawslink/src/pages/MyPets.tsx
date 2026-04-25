import { Link } from "wouter";
import { PawPrint, Plus, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/AppLayout";
import { pets } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export default function MyPets() {
  const myPets = pets.filter((p) => p.ownerName !== "CAVD Shelter");
  const shelterPets = pets.filter((p) => p.ownerName === "CAVD Shelter");
  const { toast } = useToast();

  return (
    <>
      <PageHeader
        title="My Registered Pets"
        subtitle="View EMRs, scan history, and vaccination dates."
        icon={PawPrint}
      />

      <div className="flex justify-end mb-3">
        <Button
          size="sm"
          onClick={() => toast({ title: "Register a new pet", description: "Visit the CAVD office with vaccination records to receive an NFC tag." })}
          data-testid="button-register-pet"
        >
          <Plus className="h-4 w-4" />
          Register a pet
        </Button>
      </div>

      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
        Owned by you ({myPets.length})
      </h2>
      <div className="space-y-2 mb-6">
        {myPets.map((p) => <PetRow key={p.id} pet={p} />)}
        {myPets.length === 0 && (
          <Card className="p-6 text-center text-sm text-muted-foreground">
            You haven't registered any pets yet.
          </Card>
        )}
      </div>

      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
        At CAVD Shelter ({shelterPets.length})
      </h2>
      <div className="space-y-2">
        {shelterPets.map((p) => <PetRow key={p.id} pet={p} />)}
      </div>
    </>
  );
}

function PetRow({ pet }: { pet: typeof pets[number] }) {
  const StatusIcon =
    pet.vaxStatus === "Current" ? CheckCircle2 :
    pet.vaxStatus === "Due Soon" ? Clock : AlertCircle;
  const statusColor =
    pet.vaxStatus === "Current" ? "text-primary" :
    pet.vaxStatus === "Due Soon" ? "text-accent" : "text-destructive";

  return (
    <Link href={`/pet/${pet.id}`} data-testid={`row-pet-${pet.id}`} className="block">
      <Card className="p-4 hover-elevate cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted text-2xl">
            {pet.photo}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{pet.name}</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                #{pet.id}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">
              {pet.breed} · {pet.sex} · {pet.age}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11px]">
              <StatusIcon className={`h-3 w-3 ${statusColor}`} />
              <span className={statusColor + " font-medium"}>{pet.vaxStatus}</span>
              <span className="text-muted-foreground">· next: {pet.vaxNextDose}</span>
            </div>
          </div>
          {pet.isAdoptable && (
            <Badge variant="outline" className="hidden sm:inline-flex text-[10px]">
              Adoptable
            </Badge>
          )}
        </div>
      </Card>
    </Link>
  );
}
