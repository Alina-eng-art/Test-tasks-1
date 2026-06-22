import Link from "next/link";
import { Check, Zap, Crown, ArrowRight } from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out MailCraft and occasional use.",
    icon: Zap,
    iconColor: "text-white",
    iconBg: "bg-surface-border",
    highlighted: false,
    cta: "Get started free",
    ctaHref: "/auth/register",
    ctaClass: "btn-ghost border border-surface-border w-full justify-center",
    features: [
      "10 email generations / month",
      "All 5 tones (Professional, Friendly, etc.)",
      "Short & medium length emails",
      "Copy to clipboard",
      "Email history (last 10)",
    ],
    missing: ["Unlimited generations", "Priority AI processing", "Long-form emails", "API access"],
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For professionals who write emails every day.",
    icon: Crown,
    iconColor: "text-brand-300",
    iconBg: "bg-brand-500/20",
    highlighted: true,
    cta: "Upgrade to Pro",
    ctaHref: "/auth/register?plan=pro",
    ctaClass: "btn-primary w-full justify-center",
    features: [
      "Unlimited email generations",
      "All 5 tones + custom style",
      "Short, medium & long emails",
      "Copy to clipboard",
      "Full email history",
      "Priority AI processing",
      "Long-form emails (500+ words)",
      "API access (coming soon)",
    ],
    missing: [],
  },
  {
    name: "Team",
    price: "$39",
    period: "per month",
    description: "For teams that need collaborative email generation.",
    icon: Crown,
    iconColor: "text-yellow-300",
    iconBg: "bg-yellow-500/20",
    highlighted: false,
    cta: "Contact sales",
    ctaHref: "mailto:hello@mailcraft.ai",
    ctaClass: "btn-ghost border border-surface-border w-full justify-center",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared email history",
      "Team tone presets",
      "Priority support",
      "Custom AI instructions",
      "API access",
      "Usage analytics",
    ],
    missing: [],
  },
];

export default function PricingPage() {
  return (
    <div className="bg-mesh pt-32 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-brand-300 text-sm font-medium mb-4">
            <Zap className="w-4 h-4" /> PRICING
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Start free, upgrade when you need more. Cancel anytime.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`card p-8 flex flex-col relative ${
                  plan.highlighted
                    ? "border-brand-500/50 glow"
                    : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-brand-500 text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-6">
                  <div className={`w-10 h-10 rounded-xl ${plan.iconBg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${plan.iconColor}`} />
                  </div>
                  <h2 className="text-xl font-bold mb-1">{plan.name}</h2>
                  <p className="text-white/50 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span className="text-white/40 text-sm">/{plan.period}</span>
                  </div>
                </div>

                {/* CTA */}
                <Link href={plan.ctaHref} className={`flex items-center gap-2 text-sm font-semibold py-3 px-4 rounded-xl transition-all duration-200 mb-8 ${plan.ctaClass}`}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Link>

                {/* Features */}
                <div className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-white/70">{feature}</span>
                    </div>
                  ))}
                  {plan.missing.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 opacity-40">
                      <div className="w-4 h-4 shrink-0 mt-0.5 flex items-center justify-center">
                        <div className="w-3 h-px bg-white/40" />
                      </div>
                      <span className="text-sm text-white/40 line-through">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ strip */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm">
            Questions?{" "}
            <a href="mailto:hello@mailcraft.ai" className="text-brand-300 hover:text-brand-200 transition-colors">
              Contact us
            </a>{" "}
            or check our{" "}
            <Link href="/landing#faq" className="text-brand-300 hover:text-brand-200 transition-colors">
              FAQ
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
