import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import type { Role } from "@/constants/data";

interface RoleContextValue {
  role: Role;
  setRole: (role: Role) => void;
  ready: boolean;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

const STORAGE_KEY = "pawslink:role";

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role>("civilian");
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value === "civilian" || value === "vet" || value === "admin") {
          setRoleState(value);
        }
      })
      .finally(() => setReady(true));
  }, []);

  const setRole = (next: Role) => {
    setRoleState(next);
    AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {});
  };

  return (
    <RoleContext.Provider value={{ role, setRole, ready }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within a RoleProvider");
  return ctx;
}

export function roleLabel(role: Role): string {
  if (role === "vet") return "Vet / Clinic";
  if (role === "admin") return "CAVD Admin";
  return "Civilian / Owner";
}

export function roleTier(role: Role): number {
  if (role === "vet") return 2;
  if (role === "admin") return 3;
  return 1;
}
