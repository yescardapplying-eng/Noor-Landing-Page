export interface AttributionData {
  landing_page_url: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  gbraid: string;
  wbraid: string;
}

const STORAGE_KEY = 'nw_attribution_v1';

const EMPTY_ATTR: AttributionData = {
  landing_page_url: '',
  referrer: '',
  utm_source: '',
  utm_medium: '',
  utm_campaign: '',
  utm_term: '',
  utm_content: '',
  gclid: '',
  gbraid: '',
  wbraid: '',
};

export function captureAndPersistAttribution(): AttributionData {
  if (typeof window === 'undefined') {
    return EMPTY_ATTR;
  }

  let stored: Partial<AttributionData> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw);
    }
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const hasUrlTags =
    params.has('utm_source') ||
    params.has('utm_medium') ||
    params.has('utm_campaign') ||
    params.has('gclid') ||
    params.has('gbraid') ||
    params.has('wbraid');

  const merged: AttributionData = {
    landing_page_url: stored.landing_page_url || window.location.href,
    referrer: stored.referrer || document.referrer || '',
    utm_source: (hasUrlTags ? params.get('utm_source') : stored.utm_source) || params.get('utm_source') || '',
    utm_medium: (hasUrlTags ? params.get('utm_medium') : stored.utm_medium) || params.get('utm_medium') || '',
    utm_campaign: (hasUrlTags ? params.get('utm_campaign') : stored.utm_campaign) || params.get('utm_campaign') || '',
    utm_term: (hasUrlTags ? params.get('utm_term') : stored.utm_term) || params.get('utm_term') || '',
    utm_content: (hasUrlTags ? params.get('utm_content') : stored.utm_content) || params.get('utm_content') || '',
    gclid: (hasUrlTags ? params.get('gclid') : stored.gclid) || params.get('gclid') || '',
    gbraid: (hasUrlTags ? params.get('gbraid') : stored.gbraid) || params.get('gbraid') || '',
    wbraid: (hasUrlTags ? params.get('wbraid') : stored.wbraid) || params.get('wbraid') || '',
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage quota errors
  }

  return merged;
}

export function getStoredAttribution(): AttributionData {
  return captureAndPersistAttribution();
}
