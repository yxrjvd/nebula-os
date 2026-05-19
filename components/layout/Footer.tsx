'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE, FOOTER_LINKS, SOCIAL_LINKS } from '@/lib/content';

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative border-t border-white/[0.06] bg-void overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent" />

      <div className="container-premium py-20 md:py-28">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-12 mb-16">
          <div className="col-span-2 md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gradient-to-br from-violet to-plasma rounded-lg" />
                <div className="absolute inset-[2px] bg-void rounded-[6px] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-violet to-plasma" />
                </div>
              </div>
              <span className="font-display font-semibold text-smoke text-lg tracking-tight">
                {SITE.name}
              </span>
            </Link>
            <p className="text-fog text-sm leading-relaxed mb-6 max-w-xs">
              Autonomous AI workers that plan, execute, and ship. No prompts. No babysitting.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-fog">
              <div className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse" />
              All systems operational
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-fog mb-4">Product</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-smoke/80 hover:text-smoke transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-fog mb-4">Company</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-smoke/80 hover:text-smoke transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-fog mb-4">Resources</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-smoke/80 hover:text-smoke transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-fog mb-4">Newsletter</h3>
            <p className="text-sm text-smoke/80 mb-3">Updates, no spam.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 min-w-0 bg-charcoal border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-smoke placeholder:text-fog focus:outline-none focus:border-violet transition-colors"
              />
              <button
                type="submit"
                className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-violet hover:bg-violet-dim rounded-lg transition-colors"
                aria-label="Subscribe"
              >
                <ArrowUpRight className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-fog">
            © {year ?? 2026} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-fog hover:text-smoke transition-colors text-xs"
                >
                  {social.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-fog hover:text-smoke transition-colors text-xs"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-64 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(124, 92, 255, 0.25) 0%, transparent 70%)',
        }}
      />
    </footer>
  );
}
