'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS_LIST } from '@/lib/noorweb-data';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="border-b border-white/10 bg-[#07090e] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-300 uppercase">
            Clear Answers
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS_LIST.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const btnId = `faq-btn-${idx}`;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition ${
                  isOpen ? 'border-cyan-400/40 bg-[#0c111d]' : 'border-white/10 bg-[#0c111d]/70'
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} role="region" aria-labelledby={btnId} className="px-5 pb-4 text-sm leading-relaxed text-slate-300">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
