import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/lib/role-context";
import { AppLayout } from "@/components/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Scanner from "@/pages/Scanner";
import ScanResult from "@/pages/ScanResult";
import Adoption from "@/pages/Adoption";
import MyPets from "@/pages/MyPets";
import Community from "@/pages/Community";
import PetDetail from "@/pages/PetDetail";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/scan" component={Scanner} />
      <Route path="/scan/:id" component={ScanResult} />
      <Route path="/adopt" component={Adoption} />
      <Route path="/my-pets" component={MyPets} />
      <Route path="/community" component={Community} />
      <Route path="/pet/:id" component={PetDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RoleProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <AppLayout>
              <Router />
            </AppLayout>
          </WouterRouter>
          <Toaster />
        </RoleProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
