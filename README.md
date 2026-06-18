# Portfolii

A personal developer portfolio with a public showcase site and an admin CMS that drives every section. Built so adding a project, skill, or experience from the dashboard appears on the public site instantly — no code changes.

> Stack: Next.js 15 (App Router), TypeScript, Tailwind v4, Framer Motion, React Three Fiber, Prisma, Supabase (Postgres + Storage), NextAuth v5.

---

## Features

**Public site**
- Animated 3D hero scene (R3F + drei)
- Featured projects grid with glass cards + hover lift
- Skills galaxy — hover any node to inspect; auto-rotates
- Experience timeline
- Achievements grid
- Contact section

**Admin dashboard** (`/admin`, password-protected)
- Stats overview
- Hero editor (with image upload)
- CRUD for Projects, Experience, Skills, Achievements
- Image uploads land in Supabase Storage
- Saving any record revalidates public pages

**Accessibility / perf**
- Honors `prefers-reduced-motion` — 3D scenes are replaced with static gradients
- Detects low-end devices (≤2 cores or ≤1 GB) and skips R3F
- All public pages are RSCs with ISR (`revalidate = 60`)

---

## Getting started

### 1. Install

```bash
pnpm install     # or npm install / yarn
```

### 2. Configure env

```bash
cp .env.example .env
```

Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — Supabase → Project Settings → API
- `DATABASE_URL` — pooled connection (port **6543**, with `?pgbouncer=true&connection_limit=1`)
- `DIRECT_URL` — direct connection (port **5432**), used only for migrations
- `NEXTAUTH_SECRET` — `openssl rand -base64 32`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — the single admin login (seeded into the DB)

### 3. Create the storage bucket

In Supabase Studio → Storage → "New bucket" → name it `portfolio` (or change `SUPABASE_STORAGE_BUCKET`) → set it **public**.

### 4. Apply schema + seed

```bash
pnpm db:migrate     # creates tables in Supabase
pnpm db:seed        # creates admin user + sample content
```

### 5. Run

```bash
pnpm dev
```

- Public site: http://localhost:3000
- Admin: http://localhost:3000/admin (sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`)

---

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Next dev server |
| `pnpm build` | Prisma generate + Next build |
| `pnpm start` | Production server |
| `pnpm typecheck` | TS strict check |
| `pnpm db:migrate` | Run Prisma migrations against Supabase |
| `pnpm db:deploy` | Apply migrations in CI/prod (no prompts) |
| `pnpm db:seed` | Seed admin + sample content |
| `pnpm db:studio` | Prisma Studio GUI |

---

## Folder structure

```
src/
  app/
    (public)/        # public website routes
    admin/
      login/         # bare login page (no sidebar)
      (dash)/        # sidebar + auth-guarded admin pages
    api/auth/        # NextAuth route handler
  components/
    ui/              # Button, Card, Input, Section, Badge, MotionFadeIn
    sections/        # Hero, FeaturedProjects, Timeline, Achievements, Contact, Nav, Footer
    three/           # R3F scenes (HeroScene, SkillsGalaxy)
    admin/           # Sidebar, forms, DeleteButton
  lib/               # db, auth, supabase, utils
  actions/           # server actions for hero, projects, experience, skills, achievements, upload
  hooks/             # useReducedMotionSafe
  types/             # Prisma model re-exports + NextAuth augments
prisma/
  schema.prisma
  seed.ts
```

---

## Deployment (Vercel)

1. Push the repo to GitHub.
2. In Vercel → New Project → import the repo.
3. Add every env var from `.env.example` to the Vercel project (use the **pooled** `DATABASE_URL` with `pgbouncer=true&connection_limit=1`; keep `DIRECT_URL` as the direct one for migrations).
4. The default build command (`pnpm build`) runs `prisma generate && next build`.
5. After the first deploy, run migrations once: `pnpm db:deploy` (locally with prod env vars) — or wire it into the build with `prisma migrate deploy && next build`.

`NEXTAUTH_URL` should be your production URL on Vercel.

---

## Theme

Dark-first. Two accents: purple (`#a78bfa`) and cyan (`#22d3ee`). Glassmorphism is used sparingly via the `.glass` utility. Colors live in `src/app/globals.css` under `@theme {}` — change them there.

---

## Notes / non-goals

- Single-admin only. There's no public sign-up. Add another user manually with Prisma Studio if you need editors.
- The contact section links to GitHub / LinkedIn / resume — there's no contact-form delivery (drop a [Resend](https://resend.com) action in if you want one).
- Blog isn't included — the original spec mentions it but doesn't define a schema. Add a `Post` model and an `/admin/blog` route group when you're ready.
