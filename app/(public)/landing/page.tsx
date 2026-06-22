import Link from "next/link";
import {
  Zap, Mail, Sparkles, Shield, Clock, Globe,
  ChevronRight, Check, Star, ArrowRight
} from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    desc: "Powered by Claude AI — the same technology trusted by Fortune 500 companies.",
  },
  {
    icon: Clock,
    title: "10x Faster Writing",
    desc: "What takes 20 minutes now takes 10 seconds. Focus on what actually matters.",
  },
  {
    icon: Globe,
    title: "Any Tone, Any Style",
    desc: "Professional, casual, formal, persuasive — perfectly adapted to your context.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    desc: "Your data stays yours. We never train on your emails or share them with third parties.",
  },
];

const TONES = [
  { label: "Professional", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  { label: "Friendly",     color: "bg-green-500/20 text-green-300 border-green-500/30" },
  { label: "Formal",       color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  { label: "Persuasive",   color: "bg-orange-500/20 text-orange-300 border-orange-500/30" },
  { label: "Casual",       color: "bg-pink-500/20 text-pink-300 border-pink-500/30" },
];

const TESTIMONIALS = [
  {
    name: "Sarah K.",
    role: "Sales Manager",
    text: "MailCraft saves me 2 hours every single day. The emails it generates are better than what I'd write myself.",
    stars: 5,
  },
  {
    name: "Alex R.",
    role: "Startup Founder",
    text: "Finally, an AI tool that actually understands email tone. Our open rates went up 40% since we started using it.",
    stars: 5,
  },
  {
    name: "Maria L.",
    role: "Marketing Lead",
    text: "The variety of tones is incredible. From cold outreach to follow-ups — MailCraft handles it all perfectly.",
    stars: 5,
  },
];

const FAQS = [
  {
    q: "How does the AI email generation work?",
    a: "You provide a topic, choose your desired tone and length, then our AI (powered by Claude) generates a complete, professional email in under 10 seconds. The AI understands context and adapts the language accordingly.",
  },
  {
    q: "Is my data safe and private?",
    a: "Absolutely. We never store your email content on our servers after generation, and we never use your data to train AI models. Your information stays completely private.",
  },
  {
    q: "Can I customize the generated emails?",
    a: "Yes! Generated emails are fully editable. You can copy them to your email client and tweak any part to match your personal style or add specific details.",
  },
  {
    q: "What's the difference between the free and Pro plans?",
    a: "The free plan includes 10 email generations per month. Pro gives you unlimited generations, priority AI processing, longer emails, and access to advanced tones and styles.",
  },
  {
    q: "Which email providers does it work with?",
    a: "MailCraft generates plain text and HTML emails that work with any email provider — Gmail, Outlook, Apple Mail, or any other client.",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-mesh">
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Claude AI · Now in Beta
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6 animate-slide-up">
            Write emails that
            <br />
            <span className="gradient-text">actually get replies</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up delay-100">
            Stop staring at a blank screen. MailCraft AI generates
            professional, personalized emails in seconds — any tone, any
            length, any context.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
            <Link href="/auth/register" className="btn-primary flex items-center gap-2 text-base px-8 py-4 glow-sm">
              Generate your first email free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#demo" className="btn-ghost flex items-center gap-2 text-base">
              See how it works
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-sm text-white/30 mt-4 animate-fade-in delay-300">
            No credit card required · 10 free emails per month
          </p>
        </div>

        {/* Hero visual — mock dashboard */}
        <div id="demo" className="max-w-3xl mx-auto mt-20 animate-slide-up delay-300">
          <div className="card p-1 glow">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="text-xs text-white/30 font-mono">mailcraft.ai/dashboard</div>
              </div>
            </div>

            {/* Mock content */}
            <div className="p-6 space-y-4">
              <div>
                <div className="label">Email topic</div>
                <div className="input-field text-white/70 cursor-default">
                  Follow up on product demo from last Tuesday
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="label">Tone</div>
                  <div className="input-field text-white/70 cursor-default">Professional</div>
                </div>
                <div>
                  <div className="label">Length</div>
                  <div className="input-field text-white/70 cursor-default">Medium (200–300 words)</div>
                </div>
              </div>
              <button className="btn-primary w-full flex items-center justify-center gap-2">
                <Zap className="w-4 h-4" />
                Generate Email
              </button>

              {/* Result preview */}
              <div className="card p-4 border-brand-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="w-4 h-4 text-brand-400" />
                  <span className="text-sm font-medium text-brand-300">Generated Email</span>
                  <span className="ml-auto text-xs text-white/30">243 words</span>
                </div>
                <div className="text-sm font-semibold mb-2">
                  Re: Following Up on Our Product Demo — Next Steps
                </div>
                <div className="text-xs text-white/50 leading-relaxed line-clamp-4">
                  Dear [Name], I hope you're having a great week. I wanted to
                  follow up on the product demo we had last Tuesday and see if
                  you had any questions or if there's anything I can clarify.
                  Based on our conversation, I believe our solution could
                  significantly...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social proof ── */}
      <section className="py-12 border-y border-surface-border bg-surface-card/30">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-center text-sm text-white/40 mb-8">
            Trusted by professionals at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/20 font-semibold text-lg tracking-wide">
            {["Acme Corp", "Vercel", "Stripe", "Linear", "Notion", "Figma"].map((name) => (
              <span key={name} className="hover:text-white/40 transition-colors">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-brand-300 text-sm font-medium mb-4">
              <Zap className="w-4 h-4" /> WHY MAILCRAFT
            </div>
            <h2 className="text-4xl font-bold mb-4">
              Everything you need to write better emails
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Designed for busy professionals who can't afford to spend hours crafting emails.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 hover:border-brand-500/30 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Tone pills */}
          <div className="mt-12 card p-8 text-center">
            <h3 className="font-semibold text-lg mb-2">5 tones, infinite possibilities</h3>
            <p className="text-white/50 text-sm mb-6">Pick the perfect voice for every situation</p>
            <div className="flex flex-wrap justify-center gap-3">
              {TONES.map(({ label, color }) => (
                <span key={label} className={`px-4 py-1.5 rounded-full text-sm font-medium border ${color}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-4 bg-surface-card/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Loved by professionals</h2>
            <p className="text-white/50">Join thousands of users saving hours every week</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, text, stars }) => (
              <div key={name} className="card p-6">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-4">"{text}"</p>
                <div>
                  <div className="font-semibold text-sm">{name}</div>
                  <div className="text-white/40 text-xs">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
            <p className="text-white/50">Everything you need to know about MailCraft</p>
          </div>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="card p-6">
                <h3 className="font-semibold mb-2 flex items-start gap-2">
                  <Check className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                  {q}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed pl-6">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center card p-12 glow">
          <h2 className="text-4xl font-bold mb-4">
            Ready to write better emails?
          </h2>
          <p className="text-white/50 text-lg mb-8">
            Join thousands of professionals using MailCraft to communicate more effectively.
          </p>
          <Link href="/auth/register" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
            Start for free — no credit card needed
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-white/30 text-sm mt-4">10 free emails per month, forever</p>
        </div>
      </section>
    </div>
  );
}
