import { cn } from "@/lib/utils";
import { RANKS, type RankKey } from "@/lib/ranks";

interface RankBadgeProps {
  rank: RankKey;
  className?: string;
}

export function RankBadge({ rank, className }: RankBadgeProps) {
  const data = RANKS[rank];
  return (
    <span
      className={cn("rank-badge", className)}
      style={{ color: data.color, background: `${data.color}20`, border: `1px solid ${data.color}44` }}
    >
      {data.emoji} {data.label}
    </span>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function Badge({ children, color = "#7c3aed", className }: BadgeProps) {
  return (
    <span
      className={cn("rank-badge", className)}
      style={{ color, background: `${color}20`, border: `1px solid ${color}44` }}
    >
      {children}
    </span>
  );
}
