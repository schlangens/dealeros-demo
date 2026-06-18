"use client";

import { useDealer } from "@/lib/store";
import {
  AUDIT, CUSTOMERS, INV, KIC, ROLES, colorFor, initials, invStatusPill,
  latPill, money, riskPill, stagePill, todayStr,
} from "@/lib/data";
import { Avatar, BarChart, Icon, PageHead, Pill, carSVG } from "./ui";

/* ===================== DASHBOARD ===================== */
export function Dashboard() {
  const { role, rooftop, scopeLabel, go, openAI } = useDealer();
  const r = ROLES[role];
  const multi = role === "gm" && rooftop === "All Rooftops";

  const kpis =
    role === "rep" ? [
      { l: "My open leads", v: "14", d: "+3 today", up: true, ic: "people" },
      { l: "Appointments set", v: "5", d: "2 today", up: true, ic: "cal" },
      { l: "Deals in desking", v: "3", d: "1 awaiting approval", up: true, ic: "doc" },
      { l: "Units sold MTD", v: "9", d: "+2 vs last mo", up: true, ic: "car" },
    ] : role === "manager" ? [
      { l: "Team open leads", v: "62", d: "+11 today", up: true, ic: "people" },
      { l: "Appointments today", v: "18", d: "76% show rate", up: true, ic: "cal" },
      { l: "Deals in desking", v: "12", d: "4 need approval", up: false, ic: "doc" },
      { l: "Team units MTD", v: "41", d: "+6 vs last mo", up: true, ic: "car" },
    ] : [
      { l: multi ? "Group units MTD" : "Units sold MTD", v: multi ? "127" : "48", d: multi ? "+14% YoY" : "+9% vs last mo", up: true, ic: "car" },
      { l: "Front+back gross", v: multi ? "$641K" : "$238K", d: "+" + (multi ? "$72K" : "$21K") + " MoM", up: true, ic: "cash" },
      { l: "Avg gross / unit", v: multi ? "$5,047" : "$4,958", d: "+$214 MoM", up: true, ic: "chart" },
      { l: "Inventory on lot", v: multi ? "412" : "138", d: "18 aged >60d", up: false, ic: "car" },
    ];

  const chartData = [
    { x: "Mon", v: 6, v2: 5 }, { x: "Tue", v: 9, v2: 7 }, { x: "Wed", v: 7, v2: 8 },
    { x: "Thu", v: 11, v2: 8 }, { x: "Fri", v: 14, v2: 10 }, { x: "Sat", v: 18, v2: 13 }, { x: "Sun", v: 8, v2: 6 },
  ];
  const feedIc: Record<string, [string, string]> = { good: ["var(--good-bg)", "var(--good)"], info: ["var(--info-bg)", "var(--info)"], warn: ["var(--warn-bg)", "var(--warn)"], accent: ["var(--panel2)", "var(--accent)"] };
  const feed = [
    { ic: "good", t: "Deal delivered", m: "Sofia Marquez · 2024 Mustang GT · $4,910 gross", time: "14m ago" },
    { ic: "info", t: "New web lead assigned", m: "Megan O’Brien · F-250 XLT · source: Website", time: "40m ago" },
    { ic: "warn", t: "Desk approval requested", m: "Priya Menon · Deal #D-2291 · Tier 2 finance", time: "1h ago" },
    { ic: "accent", t: "AI follow-up drafted", m: "Henry Adeyemi · re-engage cold lead (3d)", time: "2h ago" },
    { ic: "good", t: "Trade appraisal completed", m: "Angela Foster · 2019 RAM 1500 · ACV $24,800", time: "3h ago" },
  ];

  return (
    <>
      <PageHead
        title={"Good morning, " + r.name.split(" ")[0] + "."}
        sub={scopeLabel() + " · " + todayStr()}
        actions={role !== "rep" ? (
          <><button className="btn" onClick={() => openAI()}>Ask Dealer OS</button><button className="btn primary" onClick={() => go("desking")}>Open desking</button></>
        ) : <button className="btn primary" onClick={() => go("crm")}>My pipeline</button>}
      />
      <div className="grid kpis" style={{ marginBottom: 16 }}>
        {kpis.map((k) => (
          <div className="card kpi" key={k.l}>
            <div className="ic-wrap"><Icon d={KIC[k.ic]} size={16} /></div>
            <div className="lbl">{k.l}</div>
            <div className="val">{k.v}</div>
            <div className={`delta ${k.up ? "up" : "down"}`}>{k.up ? "▲" : "▼"} {k.d}</div>
          </div>
        ))}
      </div>
      <div className="grid two-col">
        <div className="card">
          <div className="card-h"><h3>{role === "rep" ? "My sales activity" : "Sales pace"}</h3><span className="sub">units · this week</span><span className="right pill good"><span className="pd" />on track</span></div>
          <div className="card-b"><BarChart data={chartData} legend={["This week", "Last week"]} /></div>
        </div>
        <div className="card">
          <div className="card-h"><h3>Activity</h3><span className="right muted" style={{ cursor: "pointer" }}>View all</span></div>
          <div className="card-b" style={{ paddingTop: 6 }}>
            {feed.map((f) => (
              <div className="feed-item" key={f.t}>
                <div className="feed-ic" style={{ background: feedIc[f.ic][0], color: feedIc[f.ic][1] }}><Icon d="M5 13l4 4L19 7" size={15} stroke={2.2} /></div>
                <div><div className="feed-t">{f.t}</div><div className="feed-m">{f.m}</div></div>
                <div className="feed-time">{f.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ===================== CRM ===================== */
export function Crm() {
  const { role, scopeLabel, visibleCustomers, openCustomer } = useDealer();
  const list = visibleCustomers();
  return (
    <>
      <PageHead title="CRM" sub={scopeLabel() + " · " + list.length + " active customers"} actions={<><button className="btn">Import leads</button><button className="btn primary">+ New customer</button></>} />
      <div className="filters"><span className="chip on">All</span><span className="chip">Hot</span><span className="chip">Appointments</span><span className="chip">In desking</span><span className="chip">Unworked &gt;24h</span></div>
      <div className="card">
        <div className="card-h"><h3>Pipeline</h3><span className="sub">click a customer for the 360° view</span><span className="right muted">Sorted by AI lead score</span></div>
        <table>
          <thead><tr><th>Customer</th><th>Stage</th><th>Interest</th><th>Owner</th><th>Temp</th><th>Deal value</th><th>Score</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr className="click" key={c.id} onClick={() => openCustomer(c.id)}>
                <td><div className="cell-name"><Avatar name={c.name} /><div><div className="strong">{c.name}</div><div className="muted" style={{ fontSize: "11.5px" }}>{c.source} · {c.last}</div></div></div></td>
                <td><Pill tone={stagePill(c.stage)}>{c.stage}</Pill></td>
                <td>{c.vehicle}</td>
                <td>{role === "rep" ? <span className="muted">You</span> : c.owner}</td>
                <td><Pill tone={latPill(c.lat)}>{c.lat}</Pill></td>
                <td className="strong">{money(c.value)}</td>
                <td><div className="row" style={{ gap: 7 }}><div style={{ flex: 1, height: 6, background: "var(--panel)", borderRadius: 4, overflow: "hidden", minWidth: 54 }}><div style={{ height: "100%", width: `${c.score}%`, background: c.score > 80 ? "var(--good)" : c.score > 65 ? "var(--accent)" : "var(--warn)" }} /></div><span className="muted" style={{ fontSize: 12 }}>{c.score}</span></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ===================== CUSTOMER 360 ===================== */
export function Customer360() {
  const { customer, go, openAI } = useDealer();
  const c = CUSTOMERS.find((x) => x.id === customer);
  if (!c) return <Crm />;
  const kv: [string, string][] = [["Phone", c.phone], ["Email", c.email], ["Lead source", c.source], ["Owner", c.owner], ["Credit tier", c.cred], ["Trade-in", c.trade], ["Stage", c.stage]];
  const tl: [string, string, string, string][] = [
    ["var(--good)", "Test drive completed", "2024 F-150 Lariat · 22 min route", "Today, 10:05a"],
    ["var(--accent)", "Trade appraised", "2019 RAM 1500 · ACV $24,800 · recon $1,200", "Today, 9:40a"],
    ["var(--info)", "Inbound call (4:12)", "Asked about payments on 72mo term", "Yesterday, 4:20p"],
    ["var(--warn)", "Quote sent", "First pencil · $58,400 · est. $812/mo", "Yesterday, 2:00p"],
    ["var(--muted)", "Lead created", "Website form · F-150 inventory page", "Mon, 11:15a"],
  ];
  return (
    <>
      <PageHead
        title={<><span style={{ cursor: "pointer" }} className="muted" onClick={() => go("crm")}>CRM</span>{"  /  " + c.name}</>}
        sub={c.vehicle + " · " + c.stage}
        actions={<><button className="btn" onClick={() => openAI("customer")}>Ask about this customer</button><button className="btn primary" onClick={() => go("desking")}>Start desking</button></>}
      />
      <div className="c360">
        <div>
          <div className="card"><div className="card-b">
            <div className="profile-top"><span className="profile-av" style={{ background: colorFor(c.name) }}>{initials(c.name)}</span>
              <div><div style={{ fontWeight: 700, fontSize: 17 }}>{c.name}</div><div className="row" style={{ gap: 7, marginTop: 5 }}><Pill tone={latPill(c.lat)}>{c.lat} lead</Pill><Pill tone="info">Score {c.score}</Pill></div></div>
            </div>
            <div className="gap" />
            {kv.map(([k, v]) => <div className="kv" key={k}><span className="k">{k}</span><span className="v">{v}</span></div>)}
          </div></div>
          <div className="gap" />
          <div className="card"><div className="card-b">
            <div className="nba"><div className="nba-h"><Icon d="M12 3v3M12 18v3M3 12h3M18 12h3" size={14} />AI next best action</div>
              <div style={{ fontSize: "12.5px" }}>Buying signals are strong (test drive + trade appraised same day). Recommend moving to <b>desking now</b> with a payment-led pencil at 72mo. Trade equity covers the gap — lead with <b>$0 down</b> to close today.</div>
            </div>
          </div></div>
        </div>
        <div className="card">
          <div className="card-h"><h3>Activity timeline</h3><span className="sub">unified across sales, phone, web &amp; service</span></div>
          <div className="card-b"><div className="timeline">
            {tl.map(([col, t, m, time]) => <div className="tl-item" key={t}><span className="tl-dot" style={{ background: col }} /><div className="tl-t">{t}</div><div className="tl-m">{m}</div><div className="tl-time">{time}</div></div>)}
          </div></div>
        </div>
      </div>
    </>
  );
}

/* ===================== DESKING ===================== */
export function Desking() {
  const { role } = useDealer();
  const steps = ["Lead", "Appraisal", "Desk", "F&I", "Delivered"];
  const now = 2;
  const blocked = role === "rep";
  return (
    <>
      <PageHead title="Sales & Desking" sub="Deal #D-2291 · Priya Menon · 2023 Bronco Outer Banks"
        actions={<><button className="btn">Print worksheet</button>{blocked ? <button className="btn" disabled style={{ opacity: 0.55 }}>Request approval</button> : <button className="btn primary">Approve deal</button>}</>} />
      <div className="card" style={{ marginBottom: 16 }}><div className="card-b"><div className="stepper">
        {steps.map((s, i) => <div className={`step ${i < now ? "done" : i === now ? "now" : ""}`} key={s}><div className="sc">{i < now ? "✓" : i + 1}</div><strong>{s}</strong></div>)}
      </div></div></div>
      <div className="grid two-col">
        <div className="card">
          <div className="card-h"><h3>Desk worksheet</h3><span className="sub">four-square</span><span className={`right pill ${blocked ? "warn" : "good"}`}><span className="pd" />{blocked ? "Awaiting manager approval" : "Approved by D. Reyes"}</span></div>
          <div className="card-b" style={{ padding: 0 }}>
            <div className="desk-grid">
              <div className="ds-cell"><div className="dl">Vehicle price</div><div className="dv">$46,900</div><div className="dn">2023 Bronco Outer Banks · Stock F4790</div></div>
              <div className="ds-cell"><div className="dl">Trade allowance</div><div className="dv">$18,400</div><div className="dn">2017 CR-V · payoff $9,150 · equity $9,250</div></div>
              <div className="ds-cell"><div className="dl">Cash down</div><div className="dv">$2,000</div><div className="dn">+ trade equity applied</div></div>
              <div className="ds-cell"><div className="dl">Monthly payment</div><div className="dv" style={{ color: "var(--accent2)" }}>$648<span style={{ fontSize: 13, fontWeight: 600 }}>/mo</span></div><div className="dn">72 mo · 6.9% APR · Tier 2 · tax+fees in</div></div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><h3>Deal summary</h3></div>
          <div className="card-b">
            <div className="kv"><span className="k">Amount financed</span><span className="v">$28,500</span></div>
            <div className="kv"><span className="k">Front gross</span><span className="v">$3,140</span></div>
            <div className="kv"><span className="k">F&amp;I / back gross</span><span className="v">$1,610</span></div>
            <div className="kv"><span className="k">Total gross</span><span className="v" style={{ color: "var(--good)" }}>$4,750</span></div>
            <div className="kv"><span className="k">Lender</span><span className="v">Ford Credit · auto-decisioned</span></div>
            <div className="gap" />
            <div className="nba"><div className="nba-h"><Icon d="M12 3v3M12 18v3" size={14} />AI desk insight</div>
              <div style={{ fontSize: "12.5px" }}>A 75-month term drops payment to <b>$612/mo</b> and clears Tier 1 auto-approval, lifting back gross ~$320. Within customer&apos;s stated <b>$650/mo</b> ceiling.</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ===================== INVENTORY ===================== */
export function Inventory() {
  const { scopeLabel } = useDealer();
  return (
    <>
      <PageHead title="Inventory" sub={scopeLabel() + " · " + INV.length + " shown · 138 total on lot"} actions={<><button className="btn">Grid</button><button className="btn">Map</button><button className="btn primary">+ Add vehicle</button></>} />
      <div className="filters"><span className="chip on">All</span><span className="chip">Trucks</span><span className="chip">SUVs</span><span className="chip">Cars</span><span className="chip">Aged &gt;60d</span><span className="chip">On hold</span></div>
      <div className="inv-grid">
        {INV.map((v) => (
          <div className="card veh" key={v.stock}>
            <div className="photo" style={{ background: v.color }}>
              <span className={`vtag pill ${invStatusPill(v.status)}`} style={{ background: "rgba(255,255,255,.92)" }}><span className="pd" />{v.status}</span>
              {carSVG()}
            </div>
            <div className="vb">
              <div className="vt">{v.yr} {v.make} {v.model}</div>
              <div className="vs">{v.trim} · Stock {v.stock} · VIN …{v.vin.slice(-6)}</div>
              <div className="vrow"><span className="vprice">{money(v.price)}</span><span className="muted">{v.miles} mi</span></div>
              <div className="vrow" style={{ marginTop: 9 }}><Pill tone={v.days > 60 ? "bad" : v.days > 30 ? "warn" : "mut"}>{v.days} days on lot</Pill><span className="muted" style={{ fontSize: 12 }}>{v.days > 60 ? "aging" : "fresh"}</span></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ===================== REPORTS ===================== */
export function Reports() {
  const { scopeLabel } = useDealer();
  const src = [{ x: "Web", v: 38 }, { x: "3rd-party", v: 27 }, { x: "Walk-in", v: 19 }, { x: "Referral", v: 12 }, { x: "Service", v: 9 }, { x: "Social", v: 7 }];
  const aging = [{ x: "0-15", v: 64 }, { x: "16-30", v: 41 }, { x: "31-45", v: 22 }, { x: "46-60", v: 13 }, { x: "60+", v: 18 }];
  const kpis: [string, string, string, boolean][] = [["Closing ratio", "21.4%", "+2.1 pts", true], ["Avg days to close", "6.3", "-0.8 day", true], ["Lead response (avg)", "4m 12s", "-58s", true], ["Inventory turn", "11.2x", "+0.6x", true]];
  return (
    <>
      <PageHead title="Reports" sub={scopeLabel() + " · month to date"} actions={<><button className="btn">Schedule</button><button className="btn primary">Export</button></>} />
      <div className="grid kpis" style={{ marginBottom: 16 }}>
        {kpis.map(([l, v, d, up]) => <div className="card kpi" key={l}><div className="lbl">{l}</div><div className="val">{v}</div><div className={`delta ${up ? "up" : "down"}`}>{up ? "▲" : "▼"} {d}</div></div>)}
      </div>
      <div className="grid two-col">
        <div className="card"><div className="card-h"><h3>Lead source performance</h3><span className="sub">units sold by source</span></div><div className="card-b"><BarChart data={src} /></div></div>
        <div className="card"><div className="card-h"><h3>Inventory aging</h3><span className="sub">units by days on lot</span></div><div className="card-b"><BarChart data={aging} /></div></div>
      </div>
    </>
  );
}

/* ===================== SECURITY & AUDIT ===================== */
export function Security() {
  const { rooftop } = useDealer();
  const tiles: [string, string, string][] = [
    ["Microsoft Entra ID SSO", "Single sign-on across all rooftops", "Connected"],
    ["MFA enforced", "100% of users · 0 exceptions", "Enforced"],
    ["Encryption", "AES-256 at rest · TLS 1.3 in transit", "Active"],
    ["Audit logging", "Immutable · streamed to SIEM", "Streaming"],
  ];
  const perms: string[][] = [
    ["View own pipeline", "✓", "✓", "✓"], ["View team / store data", "", "✓", "✓"], ["Approve desk worksheets", "", "✓", "✓"],
    ["Export customer records", "review", "✓", "✓"], ["Manage users & roles", "", "", "✓"], ["View audit log", "", "", "✓"], ["Edit integration secrets", "", "", "✓"],
  ];
  const cell = (c: string) => c === "✓" ? <span className="yes">●</span> : c === "review" ? <span className="pill warn" style={{ fontSize: 10 }}>review</span> : <span className="no">—</span>;
  return (
    <>
      <PageHead title="Security & Audit" sub={"Admin only · " + rooftop} actions={<span className="pill good" style={{ alignSelf: "center" }}><span className="pd" />Posture: all controls green</span>} />
      <div className="grid sec-cards" style={{ marginBottom: 16 }}>
        {tiles.map(([t, m, s]) => (
          <div className="card sec-tile" key={t}>
            <div className="st-ic"><Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z|M9 12l2 2 4-4" size={17} /></div>
            <div className="st-t">{t}</div><div className="st-m">{m}</div>
            <div className="st-s"><Pill tone="good">{s}</Pill></div>
          </div>
        ))}
      </div>
      <div className="grid two-col">
        <div className="card">
          <div className="card-h"><h3>Audit log</h3><span className="sub">every action, every user — tamper-evident</span><span className="right muted">live</span></div>
          <table>
            <thead><tr><th>User</th><th>Action</th><th>Target</th><th>IP</th><th>Time</th><th>Risk</th></tr></thead>
            <tbody>
              {AUDIT.map((a, i) => (
                <tr key={i}>
                  <td><div className="cell-name"><Avatar name={a.who} /><div><div className="strong">{a.who}</div><div className="muted" style={{ fontSize: 11 }}>{a.role}</div></div></div></td>
                  <td>{a.act}</td><td className="muted">{a.tgt}</td><td className="mono" style={{ fontSize: 12 }}>{a.ip}</td><td className="mono" style={{ fontSize: 12 }}>{a.t}</td><td><Pill tone={riskPill(a.risk)}>{a.risk}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <div className="card-h"><h3>Role-based access</h3><span className="sub">permissions by role</span></div>
          <table className="matrix">
            <thead><tr><th>Permission</th><th>Sales</th><th>Mgr</th><th>GM</th></tr></thead>
            <tbody>{perms.map((p) => <tr key={p[0]}><td>{p[0]}</td>{p.slice(1).map((c, i) => <td key={i}>{cell(c)}</td>)}</tr>)}</tbody>
          </table>
          <div className="card-b" style={{ borderTop: "1px solid var(--line)" }}><div className="muted" style={{ fontSize: 12 }}>Least-privilege by default. Elevation requires a second approver and is written to the audit log. Mapped to NIST CSF 2.0 (PR.AA) &amp; CIS Controls v8.</div></div>
        </div>
      </div>
    </>
  );
}
