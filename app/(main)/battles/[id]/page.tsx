"use client";
import { useState } from "react";
import { Clock, Users, MessageSquare, ThumbsUp, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";

// Normally fetched from DB; static for MVP
const BATTLE = {
  id: "1",
  type: "CHARACTER",
  sideA: "Gojo Satoru",
  sideB: "Madara Uchiha",
  votesA: 14823,
  votesB: 11204,
  endsIn: "9h 42m",
  emojiA: "👁️",
  emojiB: "🌀",
  context: "Two of the most powerful shinobi/sorcerers ever conceived. Gojo with his Infinity and Six Eyes vs Madara with his Complete Susanoo and Rinne-Sharingan. Who takes the W?",
};

const ARGUMENTS = [
  { id: "1", author: "GojoBestsensei", side: "A", content: "Infinity makes him literally untouchable. Madara can't hit what he can't touch. And with Hollow Purple, it's GG.", upvotes: 892, time: "2h ago" },
  { id: "2", author: "MadaraSimp99", side: "B", content: "Madara with Rinne-Sharingan casually created a moon. Gojo can't sustain Hollow Purple and gets infinite tsukuyomi'd.", upvotes: 743, time: "3h ago" },
  { id: "3", author: "ChadNinja", side: "A", content: "Gojo's reverse cursed technique gives him infinite stamina. Madara gets tired, Gojo never does.", upvotes: 521, time: "4h ago" },
  { id: "4", author: "PowerScaler", side: "B", content: "Perfect Susanoo alone is country-level. Gojo is building-level at best. The AP gap is massive.", upvotes: 487, time: "5h ago" },
];

export default function BattleDetailPage() {
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const [argument, setArgument] = useState("");
  const total = BATTLE.votesA + BATTLE.votesB;
  const pA = Math.round((BATTLE.votesA / total) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#64748b] mb-8">
        <Link href="/battles" className="hover:text-white transition-colors">Battles</Link>
        <ChevronRight size={14} />
        <span className="text-white">{BATTLE.sideA} vs {BATTLE.sideB}</span>
      </div>

      {/* Battle card */}
      <div className="bg-[#13131a] border border-white/[0.08] rounded-2xl p-6 sm:p-8 mb-8">
        {/* Timer */}
        <div className="flex justify-end mb-4">
          <span className="text-xs text-[#f97316] font-semibold flex items-center gap-1">
            <Clock size={12} /> {BATTLE.endsIn} left
          </span>
        </div>

        {/* Fighters */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <button
            onClick={() => setVoted("A")}
            className={`flex-1 text-center rounded-2xl p-4 border-2 transition-all duration-200 cursor-pointer ${
              voted === "A"
                ? "border-[#7c3aed] bg-[#7c3aed]/20"
                : "border-transparent hover:border-[#7c3aed]/40 hover:bg-[#7c3aed]/5"
            }`}
          >
            <div className={`w-20 h-20 sm:w-28 sm:h-28 mx-auto rounded-2xl bg-[#7c3aed]/20 border border-[#7c3aed]/30 flex items-center justify-center mb-3 ${voted !== "A" ? "float" : ""}`}>
              <span className="text-4xl sm:text-5xl">{BATTLE.emojiA}</span>
            </div>
            <p className="font-black text-white text-base sm:text-xl mb-1">{BATTLE.sideA}</p>
            <p className="text-[#a78bfa] text-sm">{BATTLE.votesA.toLocaleString()} votes</p>
            {voted === "A" && <p className="text-[#7c3aed] text-xs font-bold mt-2">✓ Your pick</p>}
          </button>

          <div className="vs-badge">VS</div>

          <button
            onClick={() => setVoted("B")}
            className={`flex-1 text-center rounded-2xl p-4 border-2 transition-all duration-200 cursor-pointer ${
              voted === "B"
                ? "border-[#f97316] bg-[#f97316]/20"
                : "border-transparent hover:border-[#f97316]/40 hover:bg-[#f97316]/5"
            }`}
          >
            <div className={`w-20 h-20 sm:w-28 sm:h-28 mx-auto rounded-2xl bg-[#f97316]/20 border border-[#f97316]/30 flex items-center justify-center mb-3 ${voted !== "B" ? "float" : ""}`} style={{animationDelay: "1.5s"}}>
              <span className="text-4xl sm:text-5xl">{BATTLE.emojiB}</span>
            </div>
            <p className="font-black text-white text-base sm:text-xl mb-1">{BATTLE.sideB}</p>
            <p className="text-[#fb923c] text-sm">{BATTLE.votesB.toLocaleString()} votes</p>
            {voted === "B" && <p className="text-[#f97316] text-xs font-bold mt-2">✓ Your pick</p>}
          </button>
        </div>

        {/* Vote bar */}
        <div className="h-3 rounded-full overflow-hidden bg-white/5 flex mb-2">
          <div className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] transition-all duration-500" style={{ width: `${pA}%` }} />
          <div className="bg-gradient-to-r from-[#f97316] to-[#ef4444] flex-1" />
        </div>
        <div className="flex justify-between text-xs font-bold mb-1">
          <span className="text-[#a78bfa]">{pA}%</span>
          <span className="text-[#64748b] flex items-center gap-1"><Users size={11} /> {total.toLocaleString()} total votes</span>
          <span className="text-[#fb923c]">{100 - pA}%</span>
        </div>

        {/* Context */}
        <p className="text-[#64748b] text-sm mt-4 leading-relaxed border-t border-white/[0.06] pt-4">{BATTLE.context}</p>
      </div>

      {/* Arguments section */}
      <div className="mb-6">
        <h2 className="text-xl font-black text-white flex items-center gap-2 mb-4">
          <MessageSquare size={20} className="text-[#7c3aed]" />
          Arguments ({ARGUMENTS.length})
        </h2>

        {/* Submit argument */}
        <div className="bg-[#13131a] border border-white/[0.08] rounded-xl p-4 mb-4">
          <p className="text-xs text-[#64748b] mb-3">Drop your argument. Make it count.</p>
          <textarea
            value={argument}
            onChange={(e) => setArgument(e.target.value)}
            placeholder={`Argue for ${voted === "A" ? BATTLE.sideA : voted === "B" ? BATTLE.sideB : "your chosen side"}...`}
            className="w-full bg-[#0a0a0f] border border-white/[0.08] rounded-lg p-3 text-sm text-white placeholder:text-[#475569] resize-none outline-none focus:border-[#7c3aed]/50 transition-colors"
            rows={3}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-[#64748b]">
              {!voted && "Pick a side first to submit"}
            </span>
            <Button size="sm" variant="primary" disabled={!voted || !argument.trim()}>
              Submit Argument
            </Button>
          </div>
        </div>

        {/* Argument list */}
        <div className="space-y-3">
          {ARGUMENTS.map((arg) => (
            <div key={arg.id} className="bg-[#13131a] border border-white/[0.08] rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className={`w-1 rounded-full self-stretch flex-shrink-0 ${arg.side === "A" ? "bg-[#7c3aed]" : "bg-[#f97316]"}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-sm text-white">{arg.author}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${arg.side === "A" ? "text-[#a78bfa] bg-[#7c3aed]/20" : "text-[#fb923c] bg-[#f97316]/20"}`}>
                      {arg.side === "A" ? BATTLE.sideA : BATTLE.sideB}
                    </span>
                    <span className="text-[10px] text-[#475569] ml-auto">{arg.time}</span>
                  </div>
                  <p className="text-sm text-[#cbd5e1] leading-relaxed">{arg.content}</p>
                  <button className="flex items-center gap-1 text-xs text-[#64748b] hover:text-[#7c3aed] mt-2 transition-colors cursor-pointer">
                    <ThumbsUp size={12} /> {arg.upvotes.toLocaleString()}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
