import Link from "next/link";
import { Zap, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/landing" className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-brand flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold">Mail<span className="gradient-text">Craft</span></span>
            </Link>
            <p className="text-sm text-white/50 max-w-xs leading-relaxed">
              Generate professional, persuasive emails in seconds using the power of AI.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                 className="p-2 rounded-lg hover:bg-surface-border transition-colors text-white/40 hover:text-white">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="p-2 rounded-lg hover:bg-surface-border transition-colors text-white/40 hover:text-white">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link href="/landing#features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/landing#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link href="/auth/login" className="hover:text-white transition-colors">Sign in</Link></li>
              <li><Link href="/auth/register" className="hover:text-white transition-colors">Create account</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-surface-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} MailCraft AI. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Built with Next.js, Supabase & Claude AI
          </p>
        </div>
      </div>
    </footer>
  );
}
