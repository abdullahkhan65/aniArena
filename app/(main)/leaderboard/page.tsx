import { Trophy, Crown, Flame, Zap, TrendingUp } from "lucide-react";
import { RANKS } from "@/lib/ranks";
import type { RankKey } from "@/lib/ranks";

const LEADERS = [
  { rank: 1,  name: "GojoBestsensei",  points: 24800, wins: 142, elo: 2180, streak: 9,  faction: "JJK",       rankKey: "SAGE"  as RankKey },
  { rank: 2,  name: "NarutoSensei",    points: 19200, wins: 118, elo: 1990, streak: 6,  faction: "Naruto",    rankKey: "KAGE"  as RankKey },
  { rank: 3,  name: "GrandLineKing",   points: 17400, wins: 105, elo: 1870, streak: 4,  faction: "One Piece", rankKey: "KAGE"  as RankKey },
  { rank: 4,  name: "MadaraSimp99",    points: 15100, wins: 94,  elo: 1820, streak: 11, faction: "Naruto",    rankKey: "KAGE"  as RankKey },
  { rank: 5,  name: "SaiyajinPride",   points: 13800, wins: 87,  elo: 1760, streak: 3,  faction: "DB",        rankKey: "ANBU"  as RankKey },
  { rank: 6,  name: "ZoldyckFan",      points: 12100, wins: 79,  elo: 1690, streak: 2,  faction: "HxH",       rankKey: "ANBU"  as RankKey },
  { rank: 7,  name: "OldSchoolWeeb",   points: 10900, wins: 73,  elo: 1620, streak: 0,  faction: "Naruto",    rankKey: "ANBU"  as RankKey },
  { rank: 8,  name: "IchigoFan99",     points: 9800,  wins: 64,  elo: 1540, streak: 5,  faction: "Bleach",    rankKey: "ANBU"  as RankKey },
  { rank: 9,  name: "SharinganKing",   points: 8700,  wins: 58,  elo: 1490, streak: 1,  faction: "Naruto",    rankKey: "JONIN" as RankKey },
  { rank: 10, name: "PowerScaler42",   points: 7600,  wins: 51,  elo: 1410, streak: 3,  faction: "DB",        rankKey: "JONIN" as RankKey },
];

const MEDALS = ["🥇", "🥈", "🥉"];
const WEEKLY = [
  { name: "MadaraSimp99",   pts: 840, faction: "Naruto" },
  { name: "GojoBestsensei", pts: 720, faction: "JJK"    },
  { name: "IchigoFan99",    pts: 610, faction: "Bleach"  },
];

const WRAP = { maxWidth: "860px", margin: "0 auto", padding: "40px 20px" };

const PODIUM_HEIGHTS = ["100px", "130px", "84px"]; // 2nd, 1st, 3rd

export default function LeaderboardPage() {
  const top3 = LEADERS.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]]; // 2nd, 1st, 3rd

  return (
    <div style={WRAP}>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
          <Trophy size={26} color="#f59e0b" />
          <h1 className="heading-xl" style={{ fontSize: "32px", color: "white" }}>Hall of Fame</h1>
        </div>
        <p style={{ color: "#64748b", fontSize: "14px" }}>The greatest debaters in the arena. Earned through wins, arguments, and pure knowledge.</p>
      </div>

      {/* Podium */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "36px" }}>
        {podiumOrder.map((user, i) => {
          const podiumRank = [2, 1, 3][i];
          const rankData = RANKS[user.rankKey];
          const podiumColors = ["rgba(148,163,184,0.12)", "rgba(245,158,11,0.15)", "rgba(249,115,22,0.12)"];
          const borderColors = ["#94a3b8", "#f59e0b", "#f97316"];
          return (
            <div key={user.name} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              {podiumRank === 1 && <Crown size={22} color="#f59e0b" style={{ marginBottom: "8px" }} />}
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(124,58,237,0.2)", border: `2px solid ${rankData.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "20px", color: "white", marginBottom: "8px" }}>
                {user.name[0]}
              </div>
              <p style={{ fontWeight: 700, fontSize: "12px", color: "white", textAlign: "center", marginBottom: "4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", width: "100%" }}>
                {user.name}
              </p>
              <span className="rank-badge" style={{ color: rankData.color, background: `${rankData.color}18`, border: `1px solid ${rankData.color}30`, marginBottom: "4px" }}>
                {rankData.emoji} {rankData.label}
              </span>
              <p style={{ fontSize: "11px", color: "#f59e0b", fontWeight: 700, marginBottom: "8px" }}>{user.points.toLocaleString()} pts</p>
              <div style={{ width: "100%", height: PODIUM_HEIGHTS[i], borderRadius: "10px 10px 0 0", background: podiumColors[i], borderTop: `2px solid ${borderColors[i]}`, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "10px" }}>
                <span style={{ fontSize: "24px" }}>{MEDALS[podiumRank - 1]}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two-column */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: "32px" }}>

        {/* Full list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {LEADERS.map(user => {
            const rankData = RANKS[user.rankKey];
            return (
              <div key={user.name} style={{ background: "#101018", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "28px", textAlign: "center", flexShrink: 0 }}>
                  {user.rank <= 3
                    ? <span style={{ fontSize: "18px" }}>{MEDALS[user.rank - 1]}</span>
                    : <span style={{ color: "#475569", fontWeight: 700, fontSize: "13px" }}>#{user.rank}</span>
                  }
                </div>
                <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(124,58,237,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#a78bfa", flexShrink: 0 }}>
                  {user.name[0]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 700, color: "white", fontSize: "13px" }}>{user.name}</span>
                    <span className="rank-badge" style={{ color: rankData.color, background: `${rankData.color}18`, border: `1px solid ${rankData.color}30` }}>
                      {rankData.emoji} {rankData.label}
                    </span>
                    <span style={{ fontSize: "10px", color: "#334155" }}>{user.faction}</span>
                  </div>
                  <div style={{ display: "flex", gap: "10px", marginTop: "2px", fontSize: "11px", color: "#475569" }}>
                    <span>{user.wins}W</span>
                    <span style={{ color: "#6d28d9" }}>{user.elo} ELO</span>
                    {user.streak > 0 && (
                      <span style={{ color: "#f97316", display: "flex", alignItems: "center", gap: "3px" }}>
                        <Flame size={9} /> {user.streak} streak
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontWeight: 800, color: "white", fontSize: "14px" }}>{user.points.toLocaleString()}</p>
                  <p style={{ fontSize: "10px", color: "#475569" }}>pts</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Weekly */}
          <div>
            <h2 style={{ fontSize: "15px", fontWeight: 800, color: "white", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <TrendingUp size={15} color="#22c55e" /> This Week
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {WEEKLY.map((u, i) => (
                <div key={u.name} style={{ background: "#101018", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "10px 12px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "16px" }}>{MEDALS[i]}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, color: "white", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.name}</p>
                    <p style={{ fontSize: "10px", color: "#475569" }}>{u.faction}</p>
                  </div>
                  <span style={{ color: "#22c55e", fontWeight: 700, fontSize: "12px" }}>+{u.pts}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rank guide */}
          <div>
            <h2 style={{ fontSize: "15px", fontWeight: 800, color: "white", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Zap size={15} color="#06b6d4" /> Rank Guide
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {(["GENIN","CHUNIN","JONIN","ANBU","KAGE","SAGE"] as RankKey[]).map(key => {
                const r = RANKS[key];
                return (
                  <div key={key} style={{ background: "#101018", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px" }}>{r.emoji} <span style={{ color: "white", fontWeight: 700, fontSize: "12px" }}>{r.label}</span></span>
                    <span style={{ fontSize: "10px", color: "#475569" }}>{r.min.toLocaleString()}+ pts</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
