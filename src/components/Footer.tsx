import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';

export function Footer() {
  return (
    <footer className="bg-[#07090e] pt-12 pb-24 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img src="/images/logo.svg" alt="Noor Web Logo" width={168} height={42} className="h-10 w-auto" />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              Noor Web builds modern, mobile-responsive business websites and lead generation systems for businesses across India with transparent pricing and official invoicing.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              {NOORWEB_BRAND.udyamLabel}: <strong className="text-cyan-300">{NOORWEB_BRAND.udyamNumber}</strong>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <a href={NOORWEB_BRAND.officialWebsite} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">
                  Official Website (noorweb.in)
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-cyan-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="hover:text-cyan-300">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Business Contact</h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <a href={NOORWEB_BRAND.phoneHref} className="hover:text-cyan-300">
                  {NOORWEB_BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <a href={`mailto:${NOORWEB_BRAND.email}`} className="hover:text-cyan-300">
                  {NOORWEB_BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>{NOORWEB_BRAND.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Noor Web. All Rights Reserved.</p>
          <p>Support Hours: {NOORWEB_BRAND.supportHours}</p>
        </div>
      </div>
    </footer>
  );
}
