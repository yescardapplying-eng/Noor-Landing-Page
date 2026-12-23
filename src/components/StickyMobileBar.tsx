'use client';

import { useEffect, useState } from 'react';
import { FileText, MessageCircle, Phone } from 'lucide-react';
import { NOORWEB_BRAND } from '@/lib/noorweb-data';
import { trackPhoneClick, trackQuoteCtaClick, trackWhatsAppClick } from '@/lib/tracking';

interface StickyMobileBarProps {
  onQuoteClick?: () => void;
}

export function StickyMobileBar({ onQuoteClick }: StickyMobileBarProps) {
  const [hiddenForKeyboard, setHiddenForKeyboard] = useState(false);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        setHiddenForKeyboard(true);
      }
    };
    const onFocusOut = () => {
      setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (!active || !['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) {
          setHiddenForKeyboard(false);
        }
      }, 120);
    };

    const vp = window.visualViewport;
    const onViewportResize = () => {
      if (!vp) return;
      if (window.innerHeight - vp.height > 150) {
        setHiddenForKeyboard(true);
      } else {
        setHiddenForKeyboard(false);
      }
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    vp?.addEventListener('resize', onViewportResize);

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      vp?.removeEventListener('resize', onViewportResize);
    };
  }, []);

  if (hiddenForKeyboard) {
    return null;
  }

  const waHref = `https://wa.me/${NOORWEB_BRAND.whatsappNumber}?text=${encodeURIComponent(
    NOORWEB_BRAND.whatsappMessage
  )}`;

  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-white/15 bg-[#07090e]/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick Contact Actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={NOORWEB_BRAND.phoneHref}
          onClick={() => trackPhoneClick('sticky_mobile_bar')}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2 text-xs font-bold text-white"
        >
          <Phone className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('sticky_mobile_bar')}
          className="noor-btn-whatsapp flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href="#enquiry-form"
          onClick={() => {
            trackQuoteCtaClick('sticky_mobile_bar');
            onQuoteClick?.();
          }}
          className="noor-btn-primary flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Get Quote</span>
        </a>
      </div>
    </div>
  );
}
