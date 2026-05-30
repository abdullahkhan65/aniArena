"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Swords, Flame, Users, Trophy, Zap, User, LogIn } from "lucide-react";

const NAV = [
  { href: "/battles",     label: "Battles",   icon: Swords },
  { href: "/debates",     label: "Debates",   icon: Zap },
  { href: "/factions",    label: "Factions",  icon: Users },
  { href: "/hot-takes",   label: "Hot Takes", icon: Flame },
  { href: "/leaderboard", label: "Ranks",     icon: Trophy },
];

export default function Navbar({ session }: { session: any }) {
  const path = usePathname();

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      borderBottom: "1px solid #1d1d2e",
      background: "rgba(13,13,20,0.97)",
      backdropFilter: "blur(16px)",
    }}>
      <div style={{ maxWidth: "1060px", margin: "0 auto", padding: "0 24px", height: "50px", display: "flex", alignItems: "center", gap: "8px" }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", marginRight: "12px", flexShrink: 0, display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "26px", height: "26px", borderRadius: "7px", background: "linear-gradient(135deg, #7c3aed, #22d3ee)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Swords size={12} color="white" />
          </div>
          <span className="font-display" style={{ fontWeight: 800, fontSize: "17px", color: "white", letterSpacing: "-0.01em" }}>aniArena</span>
        </Link>

        {/* Nav */}
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = path === href || path.startsWith(href + "/");
          return (
            <Link key={href} href={href} style={{ textDecoration: "none" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: "5px",
                padding: "5px 10px", borderRadius: "7px",
                fontSize: "13px", fontWeight: 500,
                color: active ? "#e2e8f0" : "#475569",
                background: active ? "rgba(255,255,255,0.06)" : "transparent",
                transition: "all 0.12s",
              }}>
                <Icon size={13} />
                <span style={{ display: "none" }} className="nav-text">{label}</span>
              </div>
            </Link>
          );
        })}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Online indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "5px", marginRight: "12px" }}>
          <span className="live-dot" style={{ width: "5px", height: "5px" }} />
          <span style={{ fontSize: "11px", color: "#334155", fontWeight: 500 }}>2,341 online</span>
        </div>

        {/* Auth */}
        {session ? (
          <Link href={`/profile/${session.user.id}`} style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", padding: "5px 10px", borderRadius: "7px", cursor: "pointer" }}>
              {session.user.image
                ? <img src={session.user.image} alt="" style={{ width: "22px", height: "22px", borderRadius: "50%" }} />
                : <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(124,58,237,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}><User size={11} color="#a78bfa" /></div>
              }
              <span style={{ fontSize: "12px", color: "#64748b" }}>{session.user.name?.split(" ")[0]}</span>
            </div>
          </Link>
        ) : (
          <Link href="/login" style={{ textDecoration: "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#7c3aed", color: "white", fontSize: "12px", fontWeight: 700, padding: "6px 14px", borderRadius: "7px" }}>
              <LogIn size={12} /> Sign in
            </div>
          </Link>
        )}
      </div>

      <style>{`
        @media (min-width: 680px) { .nav-text { display: block !important; } }
      `}</style>
    </nav>
  );
}
