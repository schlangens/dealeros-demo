"use client";

import { useEffect, useRef, useState } from "react";
import { DealerProvider, useDealer } from "@/lib/store";
import { INV, NAV, ROLES, ROOFTOPS, colorFor, initials, money, type RoleKey } from "@/lib/data";
import { Icon } from "./ui";
import { Dashboard, Crm, Customer360, Desking, Inventory, Reports, Security } from "./views";

/* ---------- concept banner ---------- */
function Banner() {
  return (
    <div className="concept">
      <b>Dealer OS — Phase 1 concept demo.</b><span className="dot">•</span>
      Illustrative product walkthrough built for an Upwork proposal. Mock data only — no real customer or vehicle records.
    </div>
  );
}

/* ---------- login ---------- */
function Login() {
  const { login } = useDealer();
  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-left">
          <div className="brand"><span className="logo">DO</span> Dealer OS</div>
          <div className="login-h">The operating system for the modern dealership.</div>
          <div className="login-sub">CRM, sales workflow, desking, inventory, reporting, and an embedded AI assistant — one platform across every rooftop.</div>
          <button className="sso-btn" onClick={() => login("gm")}>
            <span className="ms-tile"><i /><i /><i /><i /></span>
            Sign in with Microsoft Entra ID
          </button>
          <div className="or">single sign-on • MFA enforced</div>
          <div className="field"><label>Work email</label><input defaultValue="you@summitautogroup.com" /></div>
          <div className="field"><label>Password</label><input type="password" defaultValue="••••••••••" /></div>
          <button className="sso-btn" style={{ fontWeight: 650 }} onClick={() => login("gm")}>Continue</button>
          <div className="login-foot"><span className="secure-pill">🔒 SOC 2-aligned · encrypted in transit &amp; at rest</span></div>
        </div>
        <div className="login-right">
          <div className="role-pick-h">Demo sign-in</div>
          <div className="role-pick-sub">Real deployments authenticate through your Microsoft Entra ID tenant. For this walkthrough, pick a role to preview what that user sees — access is enforced per role.</div>
          <div>
            {(Object.entries(ROLES) as [RoleKey, typeof ROLES.gm][]).map(([k, r]) => (
              <button className="role-card" key={k} onClick={() => login(k)}>
                <span className="role-av" style={{ background: colorFor(r.name) }}>{initials(r.name)}</span>
                <span><span className="role-name">{r.name}</span><span className="role-meta">{r.title} · {k === "gm" ? "full access + admin" : k === "manager" ? "team scope" : "own pipeline"}</span></span>
                <span className="role-arrow">→</span>
              </button>
            ))}
          </div>
          <div className="secure-pill" style={{ marginTop: 6 }}>Role-based access control · every action audit-logged</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- rooftop switcher ---------- */
function Rooftop() {
  const { role, rooftop, setRooftop } = useDealer();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);
  const opts = role === "gm" ? ["All Rooftops", ...ROOFTOPS] : ROOFTOPS;
  return (
    <div className="rooftop" ref={ref} onClick={() => setOpen((v) => !v)}>
      <Icon className="store-ic" d="M3 9l1-5h16l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6" size={16} />
      <span>{rooftop}</span>
      <Icon d="M6 9l6 6 6-6" size={14} stroke={2.2} />
      <div className={`roof-menu ${open ? "open" : ""}`}>
        {opts.map((r) => (
          <div key={r} className={`roof-opt ${r === "All Rooftops" ? "all" : ""} ${rooftop === r ? "sel" : ""}`}
            onClick={(e) => { e.stopPropagation(); setRooftop(r); setOpen(false); }}>
            <span className="ck" /> {r}{r === "All Rooftops" && <span className="muted" style={{ fontSize: 11 }}> · group rollup</span>}<span className="chk">✓</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- global search (universal search) ---------- */
function GlobalSearch() {
  const { visibleCustomers, openCustomer, go } = useDealer();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const away = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); inputRef.current?.focus(); setOpen(true); }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", away); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", away); document.removeEventListener("keydown", key); };
  }, []);
  const ql = q.trim().toLowerCase();
  const custs = ql ? visibleCustomers().filter((c) => (c.name + " " + c.vehicle + " " + c.source + " " + c.stage).toLowerCase().includes(ql)).slice(0, 5) : [];
  const veh = ql ? INV.filter((v) => (v.yr + " " + v.make + " " + v.model + " " + v.trim + " " + v.stock + " " + v.vin).toLowerCase().includes(ql)).slice(0, 4) : [];
  const choose = (fn: () => void) => { fn(); setQ(""); setOpen(false); };
  return (
    <div className="search" ref={ref}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
      <input ref={inputRef} value={q} placeholder="Search customers, deals, VIN, stock #…"
        onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} />
      <span className="kbd">⌘K</span>
      {open && q.trim() && (
        <div className="search-menu">
          {custs.length === 0 && veh.length === 0 && <div className="search-empty">No matches for &ldquo;{q}&rdquo;.</div>}
          {custs.length > 0 && <div className="search-sec">Customers</div>}
          {custs.map((c) => (
            <div className="search-res" key={"c" + c.id} onClick={() => choose(() => openCustomer(c.id))}>
              <span className="av-sm" style={{ background: colorFor(c.name) }}>{initials(c.name)}</span>
              <div style={{ flex: 1 }}><div className="strong">{c.name}</div><div className="muted" style={{ fontSize: "11.5px" }}>{c.vehicle} · {c.stage}</div></div>
              <span className="muted" style={{ fontSize: 12 }}>{money(c.value)}</span>
            </div>
          ))}
          {veh.length > 0 && <div className="search-sec">Inventory</div>}
          {veh.map((v) => (
            <div className="search-res" key={"v" + v.stock} onClick={() => choose(() => go("inventory"))}>
              <span className="av-sm" style={{ background: v.color, fontSize: "10px" }}>{v.stock.slice(0, 2)}</span>
              <div style={{ flex: 1 }}><div className="strong">{v.yr} {v.make} {v.model}</div><div className="muted" style={{ fontSize: "11.5px" }}>{v.trim} · Stock {v.stock}</div></div>
              <span className="muted" style={{ fontSize: 12 }}>{money(v.price)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- user menu (sign out / switch role) ---------- */
function Me() {
  const { role, signOut } = useDealer();
  const r = ROLES[role];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);
  return (
    <div className="me-wrap" ref={ref}>
      <button className="me" onClick={() => setOpen((v) => !v)}>
        <div className="me-av" style={{ background: colorFor(r.name) }}>{initials(r.name)}</div>
        <div style={{ textAlign: "left" }}><div className="me-name">{r.name}</div><div className="me-role">{r.title}</div></div>
        <Icon className="caret" d="M6 9l6 6 6-6" size={13} stroke={2.2} />
      </button>
      <div className={`me-menu ${open ? "open" : ""}`}>
        <div className="me-menu-head"><div className="me-name">{r.name}</div><div className="me-role">{r.title} · Summit Auto Group</div></div>
        <button className="me-menu-item" onClick={() => { setOpen(false); signOut(); }}>
          <Icon className="ic" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" size={16} />
          Sign out / switch role
        </button>
      </div>
    </div>
  );
}

/* ---------- AI drawer ---------- */
function AiDrawer() {
  const { aiOpen, aiThread, closeAI, setAiThread } = useDealer();
  const threads: Record<string, React.ReactNode> = {
    default: (
      <div className="msg ai"><div className="bub">Morning. Here&apos;s where things stand right now:<ul><li><b>3 deals</b> in desking — Deal #D-2291 (P. Menon) is waiting on manager approval.</li><li><b>2 hot leads</b> idle &gt;24h: R. Klein, H. Adeyemi.</li><li>Today&apos;s pace is <b>+38%</b> vs the same day last week.</li></ul>Want me to draft follow-ups for the idle leads?</div><div className="ai-cite"><Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={12} />Grounded in CRM + desking · this rooftop</div></div>
    ),
    customer: (
      <div className="msg ai"><div className="bub"><b>Angela Foster</b> is a strong close. Test drive done, trade appraised ($24,800 ACV), payment quoted. Equity covers her gap, so a <b>$0-down, 72mo</b> pencil lands near her stated budget. Risk: she&apos;s also shopping a competing F-150 listing. Recommend desking <b>today</b>.</div><div className="ai-cite"><Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={12} />Grounded in customer #1 timeline</div></div>
    ),
    stuck: (
      <>
        <div className="msg user"><div className="bub">Which deals are stuck in desking?</div></div>
        <div className="msg ai"><div className="bub"><b>2 deals</b> are stalled:<ul><li><b>#D-2291 · P. Menon</b> — 19h awaiting manager approval (Tier 2). A 75mo term clears Tier 1 auto-approval.</li><li><b>#D-2284 · C. Rivera</b> — missing income verification for F&amp;I.</li></ul>I can notify D. Reyes about #D-2291. Proceed?</div><div className="ai-cite"><Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={12} />Grounded in desking queue · Fort Wayne Ford</div></div>
      </>
    ),
  };
  const suggests: [string, string][] = [["Which deals are stuck?", "stuck"], ["Draft a follow-up to R. Klein", "default"], ["Summarize today’s numbers", "default"], ["Aged inventory to discount", "default"]];
  return (
    <>
      <div className={`scrim ${aiOpen ? "on" : ""}`} onClick={closeAI} />
      <div className={`drawer ${aiOpen ? "on" : ""}`}>
        <div className="dr-head">
          <div className="dr-logo"><Icon d="M12 3v3M12 18v3M3 12h3M18 12h3" size={17} /></div>
          <div><div className="dr-title">Dealer OS Assistant</div><div className="dr-sub">Grounded in this rooftop&apos;s live data</div></div>
          <button className="dr-x" onClick={closeAI}>✕</button>
        </div>
        <div className="dr-body">{threads[aiThread] || threads.default}</div>
        <div className="dr-foot">
          <div className="suggest">{suggests.map(([s, t]) => <button className="sg" key={s} onClick={() => setAiThread(t)}>{s}</button>)}</div>
          <div className="ai-input"><input placeholder="Ask about a customer, deal, or your numbers…" /><button className="ai-send"><Icon d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" size={15} /></button></div>
        </div>
      </div>
    </>
  );
}

/* ---------- app shell ---------- */
const VIEWS = { dashboard: Dashboard, crm: Crm, customer: Customer360, desking: Desking, inventory: Inventory, reports: Reports, security: Security };

function Shell() {
  const { role, view, go, openAI, visibleCustomers } = useDealer();
  const items = NAV.filter((n) => n.roles.includes(role));
  // RBAC guard: never render a view the role can't access
  const allowed = NAV.find((n) => n.id === view);
  const safeView = view === "customer" || !allowed || allowed.roles.includes(role) ? view : "dashboard";
  const ActiveView = VIEWS[safeView as keyof typeof VIEWS] || Dashboard;

  return (
    <div className="app on">
      <aside className="side">
        <div className="brand"><span className="logo">DO</span> Dealer OS</div>
        <nav>
          <div className="nav-sec">Workspace</div>
          {items.map((n) => (
            <div key={n.id} className={`nav-item ${view === n.id ? "active" : ""}`} onClick={() => go(n.id as never)}>
              <Icon className="ic" d={n.icon} />
              <span>{n.label}</span>
              {n.badge === "crmCount" && <span className="nav-badge">{visibleCustomers().length}</span>}
            </div>
          ))}
        </nav>
        <div className="side-foot">
          <div className="sf-h">Security posture</div>
          <div style={{ marginTop: 8 }} className="row"><span className="pill good"><span className="pd" />All controls green</span></div>
          <div className="muted" style={{ fontSize: "11.5px", marginTop: 8 }}>MFA enforced · 0 open risks · audit log streaming</div>
        </div>
      </aside>
      <div className="main">
        <div className="topbar">
          <Rooftop />
          <GlobalSearch />
          <div className="top-right">
            <button className="ai-btn" onClick={() => openAI(view === "customer" ? "customer" : "default")}>
              <Icon d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" size={15} />
              Ask Dealer OS
            </button>
            <button className="icon-btn"><Icon d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" size={17} /><span className="dot-badge" /></button>
            <Me />
          </div>
        </div>
        <div className="content"><ActiveView /></div>
      </div>
    </div>
  );
}

/* ---------- root ---------- */
function Root() {
  const { loggedIn } = useDealer();
  return (
    <>
      <Banner />
      {loggedIn ? <Shell /> : <Login />}
      <AiDrawer />
    </>
  );
}

export function DealerApp() {
  return <DealerProvider><Root /></DealerProvider>;
}
