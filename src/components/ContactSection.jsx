import React, { useState, useEffect, useRef } from 'react';
import {
  Building,
  User,
  MapPin,
  Globe,
  Phone,
  MessageCircle,
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Calendar,
} from 'lucide-react';
import {
  SITE_INFO,
  SERVICE_DROPDOWN_OPTIONS,
  CONTACT_CONTENT,
} from '../data/siteContent';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();

const INITIAL_FORM_DATA = {
  fullName: '',
  companyName: '',
  mobile: '',
  email: '',
  siteLocation: '',
  preferredDate: '',
  serviceRequired: '',
  requirement: '',
};

const contactCards = [
  {
    label: 'Business Name',
    value: SITE_INFO.companyName,
    Icon: Building,
    type: 'text',
  },
  {
    label: 'Proprietor',
    value: SITE_INFO.proprietor,
    Icon: User,
    type: 'text',
  },
  {
    label: 'Location',
    value: SITE_INFO.locationShort,
    Icon: MapPin,
    type: 'text',
  },
  {
    label: 'Service Coverage',
    value: SITE_INFO.serviceCoverage,
    Icon: Globe,
    type: 'text',
  },
  {
    label: 'Phone / WhatsApp',
    value: SITE_INFO.phoneDisplay,
    href: SITE_INFO.phoneHref,
    whatsappHref: SITE_INFO.whatsappUrl,
    Icon: Phone,
    type: 'phone_whatsapp',
  },
  {
    label: 'Email',
    value: SITE_INFO.email,
    href: SITE_INFO.emailHref,
    Icon: Mail,
    type: 'link',
  },
];

function normalizeIndianMobile(rawValue) {
  let digits = rawValue.replace(/\D/g, '');
  if (digits.startsWith('0091') && digits.length > 12) {
    digits = digits.slice(4);
  } else if (digits.startsWith('91') && digits.length > 10) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length > 10) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

function validateForm(data) {
  const errors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const normalizedMobile = normalizeIndianMobile(data.mobile);
  if (!data.mobile.trim()) {
    errors.mobile = 'Please enter your 10-digit mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile =
      'Please enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  if (data.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!data.requirement.trim()) {
    errors.requirement = 'Please provide a brief description of your requirement.';
  } else if (data.requirement.trim().length < 10) {
    errors.requirement =
      'Please provide at least 10 characters describing your requirement.';
  }

  return errors;
}

export default function ContactSection({
  selectedService,
  selectionToken,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const siteLocationInputRef = useRef(null);

  // Preselect service whenever user clicks "Enquire" on a service slide or hero CTA
  useEffect(() => {
    if (!selectionToken) return;
    if (selectedService) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: selectedService,
      }));
    }
    const focusTimer = setTimeout(() => {
      siteLocationInputRef.current?.focus({ preventScroll: true });
    }, 550);
    return () => clearTimeout(focusTimer);
  }, [selectedService, selectionToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (submitStatus) {
      setSubmitStatus(null);
      setSubmitError('');
    }
  };

  const handleMobileChange = (e) => {
    const cleaned = normalizeIndianMobile(e.target.value);
    setFormData((prev) => ({ ...prev, mobile: cleaned }));

    if (errors.mobile) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.mobile;
        return next;
      });
    }

    if (submitStatus) {
      setSubmitStatus(null);
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('validation_error');
      setSubmitError('');
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'your_web3forms_access_key_here') {
      setSubmitStatus('missing_key');
      setSubmitError('');
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitError('');

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Audit/Service Enquiry${formData.serviceRequired ? ` – ${formData.serviceRequired}` : ''} | ${formData.fullName.trim()}`,
        from_name: `${SITE_INFO.companyName} Website`,
        ...(formData.email.trim() ? { replyto: formData.email.trim() } : {}),
        'Full Name': formData.fullName.trim(),
        'Company / Organisation': formData.companyName.trim() || 'Not provided',
        'Mobile Number': `+91 ${formData.mobile.trim()}`,
        'Email Address': formData.email.trim() || 'Not provided',
        'Service Required': formData.serviceRequired || 'Not specified',
        'Site Location': formData.siteLocation.trim() || 'Not provided',
        'Preferred Date': formData.preferredDate || 'Not specified',
        'Requirement Details': formData.requirement.trim(),
        botcheck,
      };

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus('success');
        setFormData(INITIAL_FORM_DATA);
        setBotcheck(false);
      } else {
        setSubmitStatus('error');
        setSubmitError(
          result?.message || 'Unable to send your enquiry right now. Please try again.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setSubmitError(
        'Network error while submitting your enquiry. Please check your connection or use Email/WhatsApp below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildDirectEmailHref = () => {
    const subject = encodeURIComponent(
      `Business Enquiry${formData.serviceRequired ? ` – ${formData.serviceRequired}` : ''} | ${formData.fullName.trim() || SITE_INFO.companyName}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${formData.fullName.trim()}`,
        formData.companyName.trim() ? `Company/Organisation: ${formData.companyName.trim()}` : null,
        `Mobile Number: +91 ${formData.mobile.trim()}`,
        formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
        formData.serviceRequired ? `Service Required: ${formData.serviceRequired}` : null,
        formData.siteLocation.trim() ? `Site Location: ${formData.siteLocation.trim()}` : null,
        formData.preferredDate ? `Preferred Date: ${formData.preferredDate}` : null,
        '',
        'Requirement Details:',
        formData.requirement.trim(),
      ]
        .filter((line) => line !== null)
        .join('\n')
    );

    return `${SITE_INFO.emailHref}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#F6F8FB] py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#A3721B] mb-3">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0D2244] mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {CONTACT_CONTENT.heading}
          </h2>
          <div className="w-20 h-[2.5px] bg-[#C89436] mx-auto mb-5 rounded-full" />
          <p className="text-[#5A6577] text-base md:text-lg leading-relaxed">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        {/* Two-Column Layout — Enquiry Form FIRST on mobile for quick conversion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN (Desktop) / BELOW FORM (Mobile) — Contact Info Cards */}
          <div className="space-y-4 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactCards.map(({ label, value, href, whatsappHref, Icon, type }) => (
                <div
                  key={label}
                  className="bg-white rounded-2xl p-4 border border-[#E2E8F0] shadow-sm flex items-center gap-4 hover:shadow-md hover:border-[#C89436]/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-full bg-[#0D2244]/8 text-[#C89436] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                      {label}
                    </p>
                    {type === 'phone_whatsapp' && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                        <a
                          href={href}
                          className="text-sm sm:text-base font-semibold text-[#0D2244] hover:text-[#C89436] transition-colors break-words"
                        >
                          {value}
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#25D366]/12 hover:bg-[#25D366]/20 text-[#0D2244] text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3 h-3 text-[#25D366]" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    )}
                    {type === 'link' && (
                      <a
                        href={href}
                        className="text-sm sm:text-base font-semibold text-[#0D2244] hover:text-[#C89436] transition-colors break-words"
                      >
                        {value}
                      </a>
                    )}
                    {type === 'text' && (
                      <p className="text-sm sm:text-base font-semibold text-[#1E293B] break-words">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Base Office Banner (replaces map placeholder) */}
            <div className="bg-[#0D2244] text-white rounded-2xl p-6 shadow-sm border border-[#C89436]/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C89436]/20 border border-[#C89436]/50 text-[#DFB054] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#DFB054]">
                  Base Location
                </p>
                <p className="text-lg font-bold text-white">
                  {SITE_INFO.locationShort}
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  On-site stock counts, fixed asset verification and audit field teams deployed across Gujarat &amp; India.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop) / TOP (Mobile) — Enquiry Form */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#E2E8F0] shadow-sm order-1 lg:order-2">
            <h3 className="text-xl font-bold text-[#0D2244] mb-1">
              Request an Audit Quote / Enquiry
            </h3>
            <p className="text-sm text-[#5A6577] mb-5">
              Fields marked with <span className="text-red-600 font-semibold">*</span> are required.
            </p>

            {formData.serviceRequired && (
              <div className="mb-5 rounded-xl bg-[#DFB054]/15 border border-[#C89436]/40 px-4 py-2.5 text-xs sm:text-sm text-[#0D2244] flex items-center justify-between gap-2">
                <span>
                  Selected Service: <strong>{formData.serviceRequired}</strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, serviceRequired: '' }))
                  }
                  className="text-xs font-semibold text-[#A3721B] hover:text-[#0D2244] cursor-pointer"
                >
                  Change
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Web3Forms Honeypot Anti-Spam Field */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {/* Service Required */}
              <div>
                <label
                  htmlFor="contact-serviceRequired"
                  className="block text-sm font-medium text-[#1E293B] mb-1.5"
                >
                  Service Required
                </label>
                <select
                  id="contact-serviceRequired"
                  name="serviceRequired"
                  value={formData.serviceRequired}
                  onChange={handleChange}
                  className="w-full border border-[#E2E8F0] rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors"
                >
                  <option value="">Select a service (optional)</option>
                  {SERVICE_DROPDOWN_OPTIONS.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Site Location & Preferred Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-siteLocation"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Site Location
                  </label>
                  <input
                    ref={siteLocationInputRef}
                    id="contact-siteLocation"
                    name="siteLocation"
                    type="text"
                    placeholder="Warehouse / Factory / Office city or area"
                    value={formData.siteLocation}
                    onChange={handleChange}
                    className="w-full border border-[#E2E8F0] rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-preferredDate"
                    className="flex items-center gap-1.5 text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    <Calendar className="w-4 h-4 text-[#A3721B]" aria-hidden="true" />
                    <span>Preferred Audit Date</span>
                  </label>
                  <div className="relative">
                    <input
                      id="contact-preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full border border-[#E2E8F0] rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Full Name* & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={`w-full border rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-[#E2E8F0]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-companyName"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Company / Organisation Name
                  </label>
                  <input
                    id="contact-companyName"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or CA firm name (optional)"
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full border border-[#E2E8F0] rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors"
                  />
                </div>
              </div>

              {/* Mobile Number* & Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-mobile"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <div
                    className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#0D2244] focus-within:border-[#0D2244] transition-colors ${
                      errors.mobile ? 'border-red-500' : 'border-[#E2E8F0]'
                    }`}
                  >
                    <span className="px-3 py-3 bg-[#F6F8FB] border-r border-[#E2E8F0] text-sm font-semibold text-[#0D2244] select-none shrink-0">
                      +91
                    </span>
                    <input
                      id="contact-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      required
                      autoComplete="tel-national"
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={handleMobileChange}
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                      className="w-full p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none bg-white"
                    />
                  </div>
                  {errors.mobile && (
                    <p
                      id="error-mobile"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#1E293B] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full border rounded-xl p-3 min-h-[46px] text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors ${
                      errors.email ? 'border-red-500' : 'border-[#E2E8F0]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Brief Description of Requirement* */}
              <div>
                <label
                  htmlFor="contact-requirement"
                  className="block text-sm font-medium text-[#1E293B] mb-1.5"
                >
                  Brief Description of Requirement{' '}
                  <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-requirement"
                  name="requirement"
                  rows={4}
                  required
                  placeholder="Describe your audit scope, approximate SKU/asset count, warehouse/factory details or support needed..."
                  value={formData.requirement}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.requirement)}
                  aria-describedby={
                    errors.requirement ? 'error-requirement' : undefined
                  }
                  className={`w-full border rounded-xl p-3 text-base sm:text-sm text-[#1E293B] placeholder:text-[#9AA5B4] focus:outline-none focus:ring-2 focus:ring-[#0D2244] focus:border-[#0D2244] transition-colors resize-y ${
                    errors.requirement ? 'border-red-500' : 'border-[#E2E8F0]'
                  }`}
                />
                {errors.requirement && (
                  <p
                    id="error-requirement"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.requirement}
                  </p>
                )}
              </div>

              {/* Validation Error Summary */}
              {submitStatus === 'validation_error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>
                    Please review and correct the highlighted fields before
                    submitting your enquiry.
                  </p>
                </div>
              )}

              {/* Success Message */}
              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-emerald-900">
                      Enquiry Sent Successfully
                    </p>
                    <p className="text-emerald-800 mt-1 leading-relaxed">
                      Thank you for reaching out to {SITE_INFO.companyName}. Your
                      enquiry details have been sent to {SITE_INFO.email} and we will
                      contact you shortly.
                    </p>
                  </div>
                </div>
              )}

              {/* Submission Error Notice */}
              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-900">
                        Could Not Submit Enquiry
                      </p>
                      <p className="mt-1 leading-relaxed">{submitError}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    <a
                      href={buildDirectEmailHref()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D2244] text-white text-xs font-semibold hover:bg-[#1A365D] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send via Email
                    </a>
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C89436] text-white text-xs font-semibold hover:bg-[#B58228] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Connect on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {/* Missing Access Key Configuration Notice */}
              {submitStatus === 'missing_key' && (
                <div
                  role="status"
                  className="rounded-xl border border-[#0D2244]/20 bg-[#F6F8FB] p-4 text-sm text-[#1E293B] space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-[#0D2244] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0D2244]">
                        Web3Forms Access Key Required
                      </p>
                      <p className="text-[#5A6577] mt-1 leading-relaxed">
                        Add your Web3Forms access key to{' '}
                        <code className="px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-xs font-mono text-[#0D2244]">
                          VITE_WEB3FORMS_ACCESS_KEY
                        </code>{' '}
                        in <code className="px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-xs font-mono text-[#0D2244]">.env</code> and restart the server. Meanwhile, send via Email or WhatsApp below:
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    <a
                      href={buildDirectEmailHref()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D2244] text-white text-xs font-semibold hover:bg-[#1A365D] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send via Email
                    </a>
                    <a
                      href={SITE_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C89436] text-white text-xs font-semibold hover:bg-[#B58228] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Connect on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#0D2244] hover:bg-[#081730] disabled:opacity-60 text-white w-full py-4 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {CONTACT_CONTENT.submittingButtonText}
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#DFB054]" />
                    {CONTACT_CONTENT.submitButtonText}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
