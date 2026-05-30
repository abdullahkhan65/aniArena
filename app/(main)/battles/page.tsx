import Link from "next/link";
import { Swords, Clock, Users } from "lucide-react";

const BATTLES = [
  { id: "1", type: "CHARACTER", sideA: "Gojo Satoru",    sideB: "Madara Uchiha",   vA: 14823, vB: 11204, endsIn: "9h 42m",  featured: true,  initA: "GS", initB: "MU" },
  { id: "2", type: "CHARACTER", sideA: "Naruto Uzumaki", sideB: "Ichigo Kurosaki", vA: 8421,  vB: 7612,  endsIn: "1d 4h",   featured: false, initA: "NU", initB: "IK" },
  { id: "3", type: "CHARACTER", sideA: "Monkey D. Luffy",sideB: "Son Goku",        vA: 6003,  vB: 9447,  endsIn: "2d 12h",  featured: false, initA: "ML", initB: "SG" },
  { id: "4", type: "ANIME",     sideA: "One Piece",      sideB: "Attack on Titan", vA: 5122,  vB: 6889,  endsIn: "3d 6h",   featured: false, initA: "OP", initB: "AO" },
  { id: "5", type: "CHARACTER", sideA: "Vegeta",         sideB: "Sasuke Uchiha",   vA: 4211,  vB: 5830,  endsIn: "4d 2h",   featured: false, initA: "VE", initB: "SU" },
  { id: "6", type: "ANIME",     sideA: "Death Note",     sideB: "Code Geass",      vA: 9100,  vB: 7830,  endsIn: "5d 14h",  featured: false, initA: "DN", initB: "CG" },
];

const TABS = ["All", "Characters", "Anime", "Ending Soon"];

function pct(a: number, b: number) { return Math.round((a / (a + b)) * 100); }

const WRAP = { maxWidth: "860px", margin: "0 auto", padding: "40px 20px" };

export default function BattlesPage() {
  const featured = BATTLES.find(b => b.featured)!;
  const regular  = BATTLES.filter(b => !b.featured);

  return (
    <div style={WRAP}>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
          <Swords size={26} color="#7c3aed" />
          <h1 className="heading-xl" style={{ fontSize: "32px", color: "white" }}>Battle Arena</h1>
        </div>
        <p style={{ color: "#64748b", fontSize: "14px" }}>Vote. Argue. Decide who really wins. Your voice shapes the outcome.</p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "28px", overflowX: "auto" }}>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            style={{
              padding: "6px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 600,
              whiteSpace: "nowrap", cursor: "pointer", border: "none",
              background: i === 0 ? "#7c3aed" : "rgba(255,255,255,0.05)",
              color: i === 0 ? "white" : "#64748b",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Featured battle */}
      <div style={{ marginBottom: "28px" }}>
        <p style={{ fontSize: "11px", fontWeight: 700, color: "#f97316", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="live-dot" /> Featured Today
        </p>
        <Link href={`/battles/${featured.id}`} style={{ textDecoration: "none", display: "block" }}>
          <div className="battle-card" style={{ padding: "28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 56px 1fr", gap: "16px", marginBottom: "20px", alignItems: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div className="float" style={{ width: "72px", height: "72px", borderRadius: "16px", background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontWeight: 800, fontSize: "20px", color: "white" }}>
                  {featured.initA}
                </div>
                <p className="font-display" style={{ fontWeight: 700, color: "white", marginBottom: "4px" }}>{featured.sideA}</p>
                <p style={{ fontSize: "13px", color: "#a78bfa" }}>{featured.vA.toLocaleString()} votes</p>
              </div>
              <div className="vs-orb"><span>VS</span></div>
              <div style={{ textAlign: "center" }}>
                <div className="float" style={{ width: "72px", height: "72px", borderRadius: "16px", background: "rgba(249,115,22,0.2)", border: "1px solid rgba(249,115,22,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontWeight: 800, fontSize: "20px", color: "white", animationDelay: "1.5s" }}>
                  {featured.initB}
                </div>
                <p className="font-display" style={{ fontWeight: 700, color: "white", marginBottom: "4px" }}>{featured.sideB}</p>
                <p style={{ fontSize: "13px", color: "#fb923c" }}>{featured.vB.toLocaleString()} votes</p>
              </div>
            </div>
            <div className="health-bar" style={{ marginBottom: "8px" }}>
              <div className="health-bar-inner">
                <div className="health-bar-a" style={{ width: `${pct(featured.vA, featured.vB)}%` }} />
                <div className="health-bar-b" />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ fontWeight: 700, color: "#8b5cf6" }}>{pct(featured.vA, featured.vB)}%</span>
              <span style={{ color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}><Clock size={11} /> {featured.endsIn} left</span>
              <span style={{ fontWeight: 700, color: "#f97316" }}>{100 - pct(featured.vA, featured.vB)}%</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {regular.map((b) => {
          const pA = pct(b.vA, b.vB);
          const total = b.vA + b.vB;
          return (
            <Link key={b.id} href={`/battles/${b.id}`} style={{ textDecoration: "none" }}>
              <div className="battle-card" style={{ padding: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 8px", borderRadius: "4px", color: b.type === "CHARACTER" ? "#a78bfa" : "#06b6d4", background: b.type === "CHARACTER" ? "rgba(124,58,237,0.15)" : "rgba(6,182,212,0.15)" }}>
                    {b.type === "CHARACTER" ? "Character" : "Anime"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#475569", display: "flex", alignItems: "center", gap: "3px" }}>
                    <Clock size={10} /> {b.endsIn}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 32px 1fr", gap: "8px", alignItems: "center", marginBottom: "16px" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(124,58,237,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontWeight: 700, fontSize: "13px", color: "#a78bfa" }}>{b.initA}</div>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "white", lineHeight: 1.2 }}>{b.sideA}</p>
                  </div>
                  <div style={{ textAlign: "center", fontSize: "11px", fontWeight: 900, color: "#475569" }}>VS</div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(249,115,22,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontWeight: 700, fontSize: "13px", color: "#fb923c" }}>{b.initB}</div>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "white", lineHeight: 1.2 }}>{b.sideB}</p>
                  </div>
                </div>

                <div style={{ height: "5px", borderRadius: "3px", overflow: "hidden", background: "rgba(255,255,255,0.06)", display: "flex", marginBottom: "6px" }}>
                  <div style={{ width: `${pA}%`, background: "#7c3aed" }} />
                  <div style={{ flex: 1, background: "#f97316" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
                  <span style={{ color: "#a78bfa", fontWeight: 700 }}>{pA}%</span>
                  <span style={{ color: "#475569", display: "flex", alignItems: "center", gap: "3px" }}><Users size={9} /> {total.toLocaleString()}</span>
                  <span style={{ color: "#f97316", fontWeight: 700 }}>{100 - pA}%</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
