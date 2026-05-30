"use client";
import { useState } from "react";
import { Flame, Plus, TrendingUp, Clock } from "lucide-react";
import { RANKS } from "@/lib/ranks";
import { timeAgo } from "@/lib/utils";
import type { RankKey } from "@/lib/ranks";

const TAKES = [
  { id: "1", author: "NakamaBro",    rank: "JONIN"  as RankKey, text: "One Piece has better world-building than Game of Thrones. It's not even close.",                         fire: 3421, cringe: 412,  time: new Date(Date.now() - 1000 * 60 * 20) },
  { id: "2", author: "Sharingan92",  rank: "CHUNIN" as RankKey, text: "Sasuke had a better character arc than Naruto. The protagonist was actually the side character.",         fire: 2108, cringe: 1567, time: new Date(Date.now() - 1000 * 60 * 65) },
  { id: "3", author: "GojoBestBoy", rank: "ANBU"   as RankKey, text: "Gojo Satoru would lose to Aizen. The regen alone would outscale infinity.",                              fire: 987,  cringe: 2341, time: new Date(Date.now() - 1000 * 60 * 120) },
  { id: "4", author: "OldSchoolWeeb",rank: "KAGE"   as RankKey, text: "The original Big Three will never be matched by any modern anime. Period.",                              fire: 1830, cringe: 920,  time: new Date(Date.now() - 1000 * 60 * 180) },
  { id: "5", author: "BorutoBelieve",rank: "GENIN"  as RankKey, text: "Boruto is genuinely underrated and the hate is pure nostalgia bias from people who grew up on Naruto.", fire: 1203, cringe: 892,  time: new Date(Date.now() - 1000 * 60 * 240) },
  { id: "6", author: "ZoldyckFan",  rank: "JONIN"  as RankKey, text: "HxH has the best power system ever created in any anime or manga. Nen is perfect.",                     fire: 2540, cringe: 310,  time: new Date(Date.now() - 1000 * 60 * 300) },
];

type ReactType = "fire" | "cringe" | null;

const WRAP = { maxWidth: "680px", margin: "0 auto", padding: "40px 20px" };

export default function HotTakesPage() {
  const [takes, setTakes] = useState(TAKES.map(t => ({ ...t, myVote: null as ReactType })));
  const [newTake, setNewTake] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<"hot" | "new">("hot");

  function vote(id: string, reaction: ReactType) {
    if (!reaction) return;
    setTakes(prev => prev.map(t => {
      if (t.id !== id) return t;
      const same = t.myVote === reaction;
      return {
        ...t,
        myVote: same ? null : reaction,
        fire:   reaction === "fire"   ? t.fire   + (same ? -1 : 1) : (t.myVote === "fire"   ? t.fire   - 1 : t.fire),
        cringe: reaction === "cringe" ? t.cringe + (same ? -1 : 1) : (t.myVote === "cringe" ? t.cringe - 1 : t.cringe),
      };
    }));
  }

  const sorted = [...takes].sort((a, b) =>
    filter === "hot"
      ? (b.fire - b.cringe) - (a.fire - a.cringe)
      : b.time.getTime() - a.time.getTime()
  );

  return (
    <div style={WRAP}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "28px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
            <Flame size={26} color="#f97316" />
            <h1 className="heading-xl" style={{ fontSize: "32px", color: "white" }}>Hot Takes</h1>
          </div>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Drop your unpopular opinions. Let the arena decide.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f97316", color: "white", border: "none", borderRadius: "10px", padding: "10px 16px", fontSize: "13px", fontWeight: 700, cursor: "pointer", flexShrink: 0 }}
        >
          <Plus size={15} /> Drop a Take
        </button>
      </div>

      {/* Submit form */}
      {showForm && (
        <div style={{ background: "#101018", border: "1px solid rgba(249,115,22,0.3)", borderRadius: "16px", padding: "20px", marginBottom: "24px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#f97316", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "10px" }}>Your Hot Take</p>
          <textarea
            value={newTake}
            onChange={e => setNewTake(e.target.value)}
            placeholder="State your controversial opinion. Be bold. Be specific..."
            maxLength={280}
            rows={3}
            style={{ width: "100%", background: "#08080d", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "8px", padding: "12px", fontSize: "14px", color: "white", outline: "none", resize: "none", boxSizing: "border-box" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
            <span style={{ fontSize: "11px", color: "#475569" }}>{newTake.length}/280</span>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setShowForm(false)} style={{ background: "transparent", color: "#64748b", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "8px", padding: "7px 14px", fontSize: "12px", cursor: "pointer" }}>Cancel</button>
              <button disabled={newTake.trim().length < 10} style={{ display: "flex", alignItems: "center", gap: "6px", background: newTake.trim().length < 10 ? "#1a1a24" : "#f97316", color: newTake.trim().length < 10 ? "#475569" : "white", border: "none", borderRadius: "8px", padding: "7px 14px", fontSize: "12px", fontWeight: 700, cursor: newTake.trim().length < 10 ? "not-allowed" : "pointer" }}>
                <Flame size={13} /> Post Take
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <button onClick={() => setFilter("hot")} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 600, border: "none", cursor: "pointer", background: filter === "hot" ? "#f97316" : "#101018", color: filter === "hot" ? "white" : "#64748b" }}>
          <TrendingUp size={13} /> Hottest
        </button>
        <button onClick={() => setFilter("new")} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 600, border: "none", cursor: "pointer", background: filter === "new" ? "#7c3aed" : "#101018", color: filter === "new" ? "white" : "#64748b" }}>
          <Clock size={13} /> Newest
        </button>
      </div>

      {/* Feed */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {sorted.map(take => {
          const ratio = take.fire + take.cringe > 0 ? Math.round((take.fire / (take.fire + take.cringe)) * 100) : 50;
          const isControversial = Math.abs(ratio - 50) < 15;
          const rankData = RANKS[take.rank];
          return (
            <div key={take.id} className="battle-card" style={{ padding: "18px" }}>
              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(124,58,237,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "14px", color: "#a78bfa", flexShrink: 0 }}>
                  {take.author[0]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 700, fontSize: "13px", color: "white" }}>{take.author}</span>
                    <span className="rank-badge" style={{ color: rankData.color, background: `${rankData.color}18`, border: `1px solid ${rankData.color}30` }}>
                      {rankData.emoji} {rankData.label}
                    </span>
                    {isControversial && (
                      <span style={{ fontSize: "10px", fontWeight: 700, color: "#f59e0b", background: "rgba(245,158,11,0.15)", padding: "1px 6px", borderRadius: "4px" }}>
                        CONTROVERSIAL
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: "11px", color: "#475569" }}>{timeAgo(take.time)}</span>
                </div>
              </div>

              {/* Text */}
              <p style={{ fontSize: "14px", color: "#e2e8f0", lineHeight: 1.6, marginBottom: "14px" }}>{take.text}</p>

              {/* Bar */}
              <div style={{ height: "3px", borderRadius: "2px", overflow: "hidden", background: "rgba(255,255,255,0.06)", display: "flex", marginBottom: "12px" }}>
                <div style={{ width: `${ratio}%`, background: "#f97316", transition: "width 0.3s" }} />
                <div style={{ flex: 1, background: "#334155" }} />
              </div>

              {/* Votes */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  onClick={() => vote(take.id, "fire")}
                  style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", fontWeight: 700, padding: "6px 12px", borderRadius: "8px", border: "none", cursor: "pointer", transition: "all 0.15s", background: take.myVote === "fire" ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.04)", color: take.myVote === "fire" ? "#f97316" : "#64748b" }}
                >
                  🔥 {take.fire.toLocaleString()}
                </button>
                <button
                  onClick={() => vote(take.id, "cringe")}
                  style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "13px", fontWeight: 700, padding: "6px 12px", borderRadius: "8px", border: "none", cursor: "pointer", transition: "all 0.15s", background: take.myVote === "cringe" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)", color: take.myVote === "cringe" ? "#94a3b8" : "#475569" }}
                >
                  💀 {take.cringe.toLocaleString()}
                </button>
                <span style={{ fontSize: "11px", color: "#334155", marginLeft: "auto" }}>{ratio}% agree</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
