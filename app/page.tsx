"use client";
import Link from "next/link";
import { useState } from "react";
import { Clock, Flame, Users, Swords, Zap, ChevronRight, MessageSquare } from "lucide-react";

const TODAY = {
  id: "1",
  sideA: { name: "GOJO SATORU",   series: "Jujutsu Kaisen",  votes: 14823, init: "G", color: "#7c3aed" },
  sideB: { name: "MADARA UCHIHA", series: "Naruto Shippuden", votes: 11204, init: "M", color: "#f97316" },
  endsIn: "9h 42m",
};

const HOT_BATTLES = [
  { id: "2", a: "Naruto Uzumaki",  b: "Ichigo Kurosaki", vA: 8421, vB: 7612, type: "Character", ca: "#7c3aed", cb: "#22d3ee" },
  { id: "3", a: "Monkey D. Luffy", b: "Son Goku",        vA: 6003, vB: 9447, type: "Character", ca: "#f97316", cb: "#ef4444" },
  { id: "4", a: "One Piece",        b: "Attack on Titan", vA: 5122, vB: 6889, type: "Anime",     ca: "#f97316", cb: "#64748b" },
  { id: "5", a: "Death Note",       b: "Code Geass",      vA: 9100, vB: 7830, type: "Anime",     ca: "#a78bfa", cb: "#22d3ee" },
  { id: "6", a: "Vegeta",           b: "Sasuke Uchiha",   vA: 4211, vB: 5830, type: "Character", ca: "#ef4444", cb: "#7c3aed" },
];

const FACTIONS = [
  { name: "One Piece",      emoji: "☠️", color: "#f97316", members: 4821, wins: 12 },
  { name: "Naruto",         emoji: "🍃", color: "#f59e0b", members: 6103, wins: 9  },
  { name: "Jujutsu Kaisen", emoji: "👁", color: "#a855f7", members: 4455, wins: 14 },
  { name: "Dragon Ball",    emoji: "⚡", color: "#ef4444", members: 5718, wins: 11 },
  { name: "Bleach",         emoji: "⚔️", color: "#22d3ee", members: 3294, wins: 8  },
];

const OPEN_DEBATES = [
  { id: "3", topic: "One Piece has the best power system in anime.",    challenger: "GrandLineKing", rank: "ANBU"   },
  { id: "4", topic: "Chunin Exams arc is the absolute peak of Naruto.", challenger: "OldSchoolFan",  rank: "CHUNIN" },
];

const HOT_TAKES = [
  { id: "1", author: "NakamaBro",   text: "One Piece world-building >>>> Game of Thrones. Not even close.",                       fire: 3421, cringe: 412  },
  { id: "2", author: "Sharingan92", text: "Sasuke had a better arc than Naruto. The side character was the real protagonist.",     fire: 2108, cringe: 1567 },
  { id: "3", author: "ZoldyckFan",  text: "Nen is the most internally consistent power system ever written. Nothing touches it.", fire: 2540, cringe: 310  },
];

function pct(a: number, b: number) { return Math.round((a / (a + b)) * 100); }
function fmt(n: number) { return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n); }

const W:    React.CSSProperties = { maxWidth: "1060px", margin: "0 auto", padding: "0 24px" };
const CARD: React.CSSProperties = { background: "#12121e", border: "1px solid #1d1d2e", borderRadius: "12px" };

// ─── Side component keeps the JSX clean ────────────────────────────────────
function BattleSide({
  side, data, voted, pA, total, onVote,
}: {
  side: "A" | "B";
  data: typeof TODAY.sideA;
  voted: "A" | "B" | null;
  pA: number;
  total: number;
  onVote: () => void;
}) {
  const isA   = side === "A";
  const isMe  = voted === side;
  const pct   = isA ? pA : 100 - pA;
  const votes = isA
    ? TODAY.sideA.votes + (voted === "A" ? 1 : 0)
    : TODAY.sideB.votes + (voted === "B" ? 1 : 0);

  const bgIdle    = isA ? "linear-gradient(150deg,#160c38 0%,#0e0e18 100%)" : "linear-gradient(210deg,#0e0e18 0%,#180a00 100%)";
  const bgVoted   = isA ? "linear-gradient(150deg,#2d1260 0%,#160c38 100%)" : "linear-gradient(210deg,#2a1200 0%,#1c0800 100%)";
  const accent    = data.color;
  const textAccent = isA ? "#c4b5fd" : "#fdba74";

  return (
    <button
      onClick={onVote}
      style={{
        position: "relative",
        overflow: "hidden",
        border: "none",
        cursor: "pointer",
        padding: "32px 28px 28px",
        display: "flex",
        flexDirection: "column",
        textAlign: isA ? "left" : "right",
        alignItems: isA ? "flex-start" : "flex-end",
        background: isMe ? bgVoted : bgIdle,
        transition: "background 0.3s ease",
        minHeight: "340px",
      }}
    >
      {/* Colored top-edge strip — tight 3px accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: `linear-gradient(90deg, ${isA ? accent + "cc, " + accent + "00" : "transparent, " + accent + "cc"})` }} />

      {/* Giant watermark letter — z-index 0, behind everything */}
      <span style={{
        position: "absolute",
        top: "-18px",
        [isA ? "left" : "right"]: "-14px",
        fontSize: "260px",
        fontWeight: 900,
        lineHeight: 0.88,
        color: `${accent}09`,
        fontFamily: "var(--font-display, 'Barlow Condensed', Impact, sans-serif)",
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 0,
      }}>
        {data.init}
      </span>

      {/* ─── Top content — series + name ─── */}
      <div style={{ position: "relative", zIndex: 1, flex: 1 }}>
        {/* Series */}
        <p style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: textAccent,
          marginBottom: "10px",
          opacity: 0.9,
        }}>
          {data.series}
        </p>

        {/* Character name — the headline */}
        <h2 className="heading-xl" style={{
          fontSize: "clamp(42px, 6vw, 68px)",
          color: isMe ? "#fff" : "#dde1ea",
          letterSpacing: "-0.01em",
          lineHeight: 0.9,
          transition: "color 0.25s",
        }}>
          {data.name.split(" ").map((w, i) => (
            <span key={i} style={{ display: "block" }}>{w}</span>
          ))}
        </h2>
      </div>

      {/* ─── Bottom — votes + button ─── */}
      <div style={{ position: "relative", zIndex: 1, width: "100%", textAlign: isA ? "left" : "right" }}>
        {/* Vote count row */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "14px", justifyContent: isA ? "flex-start" : "flex-end" }}>
          <span className="font-display" style={{ fontSize: "28px", fontWeight: 800, color: isMe ? "#fff" : textAccent, lineHeight: 1 }}>{pct}%</span>
          <span style={{ fontSize: "12px", color: "#64748b" }}>· {fmt(votes)} votes</span>
        </div>

        {/* Vote button — inline width, not full-width */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          padding: "10px 20px",
          borderRadius: "9px",
          fontSize: "14px",
          fontWeight: 700,
          background: isMe ? accent : `${accent}22`,
          border: `1px solid ${isMe ? accent : accent + "55"}`,
          color: isMe ? "#fff" : textAccent,
          transition: "all 0.2s ease",
          cursor: "pointer",
          userSelect: "none",
        }}>
          {isMe ? `✓ ${data.name.split(" ")[0]}` : `Vote ${data.name.split(" ")[0]} →`}
        </div>
      </div>
    </button>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [voted, setVoted]     = useState<"A" | "B" | null>(null);
  const [hotVotes, setHotVotes] = useState<Record<string, "fire" | "cringe" | null>>({});

  const vA   = TODAY.sideA.votes + (voted === "A" ? 1 : 0);
  const vB   = TODAY.sideB.votes + (voted === "B" ? 1 : 0);
  const pA   = pct(vA, vB);
  const total = vA + vB;

  return (
    <div style={{ background: "#0d0d14", minHeight: "100vh" }}>
      <div style={W}>

        {/* ══════════════════════ HERO ═══════════════════════════════════ */}
        <section style={{ padding: "28px 0 44px" }}>

          {/* Label row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="live-dot" />
              <span className="font-display" style={{ fontSize: "11px", fontWeight: 700, color: "#475569", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                Daily Battle
              </span>
            </div>
            <span style={{ fontSize: "12px", color: "#f97316", fontWeight: 600, display: "flex", alignItems: "center", gap: "5px" }}>
              <Clock size={11} /> {TODAY.endsIn} left
            </span>
          </div>

          {/* Split hero card */}
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: "18px", overflow: "hidden", border: "1px solid #1d1d2e", marginBottom: "14px" }}>

            <BattleSide side="A" data={TODAY.sideA} voted={voted} pA={pA} total={total} onVote={() => setVoted(v => v === "A" ? null : "A")} />

            {/* VS badge — absolutely centered on the divider */}
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "1px", background: "#1d1d2e", pointerEvents: "none", zIndex: 2 }} />
            <div style={{
              position: "absolute", left: "50%", top: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 3,
              width: "42px", height: "42px",
              borderRadius: "50%",
              background: "#0d0d14",
              border: "1px solid #2a2a40",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-display, 'Barlow Condensed', Impact, sans-serif)",
              fontWeight: 900, fontSize: "12px", color: "#4b5563",
              letterSpacing: "0.05em",
              pointerEvents: "none",
            }}>
              VS
            </div>

            <BattleSide side="B" data={TODAY.sideB} voted={voted} pA={pA} total={total} onVote={() => setVoted(v => v === "B" ? null : "B")} />
          </div>

          {/* Vote progress bar */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#8b5cf6", width: "32px" }}>{pA}%</span>
            <div style={{ flex: 1, height: "5px", background: "rgba(255,255,255,0.04)", borderRadius: "3px", overflow: "hidden", display: "flex" }}>
              <div style={{ width: `${pA}%`, background: "linear-gradient(90deg, #5b21b6, #7c3aed)", transition: "width 0.4s ease" }} />
              <div style={{ flex: 1, background: "linear-gradient(90deg, #c2410c, #f97316)" }} />
            </div>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#f97316", width: "32px", textAlign: "right" }}>{100 - pA}%</span>
          </div>
          <p style={{ textAlign: "center", color: "#334155", fontSize: "11px", marginTop: "5px" }}>
            {fmt(total)} total votes ·{" "}
            <Link href={`/battles/${TODAY.id}`} style={{ color: "#6d28d9", textDecoration: "none" }}>view arguments →</Link>
          </p>
        </section>

        {/* ══════════════════ MAIN GRID ══════════════════════════════════ */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "28px", paddingBottom: "72px" }}>

          {/* ── LEFT: Battles + Hot Takes ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>

            {/* Active Battles */}
            <section>
              <SectionHeader icon={<Swords size={14} color="#7c3aed" />} title="Active Battles" href="/battles" linkLabel="All" />
              <div style={{ ...CARD, overflow: "hidden" }}>
                {HOT_BATTLES.map((b, i) => {
                  const pa    = pct(b.vA, b.vB);
                  const votes = b.vA + b.vB;
                  const last  = i === HOT_BATTLES.length - 1;
                  return (
                    <Link key={b.id} href={`/battles/${b.id}`} style={{ textDecoration: "none", display: "block" }}>
                      <div className="row-hover" style={{ padding: "13px 18px", borderBottom: last ? "none" : "1px solid #1d1d2e", display: "flex", alignItems: "center", gap: "14px" }}>
                        <span style={{ width: "20px", fontSize: "11px", fontWeight: 700, color: "#2d3748", flexShrink: 0, textAlign: "right" }}>
                          #{i + 1}
                        </span>
                        <span style={{ fontSize: "10px", fontWeight: 700, padding: "2px 7px", borderRadius: "4px", flexShrink: 0, color: b.type === "Character" ? "#a78bfa" : "#22d3ee", background: b.type === "Character" ? "rgba(124,58,237,0.12)" : "rgba(34,211,238,0.1)" }}>
                          {b.type}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "5px" }}>
                            <span style={{ fontWeight: 600, color: "#e2e8f0", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.a}</span>
                            <span style={{ fontSize: "9px", fontWeight: 900, color: "#2d3748", flexShrink: 0 }}>VS</span>
                            <span style={{ fontWeight: 600, color: "#e2e8f0", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.b}</span>
                          </div>
                          <div style={{ height: "3px", borderRadius: "2px", overflow: "hidden", background: "rgba(255,255,255,0.04)", display: "flex" }}>
                            <div style={{ width: `${pa}%`, background: b.ca }} />
                            <div style={{ flex: 1, background: b.cb }} />
                          </div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "5px", justifyContent: "flex-end", marginBottom: "2px" }}>
                            <span style={{ fontSize: "12px", fontWeight: 700, color: b.ca }}>{pa}%</span>
                            <span style={{ fontSize: "10px", color: "#2d3748" }}>·</span>
                            <span style={{ fontSize: "12px", fontWeight: 700, color: b.cb }}>{100 - pa}%</span>
                          </div>
                          <span style={{ fontSize: "10px", color: "#334155" }}>{fmt(votes)}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Hot Takes */}
            <section>
              <SectionHeader icon={<Flame size={14} color="#f97316" />} title="Hot Takes" href="/hot-takes" linkLabel="All" />
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {HOT_TAKES.map(t => {
                  const mv    = hotVotes[t.id] ?? null;
                  const ratio = Math.round((t.fire / (t.fire + t.cringe)) * 100);
                  return (
                    <div key={t.id} style={{ ...CARD, padding: "16px" }}>
                      <div style={{ display: "flex", gap: "12px" }}>
                        <div className="font-display" style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(124,58,237,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "16px", color: "#a78bfa", flexShrink: 0 }}>
                          {t.author[0]}
                        </div>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "11px", color: "#475569", fontWeight: 600, marginBottom: "5px" }}>{t.author}</p>
                          <p style={{ fontSize: "14px", color: "#e2e8f0", lineHeight: 1.55, marginBottom: "12px" }}>{t.text}</p>
                          {/* Agreement bar */}
                          <div style={{ height: "2px", background: "rgba(255,255,255,0.05)", borderRadius: "1px", overflow: "hidden", marginBottom: "10px" }}>
                            <div style={{ height: "100%", width: `${ratio}%`, background: "#f97316", transition: "width 0.3s" }} />
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <button onClick={() => setHotVotes(v => ({ ...v, [t.id]: v[t.id] === "fire" ? null : "fire" }))} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px", border: "none", cursor: "pointer", background: mv === "fire" ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.04)", color: mv === "fire" ? "#f97316" : "#64748b", transition: "all 0.15s" }}>
                              🔥 {fmt(t.fire + (mv === "fire" ? 1 : 0))}
                            </button>
                            <button onClick={() => setHotVotes(v => ({ ...v, [t.id]: v[t.id] === "cringe" ? null : "cringe" }))} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px", border: "none", cursor: "pointer", background: mv === "cringe" ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)", color: mv === "cringe" ? "#94a3b8" : "#475569", transition: "all 0.15s" }}>
                              💀 {fmt(t.cringe + (mv === "cringe" ? 1 : 0))}
                            </button>
                            <span style={{ fontSize: "11px", color: "#2d3748", marginLeft: "auto" }}>{ratio}% fire</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <aside style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

            {/* Stats grid */}
            <div style={{ ...CARD, padding: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
                {([
                  ["2.4M", "Battles"],
                  ["98K",  "Debaters"],
                  ["24",   "Factions"],
                  ["180K", "Hot Takes"],
                ] as [string, string][]).map(([val, label]) => (
                  <div key={label}>
                    <p className="font-display" style={{ fontSize: "26px", fontWeight: 800, color: "white", lineHeight: 1 }}>{val}</p>
                    <p style={{ fontSize: "11px", color: "#475569", marginTop: "3px" }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Factions */}
            <section>
              <SectionHeader icon={<Users size={14} color="#22d3ee" />} title="Factions" href="/factions" linkLabel="Join" />
              <div style={{ ...CARD, overflow: "hidden" }}>
                {FACTIONS.map((f, i) => (
                  <Link key={f.name} href="/factions" style={{ textDecoration: "none", display: "block" }}>
                    <div className="row-hover" style={{ padding: "11px 14px", display: "flex", alignItems: "center", gap: "10px", borderBottom: i < FACTIONS.length - 1 ? "1px solid #1d1d2e" : "none" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "#2d3748", width: "18px" }}>#{i + 1}</span>
                      <span style={{ fontSize: "18px" }}>{f.emoji}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 600, color: "#e2e8f0", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</p>
                        <p style={{ fontSize: "10px", color: "#475569" }}>{f.members.toLocaleString()} members</p>
                      </div>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "#10b981" }}>{f.wins}W</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Open Debates */}
            <section>
              <SectionHeader icon={<Zap size={14} color="#a855f7" />} title="Open Debates" href="/debates" linkLabel="All" />
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {OPEN_DEBATES.map(d => (
                  <Link key={d.id} href={`/debates/${d.id}`} style={{ textDecoration: "none" }}>
                    <div style={{ ...CARD, padding: "14px", transition: "border-color 0.15s" }}>
                      <p style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: 1.45, marginBottom: "10px" }}>{d.topic}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "rgba(124,58,237,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, color: "#a78bfa" }}>
                            {d.challenger[0]}
                          </div>
                          <span style={{ fontSize: "11px", color: "#64748b" }}>{d.challenger}</span>
                        </div>
                        <span style={{ fontSize: "10px", fontWeight: 700, color: "#f59e0b", background: "rgba(245,158,11,0.1)", padding: "2px 8px", borderRadius: "4px" }}>Open</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* CTA */}
            <div style={{ ...CARD, padding: "22px", textAlign: "center", background: "linear-gradient(150deg, #18093c 0%, #12121e 100%)" }}>
              <p className="font-display" style={{ fontSize: "21px", fontWeight: 800, color: "white", textTransform: "uppercase", lineHeight: 1.1, marginBottom: "6px" }}>
                Prove Your Worth
              </p>
              <p style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.55, marginBottom: "18px" }}>
                Debate. Win. Climb the ranks. Discord or Google — no email needed.
              </p>
              <Link href="/login" style={{ display: "block", background: "#7c3aed", color: "white", fontWeight: 700, fontSize: "14px", padding: "11px", borderRadius: "9px", textDecoration: "none" }}>
                Join the Fight →
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

// ─── Shared section header ─────────────────────────────────────────────────
function SectionHeader({ icon, title, href, linkLabel }: { icon: React.ReactNode; title: string; href: string; linkLabel: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
        {icon}
        <span style={{ fontWeight: 700, color: "white", fontSize: "14px" }}>{title}</span>
      </div>
      <Link href={href} style={{ fontSize: "12px", color: "#6d28d9", textDecoration: "none", display: "flex", alignItems: "center", gap: "2px" }}>
        {linkLabel} <ChevronRight size={13} />
      </Link>
    </div>
  );
}
