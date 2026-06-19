"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { CUSTOMERS, ROLES, type Customer, type RoleKey } from "./data";

export type View = "dashboard" | "crm" | "customer" | "desking" | "inventory" | "reports" | "security";

type Ctx = {
  loggedIn: boolean;
  role: RoleKey;
  rooftop: string;
  view: View;
  customer: number | null;
  aiOpen: boolean;
  aiThread: string;
  login: (role: RoleKey) => void;
  signOut: () => void;
  setRooftop: (r: string) => void;
  go: (view: View) => void;
  openCustomer: (id: number) => void;
  openAI: (thread?: string) => void;
  closeAI: () => void;
  setAiThread: (t: string) => void;
  visibleCustomers: () => Customer[];
  scopeLabel: () => string;
};

const DealerCtx = createContext<Ctx | null>(null);
export const useDealer = () => {
  const c = useContext(DealerCtx);
  if (!c) throw new Error("useDealer must be used within DealerProvider");
  return c;
};

export function DealerProvider({ children }: { children: React.ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState<RoleKey>("gm");
  const [rooftop, setRooftop] = useState("Fort Wayne Ford");
  const [view, setView] = useState<View>("dashboard");
  const [customer, setCustomer] = useState<number | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiThread, setAiThread] = useState("default");

  const value = useMemo<Ctx>(() => ({
    loggedIn, role, rooftop, view, customer, aiOpen, aiThread,
    login: (r) => { setRole(r); setView("dashboard"); setCustomer(null); setRooftop("Fort Wayne Ford"); setLoggedIn(true); window.scrollTo(0, 0); },
    signOut: () => { setLoggedIn(false); setView("dashboard"); setCustomer(null); setAiOpen(false); window.scrollTo(0, 0); },
    setRooftop,
    go: (v) => { setView(v); setCustomer(null); window.scrollTo(0, 0); },
    openCustomer: (id) => { setView("customer"); setCustomer(id); window.scrollTo(0, 0); },
    openAI: (thread = "default") => { setAiThread(thread); setAiOpen(true); },
    closeAI: () => setAiOpen(false),
    setAiThread,
    visibleCustomers: () => (role === "rep" ? CUSTOMERS.filter((c) => c.owner === ROLES.rep.name) : CUSTOMERS),
    scopeLabel: () => {
      if (role === "rep") return "Your pipeline";
      if (role === "manager") return "Team pipeline";
      return rooftop === "All Rooftops" ? "All rooftops" : rooftop;
    },
  }), [loggedIn, role, rooftop, view, customer, aiOpen, aiThread]);

  return <DealerCtx.Provider value={value}>{children}</DealerCtx.Provider>;
}
