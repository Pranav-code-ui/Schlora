@AGENTS.md

# Schlora V2 — Project Memory

> Everything Claude needs to know to work on this project without asking questions.

---

## Who Is Building This

- **Builder:** Sivaraj (13-year-old beginner, learning as he goes)
- **Email:** mail2pranav02@gmail.com
- **Style:** Keep explanations simple. Don't use jargon without explaining it. Avoid over-engineering.

---

## What Is Schlora

An **AI-powered web-first study coaching platform** for students in grades 6–10.

**Brand name:** Schlora  
**Tagline:** AI Study Coach  
**Persona name (AI coach):** Coach Alex

Three pillars:
1. **Guidance** — what to study (daily plan, tasks, scheduler)
2. **Learning** — how to understand (AI coach, topic breakdowns)
3. **Accountability** — ensure completion (tasks, carry-forward, parent dashboard)

**Target users:**
- Students: grades 6–10, boards CBSE / ICSE / IB / IGCSE / State
- Parents: want visibility, reports, ability to assign tests

**Pricing:**
- ₹499/mo — 1 child
- ₹749/mo — 2 children
- ₹1,199/mo — up to 4 children

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router)** | Web-first, full-stack, easy deploy |
| Styling | **Tailwind CSS v4** | Uses `@theme` CSS directive — NOT `tailwind.config.ts` |
| Components | **shadcn/ui** | Pre-built accessible components |
| Database | **Supabase** | PostgreSQL + Auth + Storage + Realtime |
| AI Brain | **Anthropic Claude API** | Powers Coach Alex |
| Payments | **Razorpay** | Indian payment gateway |
| Email | **Resend** | Transactional emails |
| Analytics | **PostHog** | User analytics |
| Hosting | **Vercel** | Zero-config Next.js deploy |

### Critical: Tailwind v4 Difference
Tailwind v4 does **NOT** use `tailwind.config.ts`. All tokens live in `app/globals.css` under `@theme`:
```css
@theme {
  --color-primary: #4648d4;
  --color-background: #f8f9ff;
  /* etc. */
}
```
This generates utilities like `bg-primary`, `text-primary`, `bg-background` automatically.

---

## Design System — Lumina Learning

### Core Colors
| Token | Hex | Use |
|---|---|---|
| `primary` | `#4648d4` | Buttons, active nav, links |
| `secondary` | `#6b38d4` | AI Coach accent, secondary buttons |
| `primary-container` | `#6063ee` | Gradients, icon backgrounds |
| `secondary-container` | `#8455ef` | AI avatar background |
| `background` | `#f8f9ff` | Page background (NOT pure white) |
| `on-surface` | `#0b1c30` | Primary text (dark navy) |
| `on-surface-variant` | `#464554` | Muted/secondary text |
| `outline` | `#767586` | Placeholders, dividers |
| `outline-variant` | `#c7c4d7` | Subtle borders |
| `error` | `#ba1a1a` | Errors, low scores (<50%) |
| `tertiary` | `#904900` | Warning/amber (50–75%) |

### Fonts
- **Headlines:** Plus Jakarta Sans — `font-jakarta` class
- **Body/UI:** Lexend — `font-lexend` class
- Both loaded via `next/font/google` in `app/layout.tsx`

### Icons
- **Google Material Symbols Outlined** — loaded via `<link>` tag in layout
- Usage: `<span className="material-symbols-outlined">icon_name</span>`
- Filled variant: add `icon-filled` class OR `style={{ fontVariationSettings: "'FILL' 1" }}`

### Key CSS Utilities (defined in globals.css)
| Class | Effect |
|---|---|
| `.btn-gradient` | Indigo-to-violet gradient button background |
| `.squishy` | Scale-down on active (tactile press feel) |
| `.tinted-shadow` | Soft indigo-tinted box shadow |
| `.coach-bubble` | Purple left border accent for AI messages |
| `.msg-ai` | AI chat message bubble style |
| `.msg-user` | User chat message bubble style |
| `.shimmer` | Animated shimmer on progress bars |
| `.no-scrollbar` | Hides scrollbar but keeps scrolling |
| `.thin-scroll` | Thin styled scrollbar |
| `.icon-filled` | Fills Material Symbol icon |

### Score / Progress Color Logic
- **<50%** → `bg-error` (red)
- **50–75%** → `bg-tertiary-container` or `bg-amber-500` (amber)
- **>75%** → `bg-primary-container` or `bg-emerald-500` (green/indigo)

---

## Project Structure

```
schlora-app/
├── app/
│   ├── layout.tsx              ← Root layout (fonts, icon link, body classes)
│   ├── page.tsx                ← Redirects to /auth/login
│   ├── globals.css             ← ALL design tokens + utility classes
│   │
│   ├── auth/
│   │   ├── login/page.tsx      ← Login page (centered card, blobs bg)
│   │   ├── signup/page.tsx     ← Signup (split-screen hero + form)
│   │   └── role/page.tsx       ← Role selector (Student / Parent cards)
│   │
│   ├── onboarding/page.tsx     ← 4-step onboarding (grade→subjects→goals→ready)
│   ├── dashboard/page.tsx      ← Main dashboard (bento grid)
│   ├── coach/page.tsx          ← AI Chat interface (full-height)
│   ├── learn/page.tsx          ← Topic browser (search + filter + cards)
│   ├── tasks/page.tsx          ← Study Tasks (carry-forward, priority, filters)
│   ├── progress/page.tsx       ← Analytics (charts, mastery bars, tests)
│   ├── planner/page.tsx        ← Weekly planner (timeline + date strip)
│   └── settings/page.tsx       ← Settings (profile, notifications, upgrade)
│
├── components/
│   ├── Sidebar.tsx             ← Desktop nav (fixed left, 288px wide) — "use client"
│   ├── TopBar.tsx              ← Fixed top bar (h-16, frosted glass)
│   └── MobileNav.tsx          ← Mobile bottom nav (5 tabs) — "use client"
│
├── CLAUDE.md                   ← This file
├── AGENTS.md                   ← Next.js version warning
└── package.json
```

---

## Layout Conventions

Every authenticated page follows this exact shell:
```tsx
<div className="min-h-dvh bg-background">
  <Sidebar />
  <TopBar title="Page Title" />

  <main className="md:pl-72 pt-16 pb-24 md:pb-10">
    <div className="max-w-[1200px] mx-auto px-5 py-8">
      {/* page content */}
    </div>
  </main>

  <MobileNav />
</div>
```
- `md:pl-72` — offsets content for the 288px sidebar on desktop
- `pt-16` — clears the 64px fixed TopBar
- `pb-24 md:pb-10` — clears mobile bottom nav on mobile

The Coach page is an exception — it uses `h-dvh` and a fixed footer input area.

---

## Component Notes

### Sidebar.tsx
- `"use client"` — uses `usePathname()`
- Active nav item: `bg-indigo-50 text-indigo-700 border-r-4 border-primary` + filled icon
- Nav items: Dashboard, AI Coach, Learn, Tasks, Planner, Tests, Progress, Settings

### TopBar.tsx
- Fixed top, `bg-white/80 backdrop-blur-md`, `h-16`
- Shows page title (passed as prop), notification bell, avatar

### MobileNav.tsx
- `"use client"` — uses `usePathname()`
- 5 tabs: Home (`/dashboard`), Learn (`/learn`), Tasks (`/tasks`), Stats (`/progress`), Settings (`/settings`)
- `md:hidden` — only visible on mobile

---

## Pages Built (Status)

| Page | Route | Status |
|---|---|---|
| Login | `/auth/login` | ✅ Done |
| Signup | `/auth/signup` | ✅ Done |
| Role Select | `/auth/role` | ✅ Done |
| Onboarding | `/onboarding` | ✅ Done |
| Dashboard | `/dashboard` | ✅ Done |
| AI Coach | `/coach` | ✅ Done |
| Learn | `/learn` | ✅ Done |
| Tasks | `/tasks` | ✅ Done |
| Progress | `/progress` | ✅ Done |
| Planner | `/planner` | ✅ Done |
| Settings | `/settings` | ✅ Done |
| Tests | `/tests` | ❌ Not built |
| Parent Dashboard | `/parent` | ❌ Not built |
| Assessment Quiz | `/assess/[id]` | ❌ Not built |
| Admin Panel | `/admin` | ❌ Not built |

---

## What Still Needs To Be Built

### Frontend (remaining pages)
1. **`/tests`** — Test list, schedule upcoming tests, results history
2. **`/parent`** — Parent dashboard with child progress, realtime activity
3. **`/assess/[id]`** — Quiz/exam screen (MCQ, timer, auto-grade)

### Backend (not started yet)
1. **Supabase setup** — create project, tables, RLS policies
2. **Auth** — connect Supabase Auth to login/signup pages
3. **Database schema** — users, subjects, tasks, test_results, sessions
4. **Claude API** — wire Coach Alex to real AI responses
5. **Razorpay** — subscription payment flow
6. **Resend** — email notifications

---

## Key Rules for This Codebase

1. **Tailwind v4** — Never create `tailwind.config.ts`. All tokens go in `globals.css` under `@theme`.
2. **No `"use client"` unless needed** — Only add it when using hooks (`useState`, `usePathname`, etc.).
3. **Fonts are class-based** — Use `font-jakarta` for headlines, `font-lexend` for body text.
4. **Icons are text spans** — `<span className="material-symbols-outlined">icon_name</span>`
5. **Page background is `bg-background`** — Never use `bg-white` as the page background.
6. **Cards are `bg-white`** — White cards sit on the `#f8f9ff` background.
7. **Buttons use `.squishy`** — All interactive buttons should feel tactile.
8. **Shadows use `.tinted-shadow`** — Not `shadow-md` — keeps the indigo tint consistent.
9. **No comments in code** — Code is self-explanatory through naming.

---

## Dev Server

Already running at **http://localhost:3000**

To start fresh:
```bash
cd "/c/Users/Sivaraj/Documents/Schlora V2/schlora-app"
npm run dev
```
