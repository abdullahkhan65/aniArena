"use client";
import { useState } from "react";
import { Users, Trophy, Swords, Crown } from "lucide-react";

const FACTIONS = [
  { id: "1", name: "One Piece",      emoji: "☠️",  color: "#f97316", members: 4821, points: 128400, rank: 1, change: +2 },
  { id: "2", name: "Naruto",         emoji: "🍃",  color: "#f59e0b", members: 6103, points: 118900, rank: 2, change: -1 },
  { id: "3", name: "Dragon Ball",    emoji: "⚡",  color: "#ef4444", members: 5718, points: 105200, rank: 3, change: +1 },
  { id: "4", name: "Jujutsu Kaisen", emoji: "👁",  color: "#a855f7", members: 4455, points: 98700,  rank: 4, change: +3 },
  { id: "5", name: "Demon Slayer",   emoji: "🔥",  color: "#f43f5e", members: 3891, points: 87300,  rank: 5, change: -2 },
  { id: "6", name: "Bleach",         emoji: "⚔️",  color: "#06b6d4", members: 3294, points: 81100,  rank: 6, change: 0  },
  { id: "7", name: "Attack on Titan",emoji: "⛩️", color: "#64748b", members: 2987, points: 75400,  rank: 7, change: -1 },
  { id: "8", name: "Hunter x Hunter",emoji: "🎯",  color: "#22c55e", members: 2140, points: 62800,  rank: 8, change: +1 },
];

const WAR_LOG = [
  { attacker: "One Piece",  defender: "Naruto",       date: "May 28" },
  { attacker: "Dragon Ball",defender: "Bleach",        date: "May 21" },
  { attacker: "JJK",        defender: "Demon Slayer",  date: "May 14" },
];

const WRAP = { maxWidth: "860px", margin: "0 auto", padding: "40px 20px" };

export default function FactionsPage() {
  const [joined, setJoined] = useState<string | null>(null);

  return (
    <div style={WRAP}>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
          <Users size={26} color="#06b6d4" />
          <h1 className="heading-xl" style={{ fontSize: "32px", color: "white" }}>Factions</h1>
        </div>
        <p style={{ color: "#64748b", fontSize: "14px" }}>Pick your anime. Represent your fandom. Earn points in monthly Faction Wars.</p>
      </div>

      {/* War banner */}
      <div style={{ position: "relative", overflow: "hidden", borderRadius: "16px", background: "#101018", border: "1px solid rgba(124,58,237,0.3)", padding: "24px", marginBottom: "32px" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "200px", height: "200px", background: "rgba(124,58,237,0.08)", borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />
        <div style={{ position: "relative" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, color: "#f97316", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "6px" }}>June Faction War</p>
          <h2 className="heading-xl" style={{ fontSize: "24px", color: "white", marginBottom: "8px" }}>War begins June 1st</h2>
          <p style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.6, marginBottom: "12px" }}>
            Every debate win earns your faction 10 points. Every battle vote swing earns 1 point. Top faction at month end wins. Glory awaits.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Swords size={15} color="#7c3aed" />
            <span style={{ color: "#a78bfa", fontSize: "13px", fontWeight: 600 }}>Join before June 1st to participate</span>
          </div>
        </div>
      </div>

      {/* Two-column layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: "32px" }}>

        {/* Faction list */}
        <div>
          <h2 style={{ fontSize: "16px", fontWeight: 800, color: "white", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Trophy size={17} color="#f59e0b" /> Faction Rankings
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {FACTIONS.map(f => (
              <div
                key={f.id}
                style={{ background: "#101018", border: `1px solid ${joined === f.id ? f.color + "44" : "rgba(255,255,255,0.06)"}`, borderRadius: "12px", padding: "14px 16px", display: "flex", alignItems: "center", gap: "14px", transition: "border-color 0.15s" }}
              >
                {/* Rank */}
                <div style={{ width: "28px", textAlign: "center", flexShrink: 0 }}>
                  {f.rank === 1
                    ? <Crown size={18} color="#f59e0b" />
                    : <span style={{ color: "#475569", fontWeight: 700, fontSize: "13px" }}>#{f.rank}</span>
                  }
                </div>

                {/* Emoji + name */}
                <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>
                  {f.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 700, color: "white", fontSize: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</p>
                  <p style={{ fontSize: "11px", color: "#64748b" }}>{f.members.toLocaleString()} members</p>
                </div>

                {/* Points */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontWeight: 800, color: "white", fontSize: "14px" }}>{(f.points / 1000).toFixed(1)}K</p>
                  <p style={{ fontSize: "10px", fontWeight: 600, color: f.change > 0 ? "#22c55e" : f.change < 0 ? "#ef4444" : "#475569" }}>
                    {f.change > 0 ? "▲" : f.change < 0 ? "▼" : "—"} {Math.abs(f.change)} this month
                  </p>
                </div>

                {/* Join */}
                <button
                  onClick={() => setJoined(joined === f.id ? null : f.id)}
                  style={{
                    fontSize: "12px", fontWeight: 700, padding: "6px 14px", borderRadius: "8px", cursor: "pointer", flexShrink: 0,
                    border: `1px solid ${f.color}`,
                    background: joined === f.id ? `${f.color}18` : "transparent",
                    color: joined === f.id ? f.color : f.color,
                    transition: "all 0.15s",
                  }}
                >
                  {joined === f.id ? "Joined ✓" : "Join"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <h2 style={{ fontSize: "16px", fontWeight: 800, color: "white", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Swords size={17} color="#ef4444" /> Recent Wars
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" }}>
            {WAR_LOG.map((w, i) => (
              <div key={i} style={{ background: "#101018", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "11px", color: "#475569" }}>{w.date}</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "#22c55e" }}>WIN</span>
                </div>
                <p style={{ fontSize: "13px", color: "white" }}>
                  <span style={{ color: "#f97316" }}>{w.attacker}</span>
                  <span style={{ color: "#475569" }}> defeated </span>
                  <span style={{ color: "#64748b" }}>{w.defender}</span>
                </p>
              </div>
            ))}
          </div>

          {joined ? (() => {
            const f = FACTIONS.find(x => x.id === joined)!;
            return (
              <div style={{ background: "#101018", border: `1px solid ${f.color}44`, borderRadius: "14px", padding: "20px", textAlign: "center" }}>
                <span style={{ fontSize: "36px", display: "block", marginBottom: "10px" }}>{f.emoji}</span>
                <p style={{ fontWeight: 800, color: "white", marginBottom: "4px" }}>{f.name}</p>
                <p style={{ fontSize: "12px", color: f.color, fontWeight: 600 }}>{f.members.toLocaleString()} members strong</p>
              </div>
            );
          })() : (
            <div style={{ background: "#101018", border: "1px solid rgba(124,58,237,0.25)", borderRadius: "14px", padding: "20px", textAlign: "center" }}>
              <span style={{ fontSize: "32px", display: "block", marginBottom: "10px" }}>⚔️</span>
              <p style={{ fontWeight: 700, color: "white", fontSize: "14px", marginBottom: "4px" }}>No faction yet</p>
              <p style={{ fontSize: "12px", color: "#64748b" }}>Pick your side and fight.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
