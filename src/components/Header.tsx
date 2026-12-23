'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, Phone, X, ArrowRight } from 'lucide-react';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';
import { trackPhoneClick, trackQuoteCtaClick } from '@/lib/tracking';

interface HeaderProps {
  onQuoteClick?: () => void;
  isSubPage?: boolean;
}

export function Header({ onQuoteClick, isSubPage = false }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Website Packages', href: isSubPage ? '/#packages' : '#packages' },
    { label: 'Portfolio', href: isSubPage ? '/#portfolio' : '#portfolio' },
    { label: 'Why Noor Web', href: isSubPage ? '/#why-noor-web' : '#why-noor-web' },
    { label: 'FAQs', href: isSubPage ? '/#faqs' : '#faqs' },
  ];

  const handleQuote = (loc: string) => {
    setMobileOpen(false);
    trackQuoteCtaClick(loc);
    if (onQuoteClick) {
      onQuoteClick();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090e]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md" aria-label="Noor Web Landing Page Home">
          <img src="/images/logo.svg" alt="Noor Web Logo" width={162} height={40} className="h-9 w-auto sm:h-10" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={NOORWEB_BRAND.phoneHref}
            onClick={() => trackPhoneClick('header')}
            className="hidden items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-300 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>{NOORWEB_BRAND.phoneDisplay}</span>
          </a>

          <a
            href={isSubPage ? '/#enquiry-form' : '#enquiry-form'}
            onClick={() => handleQuote('header')}
            className="noor-btn-primary inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 text-xs sm:px-4 sm:text-sm"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0c111d] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={NOORWEB_BRAND.phoneHref}
              onClick={() => {
                setMobileOpen(false);
                trackPhoneClick('mobile_menu');
              }}
              className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-semibold text-cyan-300 hover:bg-white/5"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {NOORWEB_BRAND.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
