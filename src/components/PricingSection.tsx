'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { MONTHLY_PACKAGE, ONE_TIME_PACKAGES, WebsitePackage } from '@/lib/noorweb-data';
import { trackPackageSelected } from '@/lib/tracking';

interface PricingSectionProps {
  onSelectPackage: (pkg: WebsitePackage) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const handleSelect = (pkg: WebsitePackage) => {
    trackPackageSelected(pkg.name, `${pkg.priceDisplay} ${pkg.pricePeriod}`);
    onSelectPackage(pkg);
  };

  return (
    <section id="packages" className="border-b border-white/10 bg-[#0c111d]/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-300 uppercase">
            Transparent Package Pricing
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
            Professional Websites at <span className="gradient-text">Affordable Prices</span>
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Choose a website package based on your business requirements and budget. Contact us for personalized recommendations and custom quotations.
          </p>
        </motion.div>

        {/* Visually Separated Recurring Monthly Option */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="mt-10 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-950/35 via-[#111827] to-blue-950/35 p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300">
                Recurring Monthly Plan &bull; {MONTHLY_PACKAGE.badge}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">{MONTHLY_PACKAGE.name}</h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-cyan-300 sm:text-4xl">{MONTHLY_PACKAGE.priceDisplay}</span>
                <span className="text-sm font-medium text-slate-300">{MONTHLY_PACKAGE.pricePeriod}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{MONTHLY_PACKAGE.tagline}</p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-4">
              {MONTHLY_PACKAGE.features.slice(0, 8).map((feat) => (
                <div key={feat} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 lg:col-span-3 lg:items-end">
              <button
                type="button"
                onClick={() => handleSelect(MONTHLY_PACKAGE)}
                className="noor-btn-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-2.5 text-sm lg:w-auto"
              >
                <span>{MONTHLY_PACKAGE.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-[11px] text-slate-400">Monthly recurring billing; cancel anytime per terms.</span>
            </div>
          </div>
        </motion.div>

        {/* One-Time Website Development Packages */}
        <div className="mt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-white sm:text-xl">One-Time Website Development Packages</h3>
            <span className="text-xs font-medium text-slate-400">Official Commercial Invoice issued for every order</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {ONE_TIME_PACKAGES.map((pkg, idx) => (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
                  pkg.featured
                    ? 'border-cyan-400/60 bg-[#111827] shadow-[0_0_40px_-10px_rgba(6,182,212,0.35)]'
                    : 'border-white/10 bg-[#111827]/80 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        pkg.featured
                          ? 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300'
                          : 'border-white/15 bg-white/5 text-slate-300'
                      }`}
                    >
                      {pkg.featured && <Sparkles className="h-3 w-3" aria-hidden="true" />}
                      <span>{pkg.badge || 'One-Time Package'}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-400">{pkg.delivery}</span>
                  </div>

                  <h4 className="mt-4 text-xl font-bold text-white">{pkg.name}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{pkg.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-2 border-y border-white/10 py-4">
                    <span className="text-3xl font-extrabold text-white">{pkg.priceDisplay}</span>
                    <span className="text-xs font-semibold text-slate-400">/ {pkg.pricePeriod}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-200 sm:text-[13px]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelect(pkg)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                      pkg.featured
                        ? 'noor-btn-primary'
                        : 'border border-white/15 bg-white/5 text-white hover:border-cyan-400/50 hover:bg-cyan-400/10'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="mt-2.5 text-[11px] leading-snug text-slate-400">{pkg.domainNote}</p>
                </div>
              </motion.article>
            ))}

            {/* Custom / Additional Scope Card */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-col justify-between rounded-2xl border border-violet-400/30 bg-gradient-to-b from-violet-950/25 to-[#111827] p-6"
            >
              <div>
                <span className="inline-flex items-center rounded-full border border-violet-400/35 bg-violet-400/15 px-2.5 py-0.5 text-[11px] font-bold text-violet-200">
                  Custom Solutions
                </span>
                <h4 className="mt-4 text-xl font-bold text-white">Enterprise &amp; Custom Dynamic Websites</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Need custom workflows, login portals, booking engines, or larger multi-page web applications?
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-white/10 py-4">
                  <span className="text-lg font-bold text-slate-300">Starting at</span>
                  <span className="text-3xl font-extrabold text-white">₹14,499</span>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs text-slate-200 sm:text-[13px]">
                  {[
                    'Larger multi-page websites',
                    'Custom admin dashboards',
                    'Login systems & role permissions',
                    'Dynamic content management',
                    'Forms and order management',
                    'Custom business requirements',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelect({
                      id: 'custom-quotation',
                      name: 'Custom Dynamic Website',
                      billingType: 'one-time',
                      priceDisplay: '₹14,499+',
                      pricePeriod: 'custom quote',
                      badge: null,
                      tagline: '',
                      delivery: '',
                      support: '',
                      domainNote: '',
                      featured: false,
                      ctaLabel: 'Request Custom Quotation',
                      features: [],
                      formPackageValue: 'Enterprise / Custom Dynamic (Starting ₹14,499)',
                      suggestedRequirement: 'Custom Website Development',
                      suggestedBudget: 'Above ₹15,000',
                    })
                  }
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-violet-400/45 bg-violet-500/20 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-violet-500/30"
                >
                  <span>Request Custom Quotation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>

        {/* Concise Package Terms & Domain Transparency Note */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-[#07090e]/80 p-4 text-xs leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
          <p>
            <strong>Package &amp; Renewal Transparency:</strong> Hosting and SSL are included for the agreed term. Custom domain registration/renewal is included in the ₹14,499 package and optional on ₹1,000/month, ₹1,800, ₹3,999, ₹5,500, and ₹9,500 packages. Any applicable domain or hosting renewal terms after the initial period are shared clearly in writing before project confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
