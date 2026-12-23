'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { BUDGET_OPTIONS, NOORWEB_BRAND, WEBSITE_REQUIREMENT_OPTIONS } from '@/lib/noorweb-data';
import { getStoredAttribution } from '@/lib/attribution';
import { trackFormStart, trackPhoneClick, trackWhatsAppClick } from '@/lib/tracking';

interface LeadEnquiryFormProps {
  preselectedPackage: string;
  preselectedRequirement: string;
  preselectedBudget: string;
  preselectedIndustry: string;
}

function validateIndianMobile(raw: string): string | null {
  let digits = raw.replace(/\D+/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    return null;
  }
  return `+91${digits}`;
}

export function LeadEnquiryForm({
  preselectedPackage,
  preselectedRequirement,
  preselectedBudget,
  preselectedIndustry,
}: LeadEnquiryFormProps) {
  const router = useRouter();
  const hasTrackedStart = useRef(false);
  const submittingRef = useRef(false);

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [websiteRequirement, setWebsiteRequirement] = useState('New Business Website');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [preferredContact, setPreferredContact] = useState<'Phone Call' | 'WhatsApp' | 'Either'>('Either');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedPackage) setSelectedPackage(preselectedPackage);
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedRequirement) setWebsiteRequirement(preselectedRequirement);
  }, [preselectedRequirement]);

  useEffect(() => {
    if (preselectedBudget) setEstimatedBudget(preselectedBudget);
  }, [preselectedBudget]);

  useEffect(() => {
    if (preselectedIndustry) setBusinessType(preselectedIndustry);
  }, [preselectedIndustry]);

  const handleInteractionStart = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackFormStart();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setSubmitError('');
    const errors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      errors.full_name = 'Please enter your full name (minimum 2 characters).';
    }
    const normalizedMobile = validateIndianMobile(mobileNumber);
    if (!normalizedMobile) {
      errors.mobile_number = 'Please enter a valid 10-digit Indian mobile number (with or without +91).';
    }
    if (!businessName.trim() && !businessType.trim()) {
      errors.business_name = 'Please enter your business name or select/enter your business type.';
    }
    if (!websiteRequirement) {
      errors.website_requirement = 'Please select your website requirement.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    submittingRef.current = true;
    setIsSubmitting(true);

    const apiBase = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
    const endpoint = apiBase ? `${apiBase}/api/leads.php` : '/api/leads.php';
    const attribution = getStoredAttribution();

    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          mobile_number: normalizedMobile,
          business_name: businessName.trim(),
          business_type: businessType.trim(),
          website_requirement: websiteRequirement,
          selected_package: selectedPackage,
          estimated_budget: estimatedBudget,
          preferred_contact_method: preferredContact,
          additional_requirements: additionalRequirements.trim(),
          website_url: honeypot, // Honeypot field
          ...attribution,
        }),
      });

      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data || data.success !== true || !data.lead_reference) {
        if (data?.errors) {
          setFieldErrors(data.errors);
        }
        setSubmitError(
          data?.message ||
            'Unable to submit your enquiry right now. Please try again or contact us directly on WhatsApp or phone.'
        );
        setIsSubmitting(false);
        submittingRef.current = false;
        return;
      }

      try {
        window.sessionStorage.setItem(
          'nw_last_submission',
          JSON.stringify({
            lead_reference: data.lead_reference,
            selected_package: selectedPackage || websiteRequirement,
            submitted_at: new Date().toISOString(),
          })
        );
      } catch {
        // Ignore storage restrictions
      }

      router.push(`/thank-you?ref=${encodeURIComponent(data.lead_reference)}`);
    } catch {
      setSubmitError(
        `Connection issue while saving your enquiry. Your details are still here—please try again or call ${NOORWEB_BRAND.phoneDisplay}.`
      );
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  };

  const whatsappDirectHref = `https://wa.me/${NOORWEB_BRAND.whatsappNumber}?text=${encodeURIComponent(
    NOORWEB_BRAND.whatsappMessage
  )}`;

  return (
    <section id="enquiry-form" className="border-b border-white/10 bg-[#0c111d] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold tracking-wider text-emerald-300 uppercase">
            Free Consultation &amp; Quotation
          </span>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">
            Let&apos;s Build Your <span className="gradient-text">Business Website</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Share your business requirements and our team will help you choose the right website solution.
          </p>

          <div className="mt-6 rounded-2xl border border-cyan-500/25 bg-[#111827] p-5">
            <h3 className="text-base font-bold text-white">Get a Free Website Consultation &amp; Quotation</h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-300 sm:text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Clear package recommendation matched to your budget (₹1,000/mo or ₹1,800–₹14,499 one-time).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Exact timeline, domain &amp; hosting scope before you pay anything.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Direct WhatsApp &amp; phone discussion with Noor Web&apos;s team ({NOORWEB_BRAND.supportHours}).</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href={NOORWEB_BRAND.phoneHref}
              onClick={() => trackPhoneClick('form_sidebar')}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/40"
            >
              Call Directly: {NOORWEB_BRAND.phoneDisplay}
            </a>
            <a
              href={whatsappDirectHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('form_sidebar')}
              className="noor-btn-whatsapp inline-flex min-h-[46px] items-center justify-center px-4 py-2.5 text-sm"
            >
              Chat on WhatsApp Instead
            </a>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/15 bg-[#111827] p-6 shadow-2xl sm:p-8">
            {selectedPackage && (
              <div className="mb-5 flex items-center justify-between gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs text-cyan-200 sm:text-sm">
                <span>
                  Selected Package: <strong>{selectedPackage}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPackage('')}
                  className="text-xs font-semibold text-slate-300 underline hover:text-white"
                >
                  Clear
                </button>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/15 p-3.5 text-xs text-rose-200 sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} onFocus={handleInteractionStart} noValidate className="space-y-4">
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_url">Website URL</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="full_name" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Rahul Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="noor-input"
                    aria-invalid={Boolean(fieldErrors.full_name)}
                  />
                  {fieldErrors.full_name && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.full_name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="mobile_number" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Mobile Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="mobile_number"
                    name="mobile_number"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. 9876543210 or +91 98765 43210"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="noor-input"
                    aria-invalid={Boolean(fieldErrors.mobile_number)}
                  />
                  {fieldErrors.mobile_number && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.mobile_number}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="business_name" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Business Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="business_name"
                    name="business_name"
                    type="text"
                    required
                    placeholder="e.g. Sharma Dental Clinic"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="noor-input"
                    aria-invalid={Boolean(fieldErrors.business_name)}
                  />
                  {fieldErrors.business_name && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.business_name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="business_type" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Business Type / Industry
                  </label>
                  <input
                    id="business_type"
                    name="business_type"
                    type="text"
                    placeholder="e.g. Clinic, Manufacturer, Interior"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="noor-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="website_requirement" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Website Requirement <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="website_requirement"
                    name="website_requirement"
                    required
                    value={websiteRequirement}
                    onChange={(e) => setWebsiteRequirement(e.target.value)}
                    className="noor-input"
                    aria-invalid={Boolean(fieldErrors.website_requirement)}
                  >
                    {WEBSITE_REQUIREMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.website_requirement && (
                    <p className="mt-1 text-xs text-rose-300">{fieldErrors.website_requirement}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="estimated_budget" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                    Estimated Budget <span className="text-slate-400">(Optional)</span>
                  </label>
                  <select
                    id="estimated_budget"
                    name="estimated_budget"
                    value={estimatedBudget}
                    onChange={(e) => setEstimatedBudget(e.target.value)}
                    className="noor-input"
                  >
                    <option value="">Select estimated budget</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                  Preferred Contact Method <span className="text-slate-400">(Optional)</span>
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['Phone Call', 'WhatsApp', 'Either'] as const).map((method) => {
                    const active = preferredContact === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPreferredContact(method)}
                        className={`min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition sm:text-sm ${
                          active
                            ? 'border-cyan-400 bg-cyan-400/15 text-white'
                            : 'border-white/15 bg-[#0c111d] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="additional_requirements" className="mb-1.5 block text-xs font-semibold text-slate-200 sm:text-sm">
                  Additional Requirements <span className="text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="additional_requirements"
                  name="additional_requirements"
                  rows={3}
                  placeholder="Share number of pages, city, reference links, or specific features you need..."
                  value={additionalRequirements}
                  onChange={(e) => setAdditionalRequirements(e.target.value)}
                  className="noor-input min-h-[88px] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="noor-btn-primary inline-flex min-h-[52px] w-full items-center justify-center gap-2 px-6 py-3 text-base disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>Saving Your Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Get My Free Website Quote</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>
                  By submitting this form, you agree that Noor Web may contact you regarding your website requirements. Please review our{' '}
                  <Link href="/privacy-policy" className="text-cyan-300 underline hover:text-cyan-200">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
