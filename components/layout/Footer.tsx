import Link from "next/link";
import { Swords } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "36px 0" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 20px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "22px", height: "22px", borderRadius: "6px", background: "linear-gradient(135deg, #7c3aed, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Swords size={11} color="white" />
          </div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: "13px", color: "white" }}>aniArena</span>
          <span style={{ color: "#334155", fontSize: "11px" }}>· The arena for anime arguments</span>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          {[["Battles", "/battles"], ["Debates", "/debates"], ["Factions", "/factions"], ["Ranks", "/leaderboard"]].map(([label, href]) => (
            <Link key={href} href={href} style={{ color: "#334155", fontSize: "12px", textDecoration: "none" }}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
