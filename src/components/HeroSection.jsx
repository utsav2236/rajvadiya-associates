import React from 'react';
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react';
import { HERO_CONTENT, SITE_INFO } from '../data/siteContent';

function ShieldCheckGoldIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="w-6 h-6 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 4.5L7.5 8.8V16.8C7.5 23.6 12 29.4 18 31.5C24 29.4 28.5 23.6 28.5 16.8V8.8L18 4.5Z"
        stroke="#0D2244"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M13 18.2L16.4 21.6L23.5 14.5"
        stroke="#C89436"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HandshakeNavyIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="w-6 h-6 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5.5 15.5L10.5 10.5C11.3 9.7 12.6 9.6 13.5 10.3L16.5 12.5"
        stroke="#0D2244"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 15.5L25.5 10.5C24.7 9.7 23.4 9.6 22.5 10.3L18.5 13.3C17.5 14 16.2 14 15.3 13.2"
        stroke="#0D2244"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 13.3L15.8 16C15 16.8 15 18 15.8 18.7C16.5 19.4 17.7 19.4 18.5 18.7L21 16.2L26.2 21.2C27 22 27 23.3 26.2 24.1C25.4 24.9 24.1 24.9 23.3 24.1L22 22.8"
        stroke="#0D2244"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 19L15.2 25.2C16.1 26.1 17.5 26.1 18.3 25.2L19 24.5"
        stroke="#0D2244"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 21.5L13.5 19.5M14 24L16 22M16.5 26.5L18.5 24.5"
        stroke="#0D2244"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M21 25.5L23 23.5"
        stroke="#0D2244"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M4.5 16.5L8.5 20.5M31.5 16.5L27.5 20.5"
        stroke="#0D2244"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GrowthChartGoldIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="w-6 h-6 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="7" y="21" width="4.5" height="8" rx="0.8" stroke="#0D2244" strokeWidth="1.8" />
      <rect x="15.5" y="16.5" width="4.5" height="12.5" rx="0.8" stroke="#0D2244" strokeWidth="1.8" />
      <rect x="24" y="12" width="4.5" height="17" rx="0.8" stroke="#0D2244" strokeWidth="1.8" />
      <path
        d="M6.5 17.5L15.5 11.5L19.5 13.5L27.5 7.5"
        stroke="#C89436"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 7.2H27.8V11.5"
        stroke="#C89436"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroSection({ onRequestQuote }) {
  const handleQuoteClick = () => {
    if (onRequestQuote) {
      onRequestQuote('Stock & Inventory Audit');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="bg-white border-b border-[#E2E8F0]">
      {/* Compact Hero + Minimal 4 Cards Fitting Above the Fold */}
      <div className="bg-white overflow-hidden pt-20 pb-4 sm:pt-22 lg:pt-22 lg:pb-5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-4">
            {/* LEFT CONTENT — Always first on mobile & desktop */}
            <div className="lg:col-span-6 relative z-10 flex flex-col">
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-wide uppercase text-[#A3721B] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#C89436] shrink-0" aria-hidden="true" />
                <span>{HERO_CONTENT.eyebrow}</span>
              </div>

              <h1
                className="text-[28px] sm:text-4xl lg:text-[38px] xl:text-[42px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0D2244] mb-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <span className="text-[#C89436]">Stock Audits</span> &amp;
                <br />
                Fixed Asset Verification
              </h1>

              <div className="w-24 sm:w-32 h-[2.5px] bg-[#C89436] mb-3" aria-hidden="true" />

              <p className="text-sm sm:text-[15.5px] text-[#1E293B] leading-[1.5] mb-5 max-w-[475px]">
                {HERO_CONTENT.description}
              </p>

              {/* Pill CTAs — Full width & comfortable 48px touch targets on mobile */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-5">
                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0D2244] text-white px-6 py-3 min-h-[46px] rounded-full font-semibold text-sm sm:text-[14.5px]
                    transition-all duration-200 hover:bg-[#081730] hover:shadow-lg hover:shadow-[#0D2244]/20 active:scale-[0.98] cursor-pointer"
                >
                  <span>{HERO_CONTENT.primaryButtonText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#0D2244] border border-[#0D2244]/60 px-6 py-3 min-h-[46px] rounded-full font-semibold text-sm sm:text-[14.5px]
                    transition-all duration-200 hover:border-[#0D2244] hover:bg-[#F6F8FB] hover:shadow-md active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>{HERO_CONTENT.secondaryButtonText}</span>
                </a>
              </div>

              {/* Compact Trust Strip */}
              <div className="hidden sm:flex items-center gap-x-0">
                <div className="flex items-center gap-2 pr-4">
                  <ShieldCheckGoldIcon />
                  <span className="text-xs font-medium leading-tight text-[#1E293B]">
                    On-Site Audit
                    <br />
                    Field Teams
                  </span>
                </div>

                <div className="w-px h-7 bg-[#CBD5E1] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 px-4">
                  <HandshakeNavyIcon />
                  <span className="text-xs font-medium leading-tight text-[#1E293B]">
                    Accuracy &amp;
                    <br />
                    Reconciliation
                  </span>
                </div>

                <div className="w-px h-7 bg-[#CBD5E1] shrink-0" aria-hidden="true" />

                <div className="flex items-center gap-2 pl-4">
                  <GrowthChartGoldIcon />
                  <span className="text-xs font-medium leading-tight text-[#1E293B]">
                    {HERO_CONTENT.locationLabel}
                    <br />
                    &amp; PAN India
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT HERO IMAGE — Natural 16:9 ratio, compact height */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl lg:rounded-l-none lg:rounded-r-2xl overflow-hidden aspect-video max-h-[380px] xl:max-h-[400px] w-full bg-white shadow-md border border-[#E2E8F0] lg:border-l-0">
                <img
                  src={HERO_CONTENT.heroImage.src}
                  alt={HERO_CONTENT.heroImage.alt}
                  className="w-full h-full object-contain bg-white"
                />
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/75 to-transparent pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* 4 Minimal Compact Cards Fitting Inside Hero Page (2x2 on Mobile, 4-in-1-row on Desktop) */}
          <div className="mt-4 lg:mt-5 pt-4 border-t border-[#E2E8F0] grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {HERO_CONTENT.highlightCards.map((card) => (
              <div
                key={card.id}
                className="flex items-center gap-2.5 sm:gap-3 bg-[#F6F8FB] hover:bg-white rounded-xl p-2 sm:p-2.5 border border-[#E2E8F0] hover:border-[#C89436]/50 transition-all shadow-2xs"
              >
                <div
                  className={`w-12 h-11 sm:w-16 sm:h-12 rounded-lg overflow-hidden shrink-0 border border-[#E2E8F0] ${
                    card.isLogo
                      ? 'bg-white flex items-center justify-center p-1.5'
                      : 'bg-white'
                  }`}
                >
                  <img
                    src={card.src}
                    alt={card.alt}
                    className={
                      card.isLogo
                        ? 'w-full h-full object-contain select-none'
                        : 'w-full h-full object-cover'
                    }
                    draggable={false}
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className="text-base sm:text-xl font-extrabold text-[#C89436] leading-none"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {card.metric}
                  </p>
                  <p className="text-[11px] sm:text-xs font-bold text-[#0D2244] mt-1 leading-tight line-clamp-2">
                    {card.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
