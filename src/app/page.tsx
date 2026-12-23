'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeIndianRupee,
  CheckCircle2,
  Clock,
  Globe,
  Headphones,
  Layers,
  LayoutGrid,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { PricingSection } from '@/components/PricingSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { LeadEnquiryForm } from '@/components/LeadEnquiryForm';
import { FaqSection } from '@/components/FaqSection';
import { StickyMobileBar } from '@/components/StickyMobileBar';
import { Footer } from '@/components/Footer';
import { INDUSTRIES_LIST, NOORWEB_BRAND, WebsitePackage } from '@/lib/noorweb-data';
import { trackPhoneClick, trackQuoteCtaClick, trackWhatsAppClick } from '@/lib/tracking';

const TRUST_STRIP_ITEMS = [
  { icon: ShieldCheck, title: 'Udyam Registered Business', sub: NOORWEB_BRAND.udyamNumber },
  { icon: LayoutGrid, title: 'Professional Website Development', sub: 'Clean, modern business layouts' },
  { icon: BadgeIndianRupee, title: 'Transparent Package Pricing', sub: 'Clear scope & official invoice' },
  { icon: Smartphone, title: 'Mobile-First Design', sub: 'Built for phones, tablets & PCs' },
  { icon: Headphones, title: 'Dedicated Customer Support', sub: NOORWEB_BRAND.supportHours },
];

const BUSINESS_BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Build Customer Trust',
    desc: 'Present your business professionally and make a stronger first impression.',
  },
  {
    icon: Layers,
    title: 'Showcase Products & Services',
    desc: 'Display your products, services, photos, pricing, and important business information in one place.',
  },
  {
    icon: MessageSquare,
    title: 'Make Customer Enquiries Easier',
    desc: 'Allow customers to contact you directly through WhatsApp, phone calls, and enquiry forms.',
  },
  {
    icon: Clock,
    title: 'Stay Available Online',
    desc: 'Give customers access to your business information at any time.',
  },
  {
    icon: Smartphone,
    title: 'Reach Mobile Customers',
    desc: 'Provide a smooth browsing experience across smartphones, tablets, and desktops.',
  },
  {
    icon: TrendingUp,
    title: 'Support Your Business Growth',
    desc: 'Create a professional digital foundation that can support future marketing and advertising activities.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Affordable & Transparent Pricing',
    desc: 'Professional website solutions designed for different business budgets.',
  },
  {
    title: 'Customized for Your Business',
    desc: 'Website layouts and content tailored to your business requirements.',
  },
  {
    title: 'Responsive Website Design',
    desc: 'A consistent experience across mobile, tablet, laptop, and desktop screens.',
  },
  {
    title: 'Direct Communication',
    desc: 'Discuss your requirements directly with our team throughout the development process.',
  },
  {
    title: 'Reliable Development Process',
    desc: 'A structured workflow from requirement discussion to website delivery.',
  },
  {
    title: 'Professional Support',
    desc: 'Receive assistance with your website according to your selected package.',
  },
  {
    title: 'Complete Website Setup',
    desc: 'Get essential website setup services based on your selected package and requirements.',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'Share Your Requirements',
    desc: 'Tell us about your business, services, website goals, and preferred design.',
  },
  {
    step: 'Step 02',
    title: 'Receive Your Quotation',
    desc: 'We recommend a suitable website package and provide a clear quotation.',
  },
  {
    step: 'Step 03',
    title: 'Website Design & Development',
    desc: 'Our team creates your website based on the agreed requirements and design.',
  },
  {
    step: 'Step 04',
    title: 'Review & Launch',
    desc: 'Review your website, request agreed revisions, and launch your professional online presence.',
  },
];

export default function LandingPage() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedRequirement, setSelectedRequirement] = useState('New Business Website');
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');

  const scrollToForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePackageSelect = (pkg: WebsitePackage) => {
    setSelectedPackage(pkg.formPackageValue);
    setSelectedRequirement(pkg.suggestedRequirement);
    setSelectedBudget(pkg.suggestedBudget);
    scrollToForm();
  };

  const handleIndustrySelect = (industry: string) => {
    setSelectedIndustry(industry);
    scrollToForm();
  };

  const waHref = `https://wa.me/${NOORWEB_BRAND.whatsappNumber}?text=${encodeURIComponent(
    NOORWEB_BRAND.whatsappMessage
  )}`;

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc]">
      {/* SECTION 01: Header */}
      <Header onQuoteClick={scrollToForm} />

      <main>
        {/* SECTION 02: Hero Section */}
        <HeroSection onQuoteClick={scrollToForm} />

        {/* SECTION 03: Trust and Credibility Strip */}
        <section aria-label="Trust Highlights" className="border-b border-white/10 bg-[#0c111d] py-7">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
            {TRUST_STRIP_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#111827]/70 p-3.5"
                >
                  <div className="rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{item.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 04: Business Benefits */}
        <section className="border-b border-white/10 bg-[#07090e] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold tracking-wider text-violet-200 uppercase">
                Business Value
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                More Than a Website — A Professional <span className="gradient-text">Online Presence</span>
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Your website helps customers discover your business, explore your services, and contact you with confidence. We build websites designed around your actual business requirements.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BUSINESS_BENEFITS.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                    className="noor-card p-6"
                  >
                    <div className="inline-flex rounded-xl border border-cyan-400/25 bg-cyan-400/10 p-3 text-cyan-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{b.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 05: Website Pricing Packages */}
        <PricingSection onSelectPackage={handlePackageSelect} />

        {/* SECTION 06: Real Website Portfolio */}
        <PortfolioSection />

        {/* SECTION 07: Industries We Serve */}
        <section id="industries" className="border-b border-white/10 bg-[#0c111d]/75 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                Industry-Tailored Designs
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                Website Solutions for <span className="gradient-text">Every Type of Business</span>
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Whether you run a local business, professional service, manufacturing company, or growing enterprise, we can design a website based on your business needs. Select your industry below to prefill your enquiry.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {INDUSTRIES_LIST.map((industry) => {
                const isSelected = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => handleIndustrySelect(industry)}
                    className={`flex min-h-[54px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition sm:text-sm ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-400/15 text-white'
                        : 'border-white/10 bg-[#111827] text-slate-200 hover:border-cyan-400/40 hover:bg-[#162033]'
                    }`}
                  >
                    <span>{industry}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 text-center">
              <a
                href="#enquiry-form"
                onClick={() => {
                  trackQuoteCtaClick('industries_cta');
                  scrollToForm();
                }}
                className="noor-btn-primary inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm sm:text-base"
              >
                <span>Discuss Your Business Website</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 08: Why Choose Noor Web */}
        <section id="why-noor-web" className="border-b border-white/10 bg-[#07090e] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-300 uppercase">
                The Noor Web Approach
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                Why Businesses Choose <span className="gradient-text">Noor Web</span>
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.title} className="noor-card p-4">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                      <div>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0c111d] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-slate-300">
                  <span>binaaircon.in &bull; Live Client Website</span>
                  <span className="text-emerald-300 font-semibold">Mobile &amp; Desktop Ready</span>
                </div>
                <img
                  src="/images/portfolio/bina-aircon.webp"
                  alt="Bina Aircon responsive business website built by Noor Web"
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
                <div className="flex items-center justify-between gap-3 border-t border-white/10 p-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>Official Commercial Invoice &amp; Clear Scope</span>
                  </div>
                  <Award className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 09: Website Development Process */}
        <section className="border-b border-white/10 bg-[#0c111d]/75 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold tracking-wider text-violet-200 uppercase">
                <Workflow className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                Simple Workflow
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
                Get Your Business Website in <span className="gradient-text">Simple Steps</span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="noor-card p-6"
                >
                  <span className="inline-block rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-bold text-cyan-300">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-9 text-center">
              <a
                href="#enquiry-form"
                onClick={() => {
                  trackQuoteCtaClick('process_cta');
                  scrollToForm();
                }}
                className="noor-btn-primary inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm sm:text-base"
              >
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <span>Start Your Website Project</span>
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 10 (Testimonials): Omitted until verified customer testimonials are provided */}

        {/* SECTION 11: Primary Lead Generation Form */}
        <LeadEnquiryForm
          preselectedPackage={selectedPackage}
          preselectedRequirement={selectedRequirement}
          preselectedBudget={selectedBudget}
          preselectedIndustry={selectedIndustry}
        />

        {/* SECTION 12: Frequently Asked Questions */}
        <FaqSection />

        {/* SECTION 13: Final Conversion CTA */}
        <section className="border-b border-white/10 bg-gradient-to-r from-cyan-950/35 via-[#0c111d] to-violet-950/35 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Sparkles className="mx-auto h-7 w-7 text-cyan-400" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
              Ready to Take Your Business Online?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Get a professional website designed around your business, budget, and customer requirements.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#enquiry-form"
                onClick={() => {
                  trackQuoteCtaClick('final_cta');
                  scrollToForm();
                }}
                className="noor-btn-primary inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base"
              >
                <span>Get a Free Website Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={NOORWEB_BRAND.phoneHref}
                onClick={() => trackPhoneClick('final_cta')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-cyan-400/50"
              >
                <PhoneCall className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Talk to Our Website Expert</span>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('final_cta')}
                className="noor-btn-whatsapp inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 14: Footer */}
      <Footer />

      {/* Sticky Mobile Conversion Bar */}
      <StickyMobileBar onQuoteClick={scrollToForm} />
    </div>
  );
}
