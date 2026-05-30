"use client";
import { useState } from "react";
import { Zap, Clock, Search, Plus } from "lucide-react";
import { RANKS } from "@/lib/ranks";
import type { RankKey } from "@/lib/ranks";
import Link from "next/link";

const DEBATES = [
  { id: "1", topic: "Naruto vs Bleach: Which series has better character development?", challenger: { name: "NarutoSensei", rank: "JONIN" as RankKey }, opponent: { name: "IchigoFan99", rank: "CHUNIN" as RankKey }, status: "VOTING",      votesC: 234, votesO: 189, timeLeft: "2h 10m" },
  { id: "2", topic: "Goku would beat every Naruto villain — agree or disagree?",        challenger: { name: "SaiyajinPride", rank: "KAGE" as RankKey },  opponent: { name: "MangaReader",  rank: "JONIN" as RankKey  }, status: "IN_PROGRESS", votesC: 0,   votesO: 0,   timeLeft: "Active" },
  { id: "3", topic: "One Piece has the best power system in all of anime.",              challenger: { name: "GrandLineKing", rank: "ANBU" as RankKey },  opponent: null,                                               status: "WAITING",     votesC: 0,   votesO: 0,   timeLeft: "Seeking opponent" },
  { id: "4", topic: "The Chunin Exams arc is the peak of Naruto — nothing after compares.", challenger: { name: "OldSchoolFan", rank: "CHUNIN" as RankKey }, opponent: null,                                            status: "WAITING",     votesC: 0,   votesO: 0,   timeLeft: "Seeking opponent" },
];

const STATUS = {
  WAITING:     { label: "Open",    color: "#f59e0b" },
  IN_PROGRESS: { label: "Live",    color: "#06b6d4" },
  VOTING:      { label: "Voting",  color: "#f97316" },
  COMPLETE:    { label: "Done",    color: "#64748b" },
};

const WRAP = { maxWidth: "760px", margin: "0 auto", padding: "40px 20px" };

export default function DebatesPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div style={WRAP}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "32px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
            <Zap size={26} color="#06b6d4" />
            <h1 className="heading-xl" style={{ fontSize: "32px", color: "white" }}>Debate Rooms</h1>
          </div>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Find an opponent. Make your case. Let the community decide.</p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: "#7c3aed", color: "white", border: "none", borderRadius: "10px", padding: "10px 16px", fontSize: "13px", fontWeight: 700, cursor: "pointer", flexShrink: 0 }}
        >
          <Plus size={15} /> Create Debate
        </button>
      </div>

      {/* Create panel */}
      {showCreate && (
        <div style={{ background: "#101018", border: "1px solid rgba(124,58,237,0.3)", borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
          <p style={{ fontWeight: 700, color: "white", marginBottom: "12px" }}>New Debate</p>
          <input
            type="text"
            placeholder="State your debate topic or claim..."
            style={{ width: "100%", background: "#08080d", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px 16px", fontSize: "14px", color: "white", outline: "none", marginBottom: "14px", boxSizing: "border-box" }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button style={{ display: "flex", alignItems: "center", gap: "6px", background: "#7c3aed", color: "white", border: "none", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}>
              <Zap size={14} /> Find Opponent
            </button>
            <button onClick={() => setShowCreate(false)} style={{ background: "transparent", color: "#64748b", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "9px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* How it works */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "24px" }}>
        {[
          { num: "01", label: "Opening",  desc: "State your position" },
          { num: "02", label: "Rebuttal", desc: "Attack their argument" },
          { num: "03", label: "Verdict",  desc: "Community votes winner" },
        ].map(s => (
          <div key={s.label} style={{ background: "#101018", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "14px", textAlign: "center" }}>
            <p className="font-display" style={{ fontSize: "22px", fontWeight: 800, color: "#7c3aed", lineHeight: 1 }}>{s.num}</p>
            <p style={{ fontWeight: 700, color: "white", fontSize: "13px", margin: "4px 0 2px" }}>{s.label}</p>
            <p style={{ color: "#64748b", fontSize: "11px" }}>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: "relative", marginBottom: "20px" }}>
        <Search size={15} color="#64748b" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
        <input
          type="text"
          placeholder="Search debates..."
          style={{ width: "100%", background: "#101018", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", padding: "10px 16px 10px 36px", fontSize: "13px", color: "white", outline: "none", boxSizing: "border-box" }}
        />
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {DEBATES.map(debate => {
          const cfg = STATUS[debate.status as keyof typeof STATUS];
          const total = debate.votesC + debate.votesO;
          return (
            <Link key={debate.id} href={`/debates/${debate.id}`} style={{ textDecoration: "none" }}>
              <div className="battle-card" style={{ padding: "18px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "12px" }}>
                  <p style={{ fontWeight: 600, color: "white", fontSize: "14px", lineHeight: 1.4, flex: 1 }}>{debate.topic}</p>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 9px", borderRadius: "6px", flexShrink: 0, color: cfg.color, background: `${cfg.color}18` }}>
                    {cfg.label}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  {/* Challenger */}
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "rgba(124,58,237,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: "#a78bfa" }}>
                      {debate.challenger.name[0]}
                    </div>
                    <span style={{ fontSize: "13px", color: "white", fontWeight: 600 }}>{debate.challenger.name}</span>
                    <span className="rank-badge" style={{ color: RANKS[debate.challenger.rank].color, background: `${RANKS[debate.challenger.rank].color}18`, border: `1px solid ${RANKS[debate.challenger.rank].color}30` }}>
                      {RANKS[debate.challenger.rank].emoji} {RANKS[debate.challenger.rank].label}
                    </span>
                  </div>

                  <span style={{ fontSize: "11px", fontWeight: 900, color: "#334155" }}>VS</span>

                  {debate.opponent ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "rgba(249,115,22,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: "#fb923c" }}>
                        {debate.opponent.name[0]}
                      </div>
                      <span style={{ fontSize: "13px", color: "white", fontWeight: 600 }}>{debate.opponent.name}</span>
                      <span className="rank-badge" style={{ color: RANKS[debate.opponent.rank].color, background: `${RANKS[debate.opponent.rank].color}18`, border: `1px solid ${RANKS[debate.opponent.rank].color}30` }}>
                        {RANKS[debate.opponent.rank].emoji} {RANKS[debate.opponent.rank].label}
                      </span>
                    </div>
                  ) : (
                    <button style={{ fontSize: "12px", fontWeight: 700, color: "#7c3aed", border: "1px solid rgba(124,58,237,0.4)", background: "transparent", borderRadius: "8px", padding: "4px 12px", cursor: "pointer" }}>
                      Accept Challenge
                    </button>
                  )}
                </div>

                {total > 0 && (
                  <div style={{ marginTop: "12px" }}>
                    <div style={{ height: "5px", borderRadius: "3px", overflow: "hidden", background: "rgba(255,255,255,0.06)", display: "flex" }}>
                      <div style={{ width: `${Math.round((debate.votesC / total) * 100)}%`, background: "#7c3aed" }} />
                      <div style={{ flex: 1, background: "#f97316" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginTop: "4px" }}>
                      <span style={{ color: "#a78bfa" }}>{debate.votesC} votes</span>
                      <span style={{ color: "#475569", display: "flex", alignItems: "center", gap: "3px" }}><Clock size={9} /> {debate.timeLeft}</span>
                      <span style={{ color: "#fb923c" }}>{debate.votesO} votes</span>
                    </div>
                  </div>
                )}

                {total === 0 && (
                  <p style={{ fontSize: "11px", color: "#475569", marginTop: "8px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Clock size={10} /> {debate.timeLeft}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
