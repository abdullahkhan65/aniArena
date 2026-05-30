"use client";
import Link from "next/link";
import { useState } from "react";
import { Clock, Flame, Users, Swords, Zap, Shield, ChevronRight, Trophy } from "lucide-react";

const TODAY = {
  id: "1",
  labelA: "GOJO SATORU",
  labelB: "MADARA UCHIHA",
  seriesA: "Jujutsu Kaisen",
  seriesB: "Naruto Shippuden",
  votesA: 14823,
  votesB: 11204,
  endsIn: "9h 42m",
  initA: "GS",
  initB: "MU",
};

const HOT_BATTLES = [
  { id: "2", a: "Naruto",    b: "Ichigo", vA: 8421, vB: 7612, ca: "#f59e0b", cb: "#06b6d4" },
  { id: "3", a: "Luffy",     b: "Goku",   vA: 6003, vB: 9447, ca: "#f97316", cb: "#ef4444" },
  { id: "4", a: "One Piece", b: "AoT",    vA: 5122, vB: 6889, ca: "#f97316", cb: "#64748b" },
  { id: "5", a: "Vegeta",    b: "Sasuke", vA: 4211, vB: 5830, ca: "#ef4444", cb: "#7c3aed" },
];

const FACTIONS = [
  { name: "One Piece",       emoji: "☠️",  color: "#f97316", members: 4821 },
  { name: "Naruto",          emoji: "🍃",  color: "#f59e0b", members: 6103 },
  { name: "Dragon Ball",     emoji: "⚡",  color: "#ef4444", members: 5718 },
  { name: "Jujutsu Kaisen",  emoji: "👁",  color: "#a855f7", members: 4455 },
  { name: "Demon Slayer",    emoji: "🔥",  color: "#f43f5e", members: 3891 },
  { name: "Bleach",          emoji: "⚔️",  color: "#06b6d4", members: 3294 },
];

const HOT_TAKES = [
  { id: "1", author: "NakamaBro",   text: "One Piece world-building >>>> Game of Thrones. Not even close.", fire: 3421, cringe: 412 },
  { id: "2", author: "Sharingan92", text: "Sasuke had a better arc than Naruto. The side character was the real protagonist.", fire: 2108, cringe: 1567 },
  { id: "3", author: "ZoldyckFan",  text: "Nen is the best power system ever created. Nothing else comes close.", fire: 2540, cringe: 310 },
];

function pct(a: number, b: number) { return Math.round((a / (a + b)) * 100); }
function fmt(n: number) { return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n); }

const WRAP = { maxWidth: "860px", margin: "0 auto", padding: "0 20px" };

export default function HomePage() {
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const [hotVotes, setHotVotes] = useState<Record<string, "fire" | "cringe" | null>>({});

  const vA = TODAY.votesA + (voted === "A" ? 1 : 0);
  const vB = TODAY.votesB + (voted === "B" ? 1 : 0);
  const pA = pct(vA, vB);
  const pB = 100 - pA;

  return (
    <div className="arena-bg" style={{ minHeight: "100vh" }}>

      {/* ═══ HERO — the battle is the page ═══════════════════════════════ */}
      <section style={{ padding: "36px 0 24px", position: "relative", overflow: "hidden" }}>
        {/* Soft glow blobs */}
        <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "400px", height: "400px", background: "rgba(124,58,237,0.07)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", background: "rgba(249,115,22,0.07)", borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none" }} />

        <div style={WRAP}>
          {/* Label row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div className="live-dot" />
              <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Today&apos;s Showdown
              </span>
            </div>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#f97316", display: "flex", alignItems: "center", gap: "5px" }}>
              <Clock size={12} /> {TODAY.endsIn} remaining
            </span>
          </div>

          {/* ─── Fighter grid: guaranteed 50/50 with CSS Grid ─── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", gap: "12px", marginBottom: "16px" }}>

            {/* Side A */}
            <button
              onClick={() => setVoted(v => v === "A" ? null : "A")}
              style={{
                background: voted === "A" ? "rgba(124,58,237,0.2)" : "rgba(124,58,237,0.08)",
                border: `2px solid ${voted === "A" ? "#7c3aed" : "rgba(124,58,237,0.35)"}`,
                borderRadius: "16px",
                padding: "24px 20px",
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s ease",
                minWidth: 0,
              }}
            >
              <div style={{ marginBottom: "16px" }}>
                <div
                  className="float"
                  style={{
                    width: "64px", height: "64px", borderRadius: "14px",
                    background: "rgba(124,58,237,0.3)", border: "1px solid rgba(124,58,237,0.5)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-display, 'Barlow Condensed', Impact, sans-serif)",
                    fontWeight: 800, fontSize: "20px", color: "white",
                  }}
                >
                  {TODAY.initA}
                </div>
              </div>
              <p style={{ fontSize: "10px", fontWeight: 700, color: "#a78bfa", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
                {TODAY.seriesA}
              </p>
              <h2 className="heading-xl" style={{ fontSize: "clamp(22px, 4vw, 40px)", color: "white", marginBottom: "8px", lineHeight: 1 }}>
                {TODAY.labelA}
              </h2>
              <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px" }}>
                {fmt(vA)} votes
              </p>
              <div style={{
                padding: "10px", borderRadius: "10px", fontWeight: 700, fontSize: "14px", textAlign: "center",
                background: voted === "A" ? "#7c3aed" : "rgba(124,58,237,0.15)",
                color: voted === "A" ? "white" : "#a78bfa",
                transition: "all 0.2s",
              }}>
                {voted === "A" ? "✓ Voted" : "Vote"}
              </div>
            </button>

            {/* VS orb */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div className="vs-orb"><span>VS</span></div>
            </div>

            {/* Side B */}
            <button
              onClick={() => setVoted(v => v === "B" ? null : "B")}
              style={{
                background: voted === "B" ? "rgba(249,115,22,0.2)" : "rgba(249,115,22,0.08)",
                border: `2px solid ${voted === "B" ? "#f97316" : "rgba(249,115,22,0.35)"}`,
                borderRadius: "16px",
                padding: "24px 20px",
                textAlign: "right",
                cursor: "pointer",
                transition: "all 0.2s ease",
                minWidth: 0,
              }}
            >
              <div style={{ marginBottom: "16px", display: "flex", justifyContent: "flex-end" }}>
                <div
                  className="float"
                  style={{
                    width: "64px", height: "64px", borderRadius: "14px",
                    background: "rgba(249,115,22,0.3)", border: "1px solid rgba(249,115,22,0.5)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "var(--font-display, 'Barlow Condensed', Impact, sans-serif)",
                    fontWeight: 800, fontSize: "20px", color: "white",
                    animationDelay: "1.5s",
                  }}
                >
                  {TODAY.initB}
                </div>
              </div>
              <p style={{ fontSize: "10px", fontWeight: 700, color: "#fb923c", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "6px" }}>
                {TODAY.seriesB}
              </p>
              <h2 className="heading-xl" style={{ fontSize: "clamp(22px, 4vw, 40px)", color: "white", marginBottom: "8px", lineHeight: 1 }}>
                {TODAY.labelB}
              </h2>
              <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px" }}>
                {fmt(vB)} votes
              </p>
              <div style={{
                padding: "10px", borderRadius: "10px", fontWeight: 700, fontSize: "14px", textAlign: "center",
                background: voted === "B" ? "#f97316" : "rgba(249,115,22,0.15)",
                color: voted === "B" ? "white" : "#fb923c",
                transition: "all 0.2s",
              }}>
                {voted === "B" ? "✓ Voted" : "Vote"}
              </div>
            </button>
          </div>

          {/* Vote bar */}
          <div className="health-bar" style={{ marginBottom: "8px" }}>
            <div className="health-bar-inner">
              <div className="health-bar-a" style={{ width: `${pA}%`, transition: "width 0.4s ease" }} />
              <div className="health-bar-b" />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
            <span style={{ fontWeight: 700, color: "#8b5cf6" }}>{pA}%</span>
            <span style={{ color: "#475569", fontSize: "11px" }}>
              {fmt(vA + vB)} total votes ·{" "}
              <Link href="/battles" style={{ color: "#7c3aed", textDecoration: "none" }}>view debate</Link>
            </span>
            <span style={{ fontWeight: 700, color: "#f97316" }}>{pB}%</span>
          </div>
        </div>
      </section>

      {/* ═══ STATS TICKER ════════════════════════════════════════════════ */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(16,16,24,0.8)" }}>
        <div style={{ ...WRAP, padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-around", gap: "24px", overflowX: "auto" }}>
            {[
              { icon: Swords, val: "2.4M",  label: "Battles" },
              { icon: Zap,    val: "98K",   label: "Debaters" },
              { icon: Shield, val: "24",    label: "Factions" },
              { icon: Flame,  val: "180K",  label: "Hot Takes" },
            ].map(({ icon: Icon, val, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                <Icon size={17} color="#7c3aed" />
                <div>
                  <div className="font-display" style={{ fontWeight: 700, color: "white", fontSize: "18px", lineHeight: 1.1 }}>{val}</div>
                  <div style={{ color: "#475569", fontSize: "10px", marginTop: "2px" }}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ HOT BATTLES ═════════════════════════════════════════════════ */}
      <section style={{ padding: "48px 0 0" }}>
        <div style={WRAP}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <h2 className="heading-xl" style={{ fontSize: "22px", color: "white", display: "flex", alignItems: "center", gap: "10px" }}>
              <Trophy size={19} color="#f59e0b" /> Hot Battles
            </h2>
            <Link href="/battles" style={{ fontSize: "12px", color: "#7c3aed", display: "flex", alignItems: "center", gap: "4px", textDecoration: "none" }}>
              All <ChevronRight size={13} />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
            {HOT_BATTLES.map((b) => {
              const pa = pct(b.vA, b.vB);
              return (
                <Link key={b.id} href={`/battles/${b.id}`} style={{ textDecoration: "none" }}>
                  <div className="battle-card" style={{ padding: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", marginBottom: "10px" }}>
                      <span className="font-display" style={{ fontWeight: 700, color: "white", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.a}</span>
                      <span style={{ fontSize: "10px", color: "#475569", fontWeight: 900, flexShrink: 0 }}>VS</span>
                      <span className="font-display" style={{ fontWeight: 700, color: "white", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "right" }}>{b.b}</span>
                    </div>
                    <div style={{ height: "5px", borderRadius: "3px", overflow: "hidden", background: "rgba(255,255,255,0.06)", display: "flex" }}>
                      <div style={{ width: `${pa}%`, background: b.ca, transition: "width 0.3s" }} />
                      <div style={{ flex: 1, background: b.cb }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: "5px", fontSize: "10px" }}>
                      <span style={{ fontWeight: 700, color: b.ca }}>{pa}%</span>
                      <span style={{ fontWeight: 700, color: b.cb }}>{100 - pa}%</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ FACTIONS ════════════════════════════════════════════════════ */}
      <section style={{ padding: "48px 0 0" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 20px 0", marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h2 className="heading-xl" style={{ fontSize: "22px", color: "white", display: "flex", alignItems: "center", gap: "10px" }}>
              <Shield size={19} color="#06b6d4" /> Choose Your Side
            </h2>
            <Link href="/factions" style={{ fontSize: "12px", color: "#7c3aed", display: "flex", alignItems: "center", gap: "4px", textDecoration: "none" }}>
              All <ChevronRight size={13} />
            </Link>
          </div>
        </div>

        {/* Horizontal scroll — intentionally full-bleed for scroll feel */}
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 20px 8px", display: "flex", gap: "10px", overflowX: "auto" }}>
          {FACTIONS.map((f) => (
            <Link key={f.name} href="/factions" style={{ textDecoration: "none", flexShrink: 0 }}>
              <div
                className="faction-banner"
                style={{
                  width: "150px",
                  padding: "16px",
                  background: `${f.color}0d`,
                  borderColor: `${f.color}25`,
                }}
              >
                <span style={{ fontSize: "28px", display: "block", marginBottom: "10px" }}>{f.emoji}</span>
                <p className="font-display" style={{ fontWeight: 700, color: "white", fontSize: "15px", marginBottom: "4px" }}>{f.name}</p>
                <p style={{ fontSize: "11px", fontWeight: 600, color: f.color }}>{f.members.toLocaleString()} members</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ HOT TAKES ═══════════════════════════════════════════════════ */}
      <section style={{ padding: "48px 0" }}>
        <div style={WRAP}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <h2 className="heading-xl" style={{ fontSize: "22px", color: "white", display: "flex", alignItems: "center", gap: "10px" }}>
              <Flame size={19} color="#f97316" /> Hottest Takes
            </h2>
            <Link href="/hot-takes" style={{ fontSize: "12px", color: "#7c3aed", display: "flex", alignItems: "center", gap: "4px", textDecoration: "none" }}>
              All <ChevronRight size={13} />
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {HOT_TAKES.map((t) => {
              const mv = hotVotes[t.id] ?? null;
              return (
                <div key={t.id} className="battle-card" style={{ padding: "16px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: "rgba(124,58,237,0.2)", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: "14px", color: "#a78bfa",
                    fontFamily: "var(--font-display, 'Barlow Condensed', sans-serif)",
                  }}>
                    {t.author[0]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: "11px", color: "#475569", marginBottom: "5px", fontWeight: 600 }}>{t.author}</p>
                    <p style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: 1.55 }}>{t.text}</p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px", flexShrink: 0 }}>
                    <button
                      onClick={() => setHotVotes(v => ({ ...v, [t.id]: v[t.id] === "fire" ? null : "fire" }))}
                      style={{
                        display: "flex", alignItems: "center", gap: "5px",
                        fontSize: "12px", fontWeight: 700, padding: "5px 9px", borderRadius: "8px",
                        background: mv === "fire" ? "rgba(249,115,22,0.2)" : "transparent",
                        color: mv === "fire" ? "#f97316" : "#64748b",
                        border: "none", cursor: "pointer", transition: "all 0.15s",
                      }}
                    >
                      🔥 {fmt(t.fire + (mv === "fire" ? 1 : 0))}
                    </button>
                    <button
                      onClick={() => setHotVotes(v => ({ ...v, [t.id]: v[t.id] === "cringe" ? null : "cringe" }))}
                      style={{
                        display: "flex", alignItems: "center", gap: "5px",
                        fontSize: "12px", fontWeight: 700, padding: "5px 9px", borderRadius: "8px",
                        background: mv === "cringe" ? "rgba(255,255,255,0.08)" : "transparent",
                        color: mv === "cringe" ? "#94a3b8" : "#475569",
                        border: "none", cursor: "pointer", transition: "all 0.15s",
                      }}
                    >
                      💀 {fmt(t.cringe + (mv === "cringe" ? 1 : 0))}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═════════════════════════════════════════════════════════ */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "72px 20px", textAlign: "center" }}>
        <h2 className="heading-xl" style={{ fontSize: "clamp(32px, 6vw, 52px)", color: "white", marginBottom: "14px" }}>
          Ready to Prove<br />Your Worth?
        </h2>
        <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "32px", maxWidth: "340px", margin: "0 auto 32px", lineHeight: 1.6 }}>
          Debate. Win. Climb the ranks.<br />Your arguments deserve an audience.
        </p>
        <Link
          href="/login"
          style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            background: "#7c3aed", color: "white", fontWeight: 700,
            padding: "14px 32px", borderRadius: "12px", textDecoration: "none",
            fontSize: "15px", transition: "all 0.2s",
          }}
        >
          <Swords size={17} /> Enter the Arena — Free
        </Link>
        <p style={{ color: "#334155", fontSize: "12px", marginTop: "16px" }}>
          No email. No passwords. Discord or Google.
        </p>
      </section>
    </div>
  );
}
