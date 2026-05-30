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
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      background: "rgba(8,8,13,0.95)",
      backdropFilter: "blur(12px)",
    }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 20px", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>

        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", flexShrink: 0 }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg, #7c3aed, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Swords size={13} color="white" />
          </div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: "16px", color: "white", letterSpacing: "-0.01em" }}>
            aniArena
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "2px", overflow: "hidden" }}>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  padding: "6px 10px", borderRadius: "8px",
                  fontSize: "12px", fontWeight: 600, textDecoration: "none",
                  letterSpacing: "0.01em", whiteSpace: "nowrap",
                  color: active ? "white" : "#475569",
                  background: active ? "rgba(255,255,255,0.07)" : "transparent",
                  transition: "all 0.15s",
                }}
              >
                <Icon size={13} />
                <span style={{ display: "none" }} className="nav-label">{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Auth */}
        <div style={{ flexShrink: 0 }}>
          {session ? (
            <Link href={`/profile/${session.user.id}`} style={{ textDecoration: "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "5px 10px", borderRadius: "8px", cursor: "pointer" }}>
                {session.user.image ? (
                  <img src={session.user.image} alt="" style={{ width: "24px", height: "24px", borderRadius: "50%" }} />
                ) : (
                  <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "rgba(124,58,237,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <User size={12} color="#a78bfa" />
                  </div>
                )}
              </div>
            </Link>
          ) : (
            <Link
              href="/login"
              style={{
                display: "flex", alignItems: "center", gap: "6px",
                background: "#7c3aed", color: "white",
                fontSize: "12px", fontWeight: 700,
                padding: "7px 14px", borderRadius: "8px",
                textDecoration: "none", transition: "background 0.15s",
              }}
            >
              <LogIn size={12} />
              Enter
            </Link>
          )}
        </div>
      </div>

      {/* Nav labels on md+ — injected via CSS */}
      <style>{`
        @media (min-width: 768px) {
          .nav-label { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
