import { Trophy, Flame, Swords, Zap, TrendingUp, Star } from "lucide-react";
import { RANKS, getNextRank } from "@/lib/ranks";
import type { RankKey } from "@/lib/ranks";

const PROFILE = {
  id: "1",
  name: "GojoBestsensei",
  bio: "The honored one. Strongest sorcerer. Anime is my battleground.",
  rank: "SAGE" as RankKey,
  points: 24800,
  elo: 2180,
  wins: 142,
  losses: 38,
  debateStreak: 9,
  faction: { name: "Jujutsu Kaisen", emoji: "👁", color: "#a855f7" },
  favoriteAnime: "Jujutsu Kaisen",
  favoriteCharacter: "Gojo Satoru",
  recentBattles: [
    { opponent: "MadaraSimp99", result: "WIN",  pts: +80, topic: "Gojo vs Madara" },
    { opponent: "NarutoSensei", result: "WIN",  pts: +65, topic: "JJK vs Naruto quality" },
    { opponent: "PowerScaler",  result: "LOSS", pts: -40, topic: "Goku vs Saitama" },
    { opponent: "IchigoFan99",  result: "WIN",  pts: +55, topic: "Best swordfighter" },
  ],
  bestArguments: [
    { content: "Infinity makes him literally untouchable. Madara can't hit what he can't touch.", upvotes: 892 },
    { content: "Gojo's reverse cursed technique gives him infinite stamina. Madara gets tired, Gojo never does.", upvotes: 521 },
  ],
};

const WRAP = { maxWidth: "860px", margin: "0 auto", padding: "40px 20px" };
const CARD = { background: "#101018", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px" };

export default function ProfilePage() {
  const rankData = RANKS[PROFILE.rank];
  const nextRank = getNextRank(PROFILE.rank);
  const winRate = Math.round((PROFILE.wins / (PROFILE.wins + PROFILE.losses)) * 100);
  const progress = nextRank ? Math.min(100, Math.round((PROFILE.points / nextRank.pointsNeeded) * 100)) : 100;

  return (
    <div style={WRAP}>
      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "24px" }}>

        {/* ─── Left column ─── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Profile card */}
          <div style={{ ...CARD, padding: "28px 20px", textAlign: "center" }}>
            {/* Avatar */}
            <div style={{ position: "relative", width: "72px", margin: "0 auto 16px" }}>
              <div style={{ width: "72px", height: "72px", borderRadius: "50%", border: `2px solid ${rankData.color}`, background: `${rankData.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "28px", color: "white" }}>
                {PROFILE.name[0]}
              </div>
              {PROFILE.debateStreak > 0 && (
                <div style={{ position: "absolute", bottom: "-2px", right: "-2px", width: "26px", height: "26px", borderRadius: "50%", background: "#f97316", border: "2px solid #08080d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800, color: "white" }}>
                  {PROFILE.debateStreak}🔥
                </div>
              )}
            </div>

            <h1 style={{ fontWeight: 800, fontSize: "18px", color: "white", marginBottom: "6px" }}>{PROFILE.name}</h1>
            <span className="rank-badge" style={{ color: rankData.color, background: `${rankData.color}18`, border: `1px solid ${rankData.color}30` }}>
              {rankData.emoji} {rankData.label}
            </span>
            <p style={{ color: "#64748b", fontSize: "13px", lineHeight: 1.6, marginTop: "12px" }}>{PROFILE.bio}</p>

            {/* Faction */}
            <div style={{ marginTop: "16px", padding: "10px", borderRadius: "10px", background: `${PROFILE.faction.color}12`, border: `1px solid ${PROFILE.faction.color}28`, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              <span style={{ fontSize: "18px" }}>{PROFILE.faction.emoji}</span>
              <span style={{ fontWeight: 700, fontSize: "13px", color: PROFILE.faction.color }}>{PROFILE.faction.name}</span>
            </div>
          </div>

          {/* Rank progress */}
          <div style={{ ...CARD, padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>Rank Progress</span>
              <span style={{ fontSize: "11px", color: nextRank ? "#64748b" : "#f59e0b" }}>
                {nextRank ? `${PROFILE.points.toLocaleString()} / ${nextRank.pointsNeeded.toLocaleString()}` : "MAX RANK"}
              </span>
            </div>
            <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: rankData.color, borderRadius: "4px", transition: "width 0.5s" }} />
            </div>
            {nextRank && (
              <p style={{ fontSize: "10px", color: "#475569", marginTop: "6px", textAlign: "center" }}>
                {(nextRank.pointsNeeded - PROFILE.points).toLocaleString()} pts until {RANKS[nextRank.rank].emoji} {RANKS[nextRank.rank].label}
              </p>
            )}
          </div>

          {/* Represents */}
          <div style={{ ...CARD, padding: "16px" }}>
            <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, marginBottom: "12px" }}>Represents</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Star size={14} color="#f59e0b" />
                <span style={{ fontSize: "13px", color: "white" }}>{PROFILE.favoriteAnime}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Swords size={14} color="#7c3aed" />
                <span style={{ fontSize: "13px", color: "white" }}>{PROFILE.favoriteCharacter}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Right column ─── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px" }}>
            {[
              { label: "Points",  value: PROFILE.points.toLocaleString(), icon: Trophy,     color: "#f59e0b" },
              { label: "Win Rate",value: `${winRate}%`,                   icon: TrendingUp, color: "#22c55e" },
              { label: "ELO",     value: PROFILE.elo.toLocaleString(),    icon: Zap,        color: "#7c3aed" },
              { label: "Streak",  value: `${PROFILE.debateStreak}🔥`,     icon: Flame,      color: "#f97316" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} style={{ ...CARD, padding: "16px", textAlign: "center" }}>
                <Icon size={18} color={color} style={{ display: "block", margin: "0 auto 8px" }} />
                <p style={{ fontWeight: 800, color: "white", fontSize: "18px", lineHeight: 1.1 }}>{value}</p>
                <p style={{ fontSize: "10px", color: "#475569", marginTop: "4px" }}>{label}</p>
              </div>
            ))}
          </div>

          {/* W/L */}
          <div style={{ ...CARD, padding: "18px" }}>
            <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, marginBottom: "14px" }}>Battle Record</p>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ textAlign: "center", flex: 1 }}>
                <p style={{ fontWeight: 800, fontSize: "28px", color: "#22c55e", lineHeight: 1 }}>{PROFILE.wins}</p>
                <p style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Wins</p>
              </div>
              <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.06)" }} />
              <div style={{ textAlign: "center", flex: 1 }}>
                <p style={{ fontWeight: 800, fontSize: "28px", color: "#ef4444", lineHeight: 1 }}>{PROFILE.losses}</p>
                <p style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Losses</p>
              </div>
              <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.06)" }} />
              <div style={{ flex: 2 }}>
                <div style={{ height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "4px", overflow: "hidden", marginBottom: "6px" }}>
                  <div style={{ height: "100%", width: `${winRate}%`, background: "#22c55e" }} />
                </div>
                <p style={{ fontSize: "11px", color: "#64748b", textAlign: "center" }}>{winRate}% win rate</p>
              </div>
            </div>
          </div>

          {/* Recent debates */}
          <div style={{ ...CARD, padding: "18px" }}>
            <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, marginBottom: "14px" }}>Recent Debates</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {PROFILE.recentBattles.map((b, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: i < PROFILE.recentBattles.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                  <span style={{ fontSize: "11px", fontWeight: 800, padding: "2px 8px", borderRadius: "5px", background: b.result === "WIN" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)", color: b.result === "WIN" ? "#22c55e" : "#ef4444" }}>
                    {b.result}
                  </span>
                  <span style={{ fontSize: "13px", color: "#94a3b8", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.topic}</span>
                  <span style={{ fontSize: "11px", color: "#475569" }}>vs {b.opponent}</span>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: b.pts > 0 ? "#22c55e" : "#ef4444", flexShrink: 0 }}>
                    {b.pts > 0 ? "+" : ""}{b.pts}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Best arguments */}
          <div style={{ ...CARD, padding: "18px" }}>
            <p style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Star size={11} color="#f59e0b" /> Best Arguments
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PROFILE.bestArguments.map((a, i) => (
                <div key={i} style={{ background: "#08080d", borderRadius: "10px", padding: "14px" }}>
                  <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.6 }}>{a.content}</p>
                  <p style={{ fontSize: "11px", color: "#f59e0b", marginTop: "8px" }}>👍 {a.upvotes.toLocaleString()} upvotes</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
