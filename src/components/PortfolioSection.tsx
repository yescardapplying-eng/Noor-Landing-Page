'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, X } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS, PortfolioProject } from '@/lib/noorweb-data';
import { trackPortfolioView } from '@/lib/tracking';

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<PortfolioProject | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const openPreview = (item: PortfolioProject) => {
    trackPortfolioView(item.slug, item.projectType);
    setPreviewItem(item);
  };

  return (
    <section id="portfolio" className="border-b border-white/10 bg-[#07090e] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-300 uppercase">
            Real Work &amp; Previews
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
            Explore Websites Designed by <span className="gradient-text">Noor Web</span>
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Discover how we create professional websites for different businesses and industries. Live client websites and demonstration previews are clearly labeled below.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Portfolio Categories">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-cyan-400 bg-cyan-400/15 text-white'
                    : 'border-white/10 bg-[#0c111d] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              className="noor-card group flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0c111d]">
                <img
                  src={item.screenshot}
                  alt={`${item.title} website screenshot`}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  className={`absolute top-3 left-3 rounded-full border px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-md ${
                    item.projectType === 'client'
                      ? 'border-emerald-400/40 bg-emerald-950/80 text-emerald-300'
                      : 'border-violet-400/40 bg-violet-950/80 text-violet-200'
                  }`}
                >
                  {item.projectType === 'client' ? 'Live Client Website' : 'Demo Preview'}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs font-semibold text-cyan-300">{item.category}</div>
                <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{item.shortDescription}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openPreview(item)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                  >
                    <Eye className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Preview Design</span>
                  </button>

                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPortfolioView(item.slug, 'external_visit')}
                      className="noor-btn-primary inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 px-3.5 py-2 text-xs"
                    >
                      <span>View Website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolioModalTitle"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c111d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <h3 id="portfolioModalTitle" className="text-base font-bold text-white sm:text-lg">
                    {previewItem.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                      previewItem.projectType === 'client'
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-violet-400/40 bg-violet-500/15 text-violet-200'
                    }`}
                  >
                    {previewItem.projectType === 'client' ? 'Live Client Website' : 'Demo Preview'}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{previewItem.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto bg-[#07090e] p-4">
              <img
                src={previewItem.screenshot}
                alt={`${previewItem.title} full preview`}
                width={960}
                height={600}
                className="mx-auto w-full rounded-xl border border-white/10 object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
              <p className="text-xs text-slate-300 sm:text-sm">{previewItem.shortDescription}</p>
              <div className="flex items-center gap-2.5">
                {previewItem.liveUrl && (
                  <a
                    href={previewItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="noor-btn-primary inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 text-xs"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href="#enquiry-form"
                  onClick={() => setPreviewItem(null)}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-cyan-400"
                >
                  Request Similar Design
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
