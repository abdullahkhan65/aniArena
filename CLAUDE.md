# aniArena — CLAUDE.md

## Product Vision

**"The arena for anime arguments."**

A place where anime fans don't just discuss — they **debate**, **vote**, **form teams**, **represent fandoms**, **earn rankings**, and **compete in tournaments**.

Think: Reddit + Chess Elo + Discord + Anime Twitter.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) | Full-stack in one codebase, easy Vercel deploy |
| Language | TypeScript | Type safety across frontend + API |
| Styling | Tailwind CSS v4 | Rapid dark-theme UI |
| Animation | Framer Motion | Engaging battle/vote animations |
| Auth | NextAuth v4 (Google + Discord) | Anime fans live on Discord |
| Database | Prisma + PostgreSQL | Relational fits the social graph |
| State | Zustand | Lightweight client state |
| Icons | Lucide React | Consistent icon set |

---

## Architecture

```
app/
├── (auth)/login/          # Login page
├── (main)/
│   ├── page.tsx           # Landing page
│   ├── battles/           # Character & anime battles
│   ├── debates/           # Debate rooms + matchmaking
│   ├── factions/          # Team pages + wars
│   ├── hot-takes/         # Hot takes feed
│   ├── leaderboard/       # Global + weekly rankings
│   └── profile/[id]/      # User profile
├── api/
│   ├── auth/[...nextauth]/ # NextAuth
│   ├── battles/           # Battle CRUD + voting
│   ├── debates/           # Debate management
│   ├── factions/          # Faction logic
│   └── hot-takes/         # Hot takes CRUD
components/
├── ui/                    # Design system primitives
├── battles/               # Battle-specific components
├── debates/               # Debate components
└── layout/                # Nav, footer, sidebar
lib/
├── auth.ts                # NextAuth config
├── db.ts                  # Prisma client singleton
├── elo.ts                 # Elo rating algorithm
└── ranks.ts               # Rank thresholds + labels
prisma/
└── schema.prisma          # Full data model
```

---

## Design System

**Dark anime aesthetic.**

- Background: `#0a0a0f` (near-black with blue tint)
- Primary: `#7c3aed` (violet — power/energy)
- Accent: `#f97316` (orange — heat/fire)
- Cyan: `#06b6d4` (cool technique/skill)
- Gold: `#f59e0b` (rank/achievement)
- Danger: `#ef4444` (battle/loss)
- Font: System sans-serif, bold headings, tight tracking

**Rule:** Every screen should feel like it's alive. Hover states, vote animations, faction colors, rank badges — all contribute to the "arena" feel.

---

## MVP Features

### 1. Authentication
- Google OAuth
- Discord OAuth
- Email/magic link (future)

### 2. User Profile
- Favorite anime + character
- Rank (Genin → Chunin → Jonin → Kage → Sage)
- Elo rating (hidden, drives matchmaking)
- Win/loss/streak stats
- Faction membership

### 3. Character Battles
- Pre-seeded daily matchups (Naruto vs Ichigo, Gojo vs Madara, etc.)
- Debate thread per battle
- Community poll
- 24-hour battles with results

### 4. Anime Battles
- Series vs Series (AoT vs Death Note, etc.)
- Argument submission + community voting
- Points awarded to winning side's faction

### 5. Debate Rooms
- Matchmaking by skill + interest
- 3-phase debate: Opening → Rebuttal → Closing
- Community votes on winner
- Elo adjusts after result

### 6. Factions
- Team One Piece, Team Naruto, Team Bleach, Team Dragon Ball, etc.
- Monthly "Faction Wars" event
- Team leaderboard

### 7. Hot Takes Feed
- Short-form opinion posts
- Fire (agree) / Skull (horrible take) voting
- Most viral take rises to top

### 8. Daily Battle
- One featured battle per day, shown on homepage
- Drives daily return visits

---

## Rank System

| Rank | Points Required | Vibe |
|---|---|---|
| Genin | 0 | Just started |
| Chunin | 100 | Getting serious |
| Jonin | 500 | Respected debater |
| Anbu | 1,500 | Elite |
| Kage | 5,000 | Top tier |
| Sage | 15,000 | Legendary |

Points earned from: wins, best argument votes, debate streaks, faction war contributions.

---

## Elo Rating

Standard Elo, K=32 for new users (<30 debates), K=16 after.

```
Expected = 1 / (1 + 10^((opponentElo - myElo) / 400))
NewElo = oldElo + K * (actual - expected)
```

Drives matchmaking — same skill level opponents.

---

## Engagement Loops

1. **Daily Battle** — opens a new battle every day at midnight UTC
2. **Hot Takes** — viral content that drives shares
3. **Faction Wars** — monthly, triggers team coordination
4. **Debate Challenges** — any post can become a challenge
5. **Rank Progress** — progress bar always visible

---

## Environment Variables

```env
DATABASE_URL=postgresql://...
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
DISCORD_CLIENT_ID=...
DISCORD_CLIENT_SECRET=...
```

---

## Commands

```bash
npm run dev        # Start dev server
npm run build      # Production build
npx prisma studio  # DB browser
npx prisma db push # Push schema changes
npx prisma db seed # Seed battles + factions
```

---

## Monetization (Post-MVP)

Do NOT monetize early. Reach engagement first. Then:
- **Premium** — animated profile badges, custom avatars, advanced stats
- **Team Passes** — special faction cosmetics
- **Tournament Entry** — competitive debate leagues
