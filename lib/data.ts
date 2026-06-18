// Dealer OS — mock data (no real records). Ported from the reference spec.

export type RoleKey = "rep" | "manager" | "gm";
export type Role = { name: string; title: string; scope: string; tag: string };

export const ROLES: Record<RoleKey, Role> = {
  rep: { name: "Marcus Hill", title: "Sales Consultant", scope: "self", tag: "Sales" },
  manager: { name: "Dana Reyes", title: "Sales Manager", scope: "team", tag: "Mgmt" },
  gm: { name: "Pat Olsen", title: "General Manager", scope: "store", tag: "Admin" },
};

export const ROOFTOPS = ["Fort Wayne Ford", "Indy Chevrolet", "Northside Honda"];

export type NavItem = { id: string; label: string; roles: RoleKey[]; icon: string; badge?: string };
export const NAV: NavItem[] = [
  { id: "dashboard", label: "Dashboard", roles: ["rep", "manager", "gm"], icon: "M3 13h8V3H3v10zM13 21h8V3h-8v18zM3 21h8v-6H3v6z" },
  { id: "crm", label: "CRM", roles: ["rep", "manager", "gm"], icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8", badge: "crmCount" },
  { id: "desking", label: "Sales & Desking", roles: ["rep", "manager", "gm"], icon: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" },
  { id: "inventory", label: "Inventory", roles: ["rep", "manager", "gm"], icon: "M3 9l1-5h16l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6" },
  { id: "reports", label: "Reports", roles: ["manager", "gm"], icon: "M3 3v18h18M7 16l4-5 3 3 5-7" },
  { id: "security", label: "Security & Audit", roles: ["gm"], icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
];

export type Customer = {
  id: number; name: string; stage: string; source: string; owner: string;
  vehicle: string; phone: string; email: string; last: string; score: number;
  value: number; lat: string; trade: string; cred: string;
};
export const CUSTOMERS: Customer[] = [
  { id: 1, name: "Angela Foster", stage: "Negotiation", source: "Website", owner: "Marcus Hill", vehicle: "2024 Ford F-150 Lariat", phone: "(260) 555-0148", email: "a.foster@example.com", last: "2h ago", score: 92, value: 58400, lat: "Hot", trade: "2019 RAM 1500", cred: "Tier 1" },
  { id: 2, name: "David Nguyen", stage: "Appointment", source: "Cars.com", owner: "Marcus Hill", vehicle: "2024 Ford Explorer ST", phone: "(260) 555-0173", email: "d.nguyen@example.com", last: "Today 9:15a", score: 78, value: 51200, lat: "Warm", trade: "None", cred: "Tier 1" },
  { id: 3, name: "Priya Menon", stage: "Desking", source: "Referral", owner: "Marcus Hill", vehicle: "2023 Ford Bronco Outer Banks", phone: "(260) 555-0192", email: "p.menon@example.com", last: "Yesterday", score: 85, value: 46900, lat: "Hot", trade: "2017 CR-V", cred: "Tier 2" },
  { id: 4, name: "Robert Klein", stage: "New Lead", source: "AutoTrader", owner: "Dana Reyes", vehicle: "2024 Ford Maverick XLT", phone: "(260) 555-0210", email: "r.klein@example.com", last: "15m ago", score: 64, value: 34800, lat: "Warm", trade: "2014 Focus", cred: "Tier 3" },
  { id: 5, name: "Sofia Marquez", stage: "Negotiation", source: "Walk-in", owner: "Jordan Blake", vehicle: "2024 Ford Mustang GT", phone: "(260) 555-0231", email: "s.marquez@example.com", last: "1h ago", score: 88, value: 62300, lat: "Hot", trade: "2018 Civic Si", cred: "Tier 1" },
  { id: 6, name: "Henry Adeyemi", stage: "Follow-up", source: "Service drive", owner: "Jordan Blake", vehicle: "2023 Ford Escape Titanium", phone: "(260) 555-0256", email: "h.adeyemi@example.com", last: "3d ago", score: 51, value: 33500, lat: "Cold", trade: "2015 Escape", cred: "Tier 2" },
  { id: 7, name: "Megan OBrien", stage: "New Lead", source: "Website", owner: "Dana Reyes", vehicle: "2024 Ford F-250 XLT", phone: "(260) 555-0277", email: "m.obrien@example.com", last: "40m ago", score: 71, value: 67900, lat: "Warm", trade: "2016 Sierra", cred: "Tier 1" },
  { id: 8, name: "Carlos Rivera", stage: "Appointment", source: "Facebook", owner: "Marcus Hill", vehicle: "2023 Ford Edge SEL", phone: "(260) 555-0299", email: "c.rivera@example.com", last: "Today 11:30a", score: 69, value: 39200, lat: "Warm", trade: "None", cred: "Tier 2" },
];

export type Vehicle = { stock: string; yr: number; make: string; model: string; trim: string; vin: string; price: number; days: number; status: string; miles: number; color: string };
export const INV: Vehicle[] = [
  { stock: "F4821", yr: 2024, make: "Ford", model: "F-150 Lariat", trim: "4x4 SuperCrew", vin: "1FTFW1E***A21", price: 58400, days: 12, status: "Available", miles: 8, color: "#1E3A5F" },
  { stock: "F4806", yr: 2024, make: "Ford", model: "Explorer ST", trim: "AWD", vin: "1FM5K8GC***B47", price: 51200, days: 34, status: "On Hold", miles: 11, color: "#3B2F5E" },
  { stock: "F4790", yr: 2023, make: "Ford", model: "Bronco", trim: "Outer Banks", vin: "1FMDE5BH***C09", price: 46900, days: 58, status: "Available", miles: 9, color: "#2E5339" },
  { stock: "F4774", yr: 2024, make: "Ford", model: "Mustang GT", trim: "Premium", vin: "1FA6P8CF***D88", price: 62300, days: 21, status: "Available", miles: 6, color: "#5A1E1E" },
  { stock: "F4759", yr: 2024, make: "Ford", model: "Maverick XLT", trim: "Hybrid", vin: "3FTTW8E3***E12", price: 34800, days: 5, status: "Available", miles: 14, color: "#2A4747" },
  { stock: "F4742", yr: 2023, make: "Ford", model: "Escape Titanium", trim: "AWD", vin: "1FMCU9J9***F33", price: 33500, days: 73, status: "Aged", miles: 18, color: "#4A3B22" },
];

export type AuditRow = { who: string; role: string; act: string; tgt: string; ip: string; t: string; risk: string };
export const AUDIT: AuditRow[] = [
  { who: "Pat Olsen", role: "GM", act: "Viewed deal margin report", tgt: "Store rollup · Fort Wayne Ford", ip: "10.4.12.8", t: "10:42:11", risk: "Info" },
  { who: "Dana Reyes", role: "Mgr", act: "Approved desk worksheet", tgt: "Deal #D-2291 (P. Menon)", ip: "10.4.12.41", t: "10:31:55", risk: "Info" },
  { who: "Marcus Hill", role: "Sales", act: "Exported customer list (8 records)", tgt: "CRM · My pipeline", ip: "10.4.12.77", t: "10:18:03", risk: "Review" },
  { who: "system", role: "svc", act: "MFA challenge satisfied", tgt: "m.hill@summitautogroup.com", ip: "—", t: "09:55:20", risk: "Info" },
  { who: "Jordan Blake", role: "Sales", act: "Edited customer contact info", tgt: "S. Marquez", ip: "10.4.12.63", t: "09:47:39", risk: "Info" },
  { who: "system", role: "svc", act: "Blocked sign-in (impossible travel)", tgt: "legacy DMS connector", ip: "45.* (geo: NG)", t: "02:14:08", risk: "Blocked" },
];

// ---- helpers ----
const COLORS = ["#4F46E5", "#0E9F6E", "#E5742B", "#1E5AA8", "#9333EA", "#0891B2", "#B45309", "#BE185D"];
export const colorFor = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return COLORS[h % COLORS.length];
};
export const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
export const money = (n: number) => "$" + n.toLocaleString("en-US");

export const stagePill = (s: string) => (({ "New Lead": "mut", Appointment: "info", "Follow-up": "warn", Negotiation: "warn", Desking: "good" } as Record<string, string>)[s] || "mut");
export const latPill = (l: string) => (({ Hot: "bad", Warm: "warn", Cold: "mut" } as Record<string, string>)[l] || "mut");
export const invStatusPill = (s: string) => (({ Available: "good", "On Hold": "info", Aged: "bad" } as Record<string, string>)[s] || "mut");
export const riskPill = (r: string) => (({ Info: "mut", Review: "warn", Blocked: "bad" } as Record<string, string>)[r] || "mut");

export const todayStr = () => new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

export const KIC: Record<string, string> = {
  people: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  cal: "M3 9h18M7 3v3M17 3v3M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM14 2v6h6",
  car: "M3 9l1-5h16l1 5M4 9v11h16V9M4 9h16",
  cash: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  chart: "M3 3v18h18M7 16l4-5 3 3 5-7",
};
