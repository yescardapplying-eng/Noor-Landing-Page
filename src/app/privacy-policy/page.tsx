import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';

export const metadata: Metadata = {
  title: 'Privacy Policy | Noor Web',
  description: 'Privacy Policy explaining how Noor Web collects, stores, and uses website enquiry details.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#f8fafc]">
      <Header isSubPage />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300 uppercase">
          Legal Documentation
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-xs text-slate-400">Last Updated: December 2026</p>

        <div className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-[#0c111d] p-6 text-sm leading-relaxed text-slate-300 sm:p-8">
          <section>
            <h2 className="text-lg font-bold text-white">1. Who We Are</h2>
            <p className="mt-2">
              This website quotation landing page is operated by <strong>{NOORWEB_BRAND.legalName}</strong> ({NOORWEB_BRAND.udyamLabel}, Udyam Registration No: {NOORWEB_BRAND.udyamNumber}), located at {NOORWEB_BRAND.location}. Official website:{' '}
              <a href={NOORWEB_BRAND.officialWebsite} className="text-cyan-300 underline">
                noorweb.in
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
            <p className="mt-2">
              When you submit our website enquiry form, we collect the information you provide: Full Name, Mobile Number, Business Name, Business Type, Website Requirement, Estimated Budget, Preferred Contact Method, and Additional Requirements. We also record technical campaign attribution parameters (such as UTM tags, referrer URL, landing page URL, and Google Click IDs where present in the URL) to measure advertising effectiveness.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">3. How We Use Your Information</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>To contact you via phone call or WhatsApp regarding your website development quotation.</li>
              <li>To recommend an appropriate website package and prepare project scope documentation.</li>
              <li>To track enquiry status, schedule requested follow-ups, and prevent duplicate submissions.</li>
              <li>To measure Google Ads campaign performance without selling or sharing your contact data with third-party brokers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">4. Data Storage, Security &amp; Retention</h2>
            <p className="mt-2">
              Enquiries are stored securely in our private PostgreSQL database accessible only to authorized Noor Web administrators. You may request correction or deletion of your enquiry details at any time by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white">5. Contact Details</h2>
            <p className="mt-2">
              Email:{' '}
              <a href={`mailto:${NOORWEB_BRAND.email}`} className="text-cyan-300 underline">
                {NOORWEB_BRAND.email}
              </a>
              <br />
              Phone / WhatsApp:{' '}
              <a href={NOORWEB_BRAND.phoneHref} className="text-cyan-300 underline">
                {NOORWEB_BRAND.phoneDisplay}
              </a>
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
