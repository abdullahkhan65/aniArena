"use client";
import { useState } from "react";
import { Clock, Users, ThumbsUp, ChevronLeft, MessageSquare } from "lucide-react";
import Link from "next/link";

const BATTLE = {
  id: "1",
  sideA: { name: "GOJO SATORU",  series: "Jujutsu Kaisen",  votes: 14823, init: "G", color: "#7c3aed" },
  sideB: { name: "MADARA UCHIHA",series: "Naruto Shippuden", votes: 11204, init: "M", color: "#f97316" },
  endsIn: "9h 42m",
  context: "Two of the most overpowered characters in their respective universes. Gojo with his Infinity and Six Eyes versus Madara with Complete Susanoo and Rinne-Sharingan. Neither loses gracefully.",
};

const ARGS = [
  { id: "1", author: "GojoBestsensei",  side: "A", content: "Infinity makes him literally untouchable. Madara can't hit what he can't reach. Add Hollow Purple and it's a one-shot.", upvotes: 892, time: "2h ago" },
  { id: "2", author: "MadaraSimp99",    side: "B", content: "Madara casually created a moon with his Rinne-Sharingan. Gojo can't sustain Hollow Purple forever. One Perfect Susanoo attack breaks his will.", upvotes: 743, time: "3h ago" },
  { id: "3", author: "ChadNinja99",     side: "A", content: "Reverse cursed technique = infinite stamina regeneration. Madara runs out of chakra before Gojo runs out of CT.", upvotes: 521, time: "4h ago" },
  { id: "4", author: "PowerScaler42",   side: "B", content: "Perfect Susanoo is country-busting at minimum. The AP gap is simply too large. Gojo scales to building level at best.", upvotes: 487, time: "5h ago" },
];

const WRAP: React.CSSProperties = { maxWidth: "860px", margin: "0 auto", padding: "32px 24px" };
const CARD: React.CSSProperties = { background: "#12121e", border: "1px solid #1d1d2e", borderRadius: "12px" };

function pct(a: number, b: number) { return Math.round((a / (a + b)) * 100); }
function fmt(n: number) { return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n); }

export default function BattleDetailPage() {
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const [arg, setArg] = useState("");
  const [upvoted, setUpvoted] = useState<Set<string>>(new Set());

  const vA = BATTLE.sideA.votes + (voted === "A" ? 1 : 0);
  const vB = BATTLE.sideB.votes + (voted === "B" ? 1 : 0);
  const pA = pct(vA, vB);

  return (
    <div style={{ background: "#0d0d14", minHeight: "100vh" }}>
      <div style={WRAP}>

        {/* Breadcrumb */}
        <Link href="/battles" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "5px", color: "#475569", fontSize: "13px", marginBottom: "24px" }}>
          <ChevronLeft size={14} /> All Battles
        </Link>

        {/* ─── Split battle card ─── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: "18px", overflow: "hidden", border: "1px solid #1d1d2e", marginBottom: "16px" }}>

          {/* Side A */}
          <button
            onClick={() => setVoted(v => v === "A" ? null : "A")}
            style={{ position: "relative", overflow: "hidden", padding: "32px", textAlign: "left", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "300px", transition: "background 0.25s", background: voted === "A" ? "linear-gradient(135deg, #1e0a4e, #141020)" : "linear-gradient(135deg, #141020, #0d0d14)" }}
          >
            <span style={{ position: "absolute", bottom: -20, left: -10, fontSize: "180px", fontWeight: 900, lineHeight: 0.85, color: "rgba(124,58,237,0.08)", fontFamily: "var(--font-display, Impact, sans-serif)", pointerEvents: "none", userSelect: "none" }}>
              {BATTLE.sideA.init}
            </span>
            <div>
              <p style={{ fontSize: "10px", fontWeight: 700, color: "#a78bfa", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "8px" }}>{BATTLE.sideA.series}</p>
              <h2 className="heading-xl" style={{ fontSize: "clamp(30px, 4.5vw, 48px)", color: voted === "A" ? "white" : "#e2e8f0" }}>
                {BATTLE.sideA.name.split(" ").map((w, i) => <span key={i}>{w}<br/></span>)}
              </h2>
            </div>
            <div>
              <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "12px" }}>
                <strong style={{ color: "#a78bfa" }}>{pA}%</strong> · {fmt(vA)} votes
              </p>
              <div style={{ padding: "10px 16px", borderRadius: "8px", fontWeight: 700, fontSize: "14px", textAlign: "center", background: voted === "A" ? "#7c3aed" : "rgba(124,58,237,0.18)", border: `1px solid ${voted === "A" ? "#7c3aed" : "rgba(124,58,237,0.35)"}`, color: voted === "A" ? "white" : "#a78bfa", transition: "all 0.2s" }}>
                {voted === "A" ? "✓ Voted" : "Vote Gojo"}
              </div>
            </div>
          </button>

          {/* Side B */}
          <button
            onClick={() => setVoted(v => v === "B" ? null : "B")}
            style={{ position: "relative", overflow: "hidden", padding: "32px", textAlign: "right", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end", minHeight: "300px", transition: "background 0.25s", background: voted === "B" ? "linear-gradient(225deg, #2a0e00, #1a0d00)" : "linear-gradient(225deg, #14100d, #0d0d14)" }}
          >
            <span style={{ position: "absolute", bottom: -20, right: -10, fontSize: "180px", fontWeight: 900, lineHeight: 0.85, color: "rgba(249,115,22,0.08)", fontFamily: "var(--font-display, Impact, sans-serif)", pointerEvents: "none", userSelect: "none" }}>
              {BATTLE.sideB.init}
            </span>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: "10px", fontWeight: 700, color: "#fb923c", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "8px" }}>{BATTLE.sideB.series}</p>
              <h2 className="heading-xl" style={{ fontSize: "clamp(30px, 4.5vw, 48px)", color: voted === "B" ? "white" : "#e2e8f0" }}>
                {BATTLE.sideB.name.split(" ").map((w, i) => <span key={i}>{w}<br/></span>)}
              </h2>
            </div>
            <div style={{ width: "100%", textAlign: "right" }}>
              <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "12px" }}>
                {fmt(vB)} votes · <strong style={{ color: "#fb923c" }}>{100 - pA}%</strong>
              </p>
              <div style={{ padding: "10px 16px", borderRadius: "8px", fontWeight: 700, fontSize: "14px", textAlign: "center", background: voted === "B" ? "#f97316" : "rgba(249,115,22,0.18)", border: `1px solid ${voted === "B" ? "#f97316" : "rgba(249,115,22,0.35)"}`, color: voted === "B" ? "white" : "#fb923c", transition: "all 0.2s" }}>
                {voted === "B" ? "✓ Voted" : "Vote Madara"}
              </div>
            </div>
          </button>
        </div>

        {/* Vote bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#8b5cf6", width: "32px" }}>{pA}%</span>
          <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.05)", borderRadius: "3px", overflow: "hidden", display: "flex" }}>
            <div style={{ width: `${pA}%`, background: "linear-gradient(90deg, #5b21b6, #7c3aed)", transition: "width 0.4s" }} />
            <div style={{ flex: 1, background: "linear-gradient(90deg, #c2410c, #f97316)" }} />
          </div>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#f97316", width: "32px", textAlign: "right" }}>{100 - pA}%</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "32px" }}>
          <span style={{ fontSize: "11px", color: "#334155", display: "flex", alignItems: "center", gap: "4px" }}><Users size={10} /> {fmt(vA + vB)} total</span>
          <span style={{ fontSize: "11px", color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}><Clock size={10} /> {BATTLE.endsIn} left</span>
        </div>

        {/* Context */}
        <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7, marginBottom: "32px", borderLeft: "3px solid #1d1d2e", paddingLeft: "16px" }}>
          {BATTLE.context}
        </p>

        {/* ─── Arguments ─── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <MessageSquare size={16} color="#7c3aed" />
            <span style={{ fontWeight: 700, color: "white", fontSize: "15px" }}>Arguments</span>
            <span style={{ fontSize: "12px", color: "#334155" }}>({ARGS.length})</span>
          </div>

          {/* Submit */}
          <div style={{ ...CARD, padding: "16px", marginBottom: "16px" }}>
            <p style={{ fontSize: "12px", color: "#475569", marginBottom: "10px" }}>
              {!voted ? "Pick a side above to submit your argument." : `Arguing for ${voted === "A" ? BATTLE.sideA.name : BATTLE.sideB.name}`}
            </p>
            <textarea
              value={arg}
              onChange={e => setArg(e.target.value)}
              disabled={!voted}
              placeholder={voted ? "Make your case. Be specific. No cap." : "Vote first, then argue."}
              rows={3}
              style={{ width: "100%", background: "#0d0d14", border: "1px solid #1d1d2e", borderRadius: "8px", padding: "12px", fontSize: "14px", color: "white", outline: "none", resize: "none", boxSizing: "border-box", opacity: voted ? 1 : 0.5, transition: "opacity 0.15s" }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px" }}>
              <button disabled={!voted || arg.trim().length < 10} style={{ background: voted && arg.trim().length >= 10 ? "#7c3aed" : "#1a1a2e", color: voted && arg.trim().length >= 10 ? "white" : "#334155", border: "none", borderRadius: "7px", padding: "8px 18px", fontSize: "13px", fontWeight: 700, cursor: voted && arg.trim().length >= 10 ? "pointer" : "not-allowed", transition: "all 0.15s" }}>
                Submit →
              </button>
            </div>
          </div>

          {/* List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {ARGS.map(a => (
              <div key={a.id} style={{ ...CARD, padding: "16px", display: "flex", gap: "14px" }}>
                {/* Side indicator */}
                <div style={{ width: "3px", borderRadius: "2px", background: a.side === "A" ? "#7c3aed" : "#f97316", flexShrink: 0, alignSelf: "stretch" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <span style={{ fontWeight: 700, fontSize: "13px", color: "white" }}>{a.author}</span>
                    <span style={{ fontSize: "10px", fontWeight: 700, padding: "1px 6px", borderRadius: "3px", color: a.side === "A" ? "#a78bfa" : "#fb923c", background: a.side === "A" ? "rgba(124,58,237,0.15)" : "rgba(249,115,22,0.15)" }}>
                      {a.side === "A" ? BATTLE.sideA.name.split(" ")[0] : BATTLE.sideB.name.split(" ")[0]}
                    </span>
                    <span style={{ fontSize: "11px", color: "#334155", marginLeft: "auto" }}>{a.time}</span>
                  </div>
                  <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "10px" }}>{a.content}</p>
                  <button
                    onClick={() => setUpvoted(s => { const n = new Set(s); n.has(a.id) ? n.delete(a.id) : n.add(a.id); return n; })}
                    style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 600, color: upvoted.has(a.id) ? "#7c3aed" : "#475569", background: "none", border: "none", cursor: "pointer", padding: 0, transition: "color 0.15s" }}
                  >
                    <ThumbsUp size={12} /> {a.upvotes + (upvoted.has(a.id) ? 1 : 0)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
