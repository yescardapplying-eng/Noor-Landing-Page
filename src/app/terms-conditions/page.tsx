import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Noor Web',
  description: 'Terms and Conditions governing Noor Web website design & development packages and quotations.',
};

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc]">
      <Header isSubPage />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-bold text-violet-200 uppercase">
          Service Agreement
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-2 text-xs text-slate-400">Last Updated: December 2026</p>

        <div className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-[#0c111d] p-6 text-sm leading-relaxed text-slate-300 sm:p-8">
          <section>
            <h2 className="text-lg font-bold text-white">1. Scope of Services</h2>
            <p className="mt-2">
              Noor Web delivers website design and development strictly according to the selected package or written quotation agreed with the client (including Monthly Business Website ₹1,000/month recurring, Professional Landing Page ₹1,800 one-time, Launchpad One-Page ₹3,999, Growth Multi-Page Pro ₹5,500, Enterprise Dynamic Elite ₹9,500, and Custom E-Commerce &amp; Business Platform ₹14,499).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. Domain, Hosting &amp; Renewals</h2>
            <p className="mt-2">
              Hosting and SSL security inclusions apply as stated in the selected package. Custom domain registration is included in the ₹14,499 platform tier and optional on other tiers. Applicable renewal terms for domains, hosting, or monthly recurring plans are confirmed prior to project start.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. Client Content &amp; Timelines</h2>
            <p className="mt-2">
              Estimated delivery timelines (typically 2–4 working days for starter/monthly sites and 5–10 working days for larger builds) begin once business details, logos, photos, and initial milestone payment are confirmed.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. Invoicing &amp; Support</h2>
            <p className="mt-2">
              An Official Commercial Invoice is issued for every payment by {NOORWEB_BRAND.legalName} ({NOORWEB_BRAND.udyamNumber}). Included post-delivery support applies for the period specified in the package (3 or 6 months) during {NOORWEB_BRAND.supportHours}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">5. No Guaranteed Rankings or Sales</h2>
            <p className="mt-2">
              We build search-friendly, responsive websites designed to support business communication and marketing. Search engine rankings, ad performance, and sales depend on external market and platform factors and are not guaranteed.
            </p>
          </section>

          <div className="pt-2">
            <Link href="/" className="text-sm font-semibold text-cyan-300 underline">
              &larr; Back to Landing Page
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
