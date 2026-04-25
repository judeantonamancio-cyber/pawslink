import { createContext, useContext, useState, type ReactNode } from "react";

export type Role = "civilian" | "vet" | "admin";

type RoleContextValue = {
  role: Role;
  setRole: (r: Role) => void;
};

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("civilian");
  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}

export const roleLabels: Record<Role, string> = {
  civilian: "Civilian / Owner",
  vet: "Veterinarian",
  admin: "CAVD Administrator",
};

export const roleTier: Record<Role, string> = {
  civilian: "Tier 1 — Read Only",
  vet: "Tier 2 — Medical Records",
  admin: "Tier 3 — Full Audit",
};
