'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Eye, PhoneCall } from 'lucide-react';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';
import { trackPhoneClick, trackQuoteCtaClick } from '@/lib/tracking';

interface HeroSectionProps {
  onQuoteClick: () => void;
}

const TRUST_HIGHLIGHTS = [
  'Mobile Responsive Design',
  'Affordable Website Packages',
  'Hosting & SSL Included',
  'WhatsApp Integration',
  'Professional Support',
];

export function HeroSection({ onQuoteClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#07090e] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(6, 182, 212, 0.14) 0%, transparent 45%), radial-gradient(circle at 82% 20%, rgba(139, 92, 246, 0.12) 0%, transparent 45%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Primary Value Proposition & Conversion CTAs */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-cyan-300 uppercase sm:text-xs">
              PROFESSIONAL WEBSITE DESIGN &amp; DEVELOPMENT
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06 }}
            className="mt-4 text-3xl leading-[1.14] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
          >
            Get a Professional Website for{' '}
            <span className="gradient-text">Your Business</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12 }}
            className="mt-3 text-base font-semibold text-cyan-200 sm:text-lg"
          >
            Modern Websites. Affordable Pricing. Built for Your Business.
          </motion.p>

          <motion.p
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.18 }}
            className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Take your business online with a professionally designed, mobile-friendly website that showcases your products and services, builds customer trust, and makes it easier for customers to contact you.
          </motion.p>

          {/* Starting Price Highlight */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.24 }}
            className="mt-5 rounded-2xl border border-cyan-500/25 bg-[#0c111d]/90 p-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-base font-bold text-white sm:text-lg">
                Website Packages Starting at <span className="text-cyan-400">₹3,999</span>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                Also available: ₹1,000/mo plan
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Starter ₹3,999 package includes a responsive one-page website on a subdomain with free hosting &amp; SSL. Custom domain included on our ₹14,499 full-scale platform or optional on other tiers.
            </p>
          </motion.div>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0.95, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href="#enquiry-form"
              onClick={() => {
                trackQuoteCtaClick('hero_primary');
                onQuoteClick();
              }}
              className="noor-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base"
            >
              <span>Get a Free Website Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Eye className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>View Our Website Portfolio</span>
            </a>

            <a
              href={NOORWEB_BRAND.phoneHref}
              onClick={() => trackPhoneClick('hero_expert')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
            >
              <PhoneCall className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Talk to Our Website Expert</span>
            </a>
          </motion.div>

          {/* Verified Trust Highlights */}
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-300 sm:grid-cols-3 sm:text-[13px]">
            {TRUST_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Real Multi-Device Noor Web Showcase */}
        <motion.div
          initial={{ opacity: 0.92, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-xl pb-8 sm:pb-10">
            {/* Desktop Monitor Frame */}
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c111d] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#111827] px-3.5 py-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">thewolfmmagym.com &bull; Client Website</span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">Desktop</span>
              </div>
              <img
                src="/images/portfolio/the-wolf-mma-gym.webp"
                alt="The Wolf MMA Gym website designed by Noor Web shown on desktop monitor"
                width={960}
                height={600}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            {/* Laptop Inset Frame (Bottom Left) */}
            <div className="mt-4 grid grid-cols-12 items-end gap-3 sm:mt-0">
              <div className="col-span-7 overflow-hidden rounded-xl border border-cyan-400/30 bg-[#0c111d] shadow-xl sm:absolute sm:bottom-0 sm:left-3 sm:w-[54%]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#111827] px-2.5 py-1.5">
                  <span className="truncate text-[10px] font-semibold text-slate-300">arplumbingchennai.com</span>
                  <span className="text-[10px] font-semibold text-cyan-300">Laptop</span>
                </div>
                <img
                  src="/images/portfolio/ar-plumbing.webp"
                  alt="A.R Plumbing website designed by Noor Web shown on laptop screen"
                  width={960}
                  height={600}
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              {/* Smartphone Frame (Bottom Right) */}
              <div className="col-span-5 overflow-hidden rounded-2xl border-2 border-violet-400/35 bg-[#0c111d] shadow-2xl sm:absolute sm:right-3 sm:bottom-0 sm:w-[27%]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#111827] px-2.5 py-1">
                  <span className="text-[10px] font-semibold text-slate-300">Mobile</span>
                  <span className="h-1.5 w-6 rounded-full bg-slate-700" aria-hidden="true" />
                </div>
                <img
                  src="/images/portfolio/hero-mobile-preview.webp"
                  alt="Juned Travels mobile responsive website designed by Noor Web"
                  width={420}
                  height={840}
                  decoding="async"
                  className="aspect-[9/14] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
