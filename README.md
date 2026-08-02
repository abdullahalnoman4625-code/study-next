# Study Next Malaysia

Premium educational consultancy website for sending students from Bangladesh to Malaysia.
Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Prisma ORM.

## Features

- **Public Website** — Hero, About, Services, Universities, Process, Testimonials, Contact
- **Student Portal** — Dashboard, Applications, Documents, Messages, Profile
- **Admin Panel** — Dashboard, Students, Universities, Applications, Audit Logs
- **Multi-language** — English + Bangla (Bangladesh) with runtime toggle
- **Auth** — JWT-based with 2FA-ready RBAC (Student / Admin / Super Admin)
- **Premium Motion** — Minimal Framer Motion animations, smooth-scroll navigation,
  subtle cursor-driven tilt on info cards (respects `prefers-reduced-motion`)

## Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS 4 + shadcn/ui + Radix UI |
| State | Zustand |
| Animation | Framer Motion |
| ORM | Prisma + SQLite (dev) / PostgreSQL (prod) |
| Auth | NextAuth-style JWT in-house |
| i18n | Custom Zustand store |

## Getting Started

```bash
# 1. Install dependencies
bun install   # or npm install / pnpm install

# 2. Set up environment
cp .env.example .env
# Edit .env with your DATABASE_URL, JWT_SECRET, etc.

# 3. Run database migrations + seed
bunx prisma migrate dev
bunx prisma db seed   # or curl http://localhost:3000/api/seed

# 4. Start dev server
bun dev
# Visit http://localhost:3000
```

## Production Build

```bash
bun run build
bun start
```

## Deployment

The app is a standard Next.js project — deploy to Vercel, Netlify, Railway, or any
Node host. Make sure to:

1. Set all environment variables from `.env.example` in your host's dashboard
2. Run `prisma migrate deploy` as part of your build step
3. Use PostgreSQL for production (set `DATABASE_URL` accordingly)

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/                # API routes (REST)
│   ├── globals.css         # Tailwind + custom utilities
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── site/               # Public site components (Navbar, Hero, etc.)
│   ├── student/            # Student portal
│   ├── admin/              # Admin panel
│   ├── ui/                 # shadcn/ui primitives
│   └── providers/          # Theme + context providers
├── hooks/                  # Custom React hooks
├── i18n/                   # English + Bangla translations
├── lib/                    # Auth, db, api-client, utils
└── stores/                 # Zustand stores (auth, i18n)

prisma/                     # Prisma schema + migrations
public/                     # Static assets (logo, robots.txt)
scripts/                    # Dev-only utility scripts
```

## License

Proprietary — Study Next Malaysia. All rights reserved.
