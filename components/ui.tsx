import { colorFor, initials } from "@/lib/data";

export function Icon({ d, size = 18, stroke = 2, className }: { d: string; size?: number; stroke?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}>
      {d.split("|").map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}

export function Pill({ tone = "mut", children }: { tone?: string; children: React.ReactNode }) {
  return <span className={`pill ${tone}`}><span className="pd" />{children}</span>;
}

export function Avatar({ name, className = "av-sm" }: { name: string; className?: string }) {
  const sys = name === "system";
  return (
    <span className={className} style={{ background: sys ? "#9AA1B0" : colorFor(name), fontSize: className === "av-sm" ? "11.5px" : undefined }}>
      {sys ? "SYS" : initials(name)}
    </span>
  );
}

export function PageHead({ title, sub, actions }: { title: React.ReactNode; sub: string; actions?: React.ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <div className="page-title">{title}</div>
        <div className="page-sub">{sub}</div>
      </div>
      <div className="ph-actions">{actions}</div>
    </div>
  );
}

type Bar = { x: string; v: number; v2?: number };
export function BarChart({ data, legend }: { data: Bar[]; legend?: [string, string] }) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <>
      <div className="chart-wrap">
        {data.map((d) => {
          const h = Math.round((d.v / max) * 100);
          const h2 = d.v2 != null ? Math.round((d.v2 / max) * 100) : 0;
          return (
            <div className="bar-col" key={d.x}>
              {d.v2 != null ? (
                <div style={{ display: "flex", gap: 4, alignItems: "flex-end", width: "80%", height: "100%", justifyContent: "center" }}>
                  <div className="bar" style={{ height: `${h}%`, width: "42%" }} />
                  <div className="bar ghost" style={{ height: `${h2}%`, width: "42%" }} />
                </div>
              ) : (
                <div className="bar" style={{ height: `${h}%` }} />
              )}
              <div className="bar-x">{d.x}</div>
            </div>
          );
        })}
      </div>
      {legend && (
        <div className="legend">
          <span><i style={{ background: "var(--accent)" }} />{legend[0]}</span>
          <span><i style={{ background: "var(--panel2)" }} />{legend[1]}</span>
        </div>
      )}
    </>
  );
}

export function carSVG() {
  return (
    <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
      <path d="M14 44c0-2 2-3 4-3h84c2 0 4 1 4 3v3a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2v-3z" fill="rgba(255,255,255,.16)" />
      <path d="M24 41l8-15c1-2 3-3 5-3h36c2 0 4 1 5 3l8 15" stroke="rgba(255,255,255,.85)" strokeWidth="2.4" fill="none" />
      <path d="M34 26h44l5 15H29l5-15z" fill="rgba(255,255,255,.12)" />
      <circle cx="38" cy="49" r="7" fill="#11131f" /><circle cx="38" cy="49" r="3" fill="rgba(255,255,255,.6)" />
      <circle cx="82" cy="49" r="7" fill="#11131f" /><circle cx="82" cy="49" r="3" fill="rgba(255,255,255,.6)" />
    </svg>
  );
}
