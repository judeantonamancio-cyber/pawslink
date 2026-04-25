import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { PawPrint, Home } from "lucide-react";

export default function NotFound() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
      <PawPrint className="h-12 w-12 text-muted-foreground mb-3" />
      <h1 className="text-2xl font-bold mb-1">Page not found</h1>
      <p className="text-sm text-muted-foreground mb-4">This trail leads nowhere.</p>
      <Button onClick={() => navigate("/")} data-testid="button-home">
        <Home className="h-4 w-4" /> Back to Dashboard
      </Button>
    </div>
  );
}
