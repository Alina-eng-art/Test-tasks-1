# MailCraft AI — AI Email Generator

> Generate professional, personalized emails in seconds using Claude AI.

**Live demo:** _[add your URL after deploy]_  
**GitHub:** _[add your repo URL]_

---

## Quick Start

```bash
# 1. Clone
git clone <repo-url>
cd ai-email-generator

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials

# 4. Run dev server
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=      # From Supabase project settings
NEXT_PUBLIC_SUPABASE_ANON_KEY= # From Supabase project settings

# Optional (defaults to mock mode)
ANTHROPIC_API_KEY=             # Get from console.anthropic.com
AI_MODE=mock                   # Set to "anthropic" to use real AI
```

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Settings → API** and copy URL + anon key
3. Enable Email auth under **Authentication → Providers**

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Next.js 14 (App Router)           |
| Language    | TypeScript                        |
| Styling     | Tailwind CSS                      |
| Auth & DB   | Supabase                          |
| AI          | Anthropic Claude (+ mock mode)    |
| UI icons    | Lucide React                      |
| Toasts      | React Hot Toast                   |
| Deploy      | Vercel                            |

---

## Project Structure

```
ai-email-generator/
├── app/
│   ├── (public)/           # Public pages (no auth required)
│   │   ├── landing/        # Landing page with Hero, Features, FAQ, CTA
│   │   ├── pricing/        # Pricing page (Free / Pro / Team)
│   │   └── auth/
│   │       ├── login/      # Sign in page
│   │       └── register/   # Registration with email confirmation
│   ├── (private)/          # Auth-protected pages
│   │   ├── dashboard/      # Main email generator dashboard
│   │   └── profile/        # User profile settings
│   ├── api/
│   │   └── generate/       # POST /api/generate — AI generation endpoint
│   ├── layout.tsx           # Root layout with fonts + toasts
│   ├── globals.css          # Design system CSS
│   ├── not-found.tsx        # 404 page
│   └── global-error.tsx    # Error boundary
├── components/
│   ├── shared/
│   │   ├── Navbar.tsx       # Public navigation (sticky, scroll-aware)
│   │   ├── Sidebar.tsx      # Private sidebar with mobile drawer
│   │   └── Footer.tsx       # Footer with links
│   └── dashboard/
│       ├── EmailGenerator.tsx  # Core feature: form + result panel
│       └── ProfileClient.tsx   # Profile edit form
├── lib/
│   ├── ai/
│   │   └── generator.ts    # AI abstraction (mock + Anthropic)
│   ├── supabase/
│   │   ├── client.ts       # Browser Supabase client
│   │   └── server.ts       # Server Supabase client
│   └── utils.ts            # cn(), formatDate(), truncate()
├── types/
│   └── index.ts            # Shared TypeScript types
└── middleware.ts            # Auth routing (protect /dashboard, /profile)
```

---

## Key Decisions

### AI abstraction layer
`lib/ai/generator.ts` exports a single `generateEmail()` function that works in two modes:
- **mock** (default): returns realistic placeholder emails with simulated latency
- **anthropic**: calls Claude API with structured JSON output

Switching modes requires only changing `AI_MODE` in `.env.local`.

### Auth with Supabase SSR
Uses `@supabase/ssr` for proper cookie-based auth in Next.js App Router. Server components check auth server-side, middleware handles redirects.

### Route groups
`(public)` and `(private)` route groups share different layouts without affecting URL paths.

---

## Deploy to Vercel

```bash
npx vercel
# Set environment variables in Vercel dashboard
```

Or connect your GitHub repo in Vercel and push — it auto-deploys.

---

## AI Development Report

See `AI_REPORT.md` for detailed notes on AI tools used, prompts, and development process.
