import { useState } from "react";
import { useLocation } from "wouter";
import { ScanLine, Camera, Loader2, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/AppLayout";
import { pets } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

export default function Scanner() {
  const [scanning, setScanning] = useState(false);
  const [manualId, setManualId] = useState("");
  const [, navigate] = useLocation();
  const { toast } = useToast();

  function startScan() {
    setScanning(true);
    setTimeout(() => {
      // Simulate finding Bantay (the demo pet from the wireframe)
      setScanning(false);
      navigate("/scan/PL-8892");
    }, 1800);
  }

  function lookup() {
    const cleaned = manualId.trim().toUpperCase().replace(/^#/, "");
    const found = pets.find((p) => p.id.toUpperCase() === cleaned || p.id.toUpperCase() === `PL-${cleaned}`);
    if (found) {
      navigate(`/scan/${found.id}`);
    } else {
      toast({
        title: "Pet not found",
        description: `No record matches "${manualId}". Try PL-8892, PL-1043, etc.`,
        variant: "destructive",
      });
    }
  }

  return (
    <>
      <PageHeader
        title="QR / NFC Scanner"
        subtitle="Align the frame to scan a tag, or enter the Pet ID manually."
        icon={ScanLine}
      />

      <Card className="overflow-hidden">
        <div className="relative aspect-[4/5] sm:aspect-video bg-gradient-to-br from-muted to-secondary flex items-center justify-center">
          {/* Camera frame */}
          <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-primary/40">
            {/* Corner markers */}
            <div className="absolute -top-1 -left-1 h-6 w-6 border-t-4 border-l-4 border-primary rounded-tl-lg" />
            <div className="absolute -top-1 -right-1 h-6 w-6 border-t-4 border-r-4 border-primary rounded-tr-lg" />
            <div className="absolute -bottom-1 -left-1 h-6 w-6 border-b-4 border-l-4 border-primary rounded-bl-lg" />
            <div className="absolute -bottom-1 -right-1 h-6 w-6 border-b-4 border-r-4 border-primary rounded-br-lg" />

            {scanning && (
              <div className="absolute inset-x-0 top-0 h-1 bg-primary shadow-[0_0_10px] shadow-primary animate-[scan_1.8s_ease-in-out]" style={{
                animation: "scanline 1.8s ease-in-out infinite",
              }} />
            )}
          </div>

          <div className="relative z-10 text-center px-6">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-card shadow-md">
              {scanning ? (
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
              ) : (
                <Camera className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <div className="text-sm font-semibold text-foreground" data-testid="text-scanner-status">
              {scanning ? "Reading tag…" : "Camera viewport"}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {scanning ? "Hold steady" : "Tap below to begin scanning"}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border space-y-3">
          <Button
            size="lg"
            className="w-full"
            onClick={startScan}
            disabled={scanning}
            data-testid="button-scan"
          >
            {scanning ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Scanning…
              </>
            ) : (
              <>
                <ScanLine className="h-4 w-4" />
                Scan Tag
              </>
            )}
          </Button>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
              <span className="bg-card px-2 text-muted-foreground">or enter manually</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="e.g. PL-8892"
              value={manualId}
              onChange={(e) => setManualId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && lookup()}
              data-testid="input-manual-id"
            />
            <Button onClick={lookup} variant="outline" data-testid="button-lookup">
              <Search className="h-4 w-4" />
              Look up
            </Button>
          </div>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
        <p className="col-span-full text-xs text-muted-foreground">Try a demo tag:</p>
        {pets.slice(0, 6).map((p) => (
          <Button
            key={p.id}
            variant="outline"
            size="sm"
            className="justify-start text-xs h-auto py-2"
            onClick={() => navigate(`/scan/${p.id}`)}
            data-testid={`button-demo-${p.id}`}
          >
            <span className="mr-2 text-base">{p.photo}</span>
            <span className="truncate">{p.name} · #{p.id}</span>
          </Button>
        ))}
      </div>

      <style>{`
        @keyframes scanline {
          0% { top: 0%; }
          50% { top: 95%; }
          100% { top: 0%; }
        }
      `}</style>
    </>
  );
}
