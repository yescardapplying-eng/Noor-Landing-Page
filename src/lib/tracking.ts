declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function pushDataLayerEvent(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // Never include PII (name, phone, email) in standard dataLayer/GA4 events
  window.dataLayer.push({
    event,
    ...params,
  });
}

export function trackQuoteCtaClick(location: string): void {
  pushDataLayerEvent('quote_cta_click', { cta_location: location });
}

export function trackPackageSelected(packageName: string, priceLabel: string): void {
  pushDataLayerEvent('package_selected', {
    package_name: packageName,
    package_price: priceLabel,
  });
}

export function trackFormStart(): void {
  pushDataLayerEvent('form_start', { form_name: 'website_quote_enquiry' });
}

export function trackWhatsAppClick(location: string): void {
  pushDataLayerEvent('whatsapp_click', { cta_location: location });
}

export function trackPhoneClick(location: string): void {
  pushDataLayerEvent('phone_click', { cta_location: location });
}

export function trackPortfolioView(projectSlug: string, projectType: string): void {
  pushDataLayerEvent('portfolio_view', {
    project_slug: projectSlug,
    project_type: projectType,
  });
}

export function trackVerifiedLeadConversion(leadReference: string, packageName?: string): void {
  if (typeof window === 'undefined' || !leadReference) return;

  const dedupeKey = `nw_conv_fired_${leadReference}`;
  try {
    if (window.sessionStorage.getItem(dedupeKey) === '1') {
      return;
    }
    window.sessionStorage.setItem(dedupeKey, '1');
  } catch {
    // Proceed even if sessionStorage is restricted
  }

  pushDataLayerEvent('form_submit_success', {
    transaction_id: leadReference,
    package_name: packageName || 'unspecified',
  });

  pushDataLayerEvent('generate_lead', {
    transaction_id: leadReference,
    currency: 'INR',
    lead_type: 'website_design_enquiry',
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
  const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
  if (adsId && adsLabel && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: `${adsId}/${adsLabel}`,
      transaction_id: leadReference,
    });
  }
}
