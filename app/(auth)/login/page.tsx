"use client";
import { signIn } from "next-auth/react";
import { Swords } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-16 arena-grid">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] flex items-center justify-center mx-auto mb-4 glow-primary">
            <Swords size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-black gradient-text">aniArena</h1>
          <p className="text-[#64748b] text-sm mt-2">Enter the arena. Prove your worth.</p>
        </div>

        {/* Card */}
        <div className="bg-[#13131a] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <h2 className="text-white font-bold text-center text-lg mb-6">Choose your faction</h2>

          {/* Discord */}
          <button
            onClick={() => signIn("discord", { callbackUrl: "/" })}
            className="w-full flex items-center justify-center gap-3 bg-[#5865F2] hover:bg-[#4752c4] text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 hover:shadow-[0_0_20px_rgba(88,101,242,0.4)] cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 71 55" fill="currentColor">
              <path d="M60.1 4.9A58.6 58.6 0 0 0 45.6.7a.2.2 0 0 0-.2.1 40.8 40.8 0 0 0-1.8 3.7 54.1 54.1 0 0 0-16.3 0A37.9 37.9 0 0 0 25.4.8a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 10.7 4.9a.2.2 0 0 0-.1.1C1.5 18.1-1 31 .3 43.7a.2.2 0 0 0 .1.1 58.9 58.9 0 0 0 17.8 9 .2.2 0 0 0 .2-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.8 38.8 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1-.8a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.8a.2.2 0 0 1 0 .4 36.1 36.1 0 0 1-5.6 2.6.2.2 0 0 0-.1.3c1 2 2.2 4 3.6 5.9a.2.2 0 0 0 .2.1 58.7 58.7 0 0 0 17.9-9 .2.2 0 0 0 .1-.1c1.5-15.7-2.5-29.5-10.5-41.7a.2.2 0 0 0-.1-.1zM23.7 35.8c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.2 6.4 7.2 0 4-2.8 7.2-6.4 7.2zm23.6 0c-3.5 0-6.4-3.2-6.4-7.2s2.8-7.2 6.4-7.2c3.6 0 6.5 3.2 6.4 7.2 0 4-2.8 7.2-6.4 7.2z" />
            </svg>
            Continue with Discord
          </button>

          {/* Google */}
          <button
            onClick={() => signIn("google", { callbackUrl: "/" })}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3 px-4 rounded-xl transition-all duration-200 cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 488 512" fill="currentColor">
              <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
            </svg>
            Continue with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.06]" />
            </div>
            <div className="relative flex justify-center text-xs text-[#64748b] bg-[#13131a] px-2 w-fit mx-auto">
              Why these?
            </div>
          </div>

          <p className="text-[#64748b] text-xs text-center leading-relaxed">
            Anime fans live on Discord. We meet you where you are.
            No passwords. No email verification. Just vibes.
          </p>
        </div>

        <p className="text-center text-[#475569] text-xs mt-6">
          By entering, you agree to fight honorably.{" "}
          <Link href="/" className="text-[#7c3aed] hover:underline">Return to spectator mode →</Link>
        </p>
      </div>
    </div>
  );
}
