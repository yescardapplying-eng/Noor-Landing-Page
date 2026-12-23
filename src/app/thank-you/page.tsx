'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Eye, Info, MessageCircle, PhoneCall } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';
import { trackPhoneClick, trackVerifiedLeadConversion, trackWhatsAppClick } from '@/lib/tracking';

interface StoredSubmission {
  lead_reference: string;
  selected_package?: string;
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [verifiedRef, setVerifiedRef] = useState<string | null>(null);
  const [pkgLabel, setPkgLabel] = useState<string>('');
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const queryRef = searchParams.get('ref');
    let stored: StoredSubmission | null = null;
    try {
      const raw = window.sessionStorage.getItem('nw_last_submission');
      if (raw) {
        stored = JSON.parse(raw);
      }
    } catch {
      stored = null;
    }

    if (queryRef && stored && stored.lead_reference === queryRef) {
      setVerifiedRef(queryRef);
      setPkgLabel(stored.selected_package || '');
      trackVerifiedLeadConversion(queryRef, stored.selected_package);
    }
    setChecked(true);
  }, [searchParams]);

  const waHref = `https://wa.me/${NOORWEB_BRAND.whatsappNumber}?text=${encodeURIComponent(
    verifiedRef
      ? `Hello Noor Web, I just submitted my website enquiry (Ref: ${verifiedRef}). Looking forward to discussing my requirements.`
      : NOORWEB_BRAND.whatsappMessage
  )}`;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      {!checked ? null : verifiedRef ? (
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0c111d] p-7 text-center shadow-2xl sm:p-10">
          <div className="mx-auto inline-flex rounded-full border border-emerald-400/35 bg-emerald-400/15 p-4 text-emerald-400">
            <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-white sm:text-4xl">
            Thank You for Your Enquiry!
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            We have received your website requirements. Our team will contact you to discuss your business and recommend a suitable website solution.
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-xl border border-cyan-400/30 bg-[#111827] p-4">
            <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Lead Reference Number</div>
            <div className="mt-1 text-2xl font-extrabold text-cyan-300">{verifiedRef}</div>
            {pkgLabel && (
              <div className="mt-1 text-xs text-slate-300">Selected Option: {pkgLabel}</div>
            )}
          </div>

          <div className="mx-auto mt-8 max-w-lg rounded-xl border border-white/10 bg-[#111827]/70 p-5 text-left">
            <h2 className="text-sm font-bold text-white">What Happens Next</h2>
            <ol className="mt-2.5 space-y-2 text-xs text-slate-300 sm:text-sm">
              <li>1. Our web specialist reviews your business type and website requirements.</li>
              <li>2. We contact you via phone or WhatsApp during support hours ({NOORWEB_BRAND.supportHours}).</li>
              <li>3. You receive a clear package recommendation, scope, timeline, and quotation.</li>
            </ol>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={NOORWEB_BRAND.phoneHref}
              onClick={() => trackPhoneClick('thank_you_page')}
              className="noor-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 text-sm"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('thank_you_page')}
              className="noor-btn-whatsapp inline-flex min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/#portfolio"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/40"
            >
              <Eye className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>View Portfolio</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-white/15 bg-[#0c111d] p-7 text-center sm:p-10">
          <div className="mx-auto inline-flex rounded-full border border-cyan-400/35 bg-cyan-400/15 p-3.5 text-cyan-400">
            <Info className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Looking to Request a Website Quote?</h1>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
            It looks like you visited this page directly without submitting the website enquiry form in this session. Submit your business requirements to receive your reference number and quotation.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/#enquiry-form" className="noor-btn-primary inline-flex min-h-[46px] items-center justify-center px-6 py-2.5 text-sm">
              Go to Enquiry Form
            </Link>
            <Link href="/#portfolio" className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white">
              View Portfolio
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc]">
      <Header isSubPage />
      <Suspense fallback={<div className="py-20 text-center text-sm text-slate-400">Loading...</div>}>
        <ThankYouContent />
      </Suspense>
      <Footer />
    </div>
  );
}
