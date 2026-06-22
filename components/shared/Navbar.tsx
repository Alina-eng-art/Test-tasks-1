"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface/90 backdrop-blur-xl border-b border-surface-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/landing" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Mail<span className="gradient-text">Craft</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/landing#features" className="btn-ghost text-sm">Features</Link>
            <Link href="/pricing" className="btn-ghost text-sm">Pricing</Link>
            <Link href="/landing#faq" className="btn-ghost text-sm">FAQ</Link>
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/auth/login" className="btn-ghost text-sm">Sign in</Link>
            <Link href="/auth/register" className="btn-primary text-sm py-2 px-5">
              Get started free
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-surface-card transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface-card border-b border-surface-border animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            <Link href="/landing#features" className="block btn-ghost text-sm w-full text-left" onClick={() => setOpen(false)}>Features</Link>
            <Link href="/pricing" className="block btn-ghost text-sm w-full text-left" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="/landing#faq" className="block btn-ghost text-sm w-full text-left" onClick={() => setOpen(false)}>FAQ</Link>
            <div className="pt-2 border-t border-surface-border space-y-2">
              <Link href="/auth/login" className="block btn-ghost text-sm w-full text-center" onClick={() => setOpen(false)}>Sign in</Link>
              <Link href="/auth/register" className="block btn-primary text-sm w-full text-center" onClick={() => setOpen(false)}>Get started free</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
