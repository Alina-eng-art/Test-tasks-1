# AI Development Report

## Project: MailCraft AI — Email Generator MVP

---

## AI Tools Used

| Tool             | Purpose                                                  |
|------------------|----------------------------------------------------------|
| **Claude AI**    | Primary development assistant, code generation, architecture |
| **Claude Code**  | Agentic file creation, refactoring, and review           |
| **Cursor**       | VS Code AI integration for inline edits and autocomplete |

---

## Models Applied

- **claude-sonnet-4-6** — Primary model for all code generation tasks
- **claude-sonnet-4-6** — Used inside the app itself for email generation (via Anthropic API)

---

## Development Process

### Phase 1: Architecture (1 hour)
Used Claude to evaluate tradeoffs between Next.js App Router vs Pages Router, Supabase vs Firebase, and shadcn/ui vs custom Tailwind. Decided on App Router + Supabase + custom Tailwind for speed and control.

### Phase 2: Scaffolding (2 hours)
Generated the entire project structure, config files (tsconfig, tailwind, postcss, next.config), global CSS design system, and type definitions in one pass.

### Phase 3: Core Features (4 hours)
Generated each page and component iteratively — landing page, auth pages, sidebar, dashboard, AI generator. Each component was reviewed and refined with follow-up prompts.

### Phase 4: Polish & Error Handling (2 hours)
Added error boundaries, 404 page, loading skeletons, toast notifications, responsive mobile layout.

### Phase 5: Deploy prep (1 hour)
README, AI Report, environment variable setup, Vercel deploy.

---

## Key Prompts Used

### 1. Architecture planning
> "I need to build an AI Email Generator MVP in 48 hours. Help me choose the optimal stack: framework, auth, database, AI provider. I want TypeScript, good UX, and easy deploy. List pros/cons."

### 2. Design system
> "Create a dark-mode design system for a SaaS product. Colors: deep navy/indigo background, indigo-to-purple gradient brand color, card surfaces. Output as Tailwind config and global CSS with CSS variables."

### 3. Landing page hero
> "Write a hero section for an AI email generator SaaS. The headline should be specific and outcome-focused, not generic. No 'Revolutionize your email workflow' clichés. Include a visual mock of the product UI."

### 4. Supabase SSR auth
> "Show me the correct pattern for Supabase auth with Next.js 14 App Router using @supabase/ssr. I need: browser client, server client, middleware for route protection, login form, and register form with email confirmation."

### 5. AI abstraction layer
> "Create a TypeScript module that abstracts AI email generation. It should support two modes: mock (realistic placeholder with simulated latency) and anthropic (real Claude API). The interface must be identical so switching requires only an env var change."

### 6. Email generator component
> "Build a React component for email generation with: textarea for topic (with char count), tone selector (5 options as button pills), length selector (3 options as cards), collapsible additional context, generate button with loading state, and result panel with subject + body, copy buttons, word count, and regenerate button."

### 7. Sidebar with mobile drawer
> "Create a sidebar component for a Next.js dashboard. Desktop: fixed left sidebar 256px. Mobile: hamburger button in top bar, slide-in drawer with backdrop. Include user avatar with initials, nav links with active state, and sign out button."

### 8. Error handling
> "Add proper error handling to this Next.js app: global error boundary (global-error.tsx), 404 page, try-catch in all API routes with meaningful error messages, error display in forms, toast notifications for all user actions."

### 9. Mock email generator
> "Create a realistic mock email generator function. Given topic, tone (professional/friendly/formal/casual/persuasive), and length (short/medium/long), return a plausible subject and body. The output should feel like real AI output, not obviously templated."

### 10. Middleware auth routing
> "Write Next.js middleware using @supabase/ssr that: redirects unauthenticated users from /dashboard and /profile to /auth/login, redirects authenticated users away from /auth/* to /dashboard, and correctly handles cookie refresh."

### 11. Pricing page design
> "Create a 3-column pricing page (Free / Pro / Team). Pro should be highlighted with a 'Most Popular' badge and subtle glow. Include feature lists with checkmarks for included, strikethrough for excluded. Use accessible color contrast."

### 12. Password strength indicator
> "Add a visual password strength indicator to a registration form. Show 3 bars that fill progressively: red for weak (<8 chars), yellow for medium (8+ chars), green for strong (8+ chars + uppercase + number)."

### 13. Loading skeleton
> "Create a loading skeleton for an email result card. Use shimmer animation, show placeholder bars of varying widths to simulate the subject line and email body paragraphs."

### 14. TypeScript types
> "Define TypeScript types for an AI email generator: EmailTone union, EmailLength union, GenerateEmailRequest, GenerateEmailResponse with wordCount, UserProfile with plan field, EmailHistory."

### 15. Responsive navbar
> "Build a responsive navbar that: on desktop shows logo + nav links + auth buttons, on mobile shows logo + hamburger, has a mobile dropdown menu, becomes slightly opaque/blurred when scrolled, uses Next.js Link for navigation."

---

## What I Would Improve With More Time

### 1. Real Supabase database schema
Set up a proper `profiles` and `email_history` table to track usage, store generated emails, and enforce free-tier limits (10 emails/month).

### 2. Stripe integration
Wire up the Upgrade flow with real Stripe Checkout, webhooks to update user plan in Supabase, and a customer portal for subscription management.

### 3. Email history page
A searchable, filterable list of previously generated emails with the ability to copy, regenerate with modifications, or delete.

### 4. Streaming AI responses
Use Anthropic's streaming API to show the email appearing word-by-word instead of waiting for the full response. Much better UX.

### 5. Custom tone presets
Let Pro users save their own tone instructions ("Write like I'm a startup founder who's been to YC...") that get prepended to every prompt.

### 6. Tests
Add Vitest unit tests for the AI generator abstraction layer and Playwright E2E tests for the auth flow and generation flow.

### 7. Docker + CI/CD
Containerize the app with Docker, set up GitHub Actions to run lint + type-check on PRs and auto-deploy to Vercel on merge to main.

### 8. Internationalization
Support multiple languages for both the UI and generated emails (a huge market opportunity).

### 9. Rate limiting
Add Redis-based rate limiting on the `/api/generate` endpoint to prevent abuse, regardless of auth status.

### 10. Analytics
Add PostHog or Plausible for privacy-friendly analytics to track which tones are most popular, where users drop off, and conversion to Pro.
