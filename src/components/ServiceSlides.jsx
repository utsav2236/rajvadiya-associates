import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Warehouse,
  MonitorCheck,
  ClipboardList,
  Users,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MoveHorizontal,
} from 'lucide-react';
import { SERVICE_SLIDES } from '../data/siteContent';

const AUTO_ADVANCE_MS = 7000;

const SLIDE_ICONS = {
  'stock-inventory-audit': Warehouse,
  'fixed-asset-audit': MonitorCheck,
  'inventory-reconciliation': ClipboardList,
  'audit-manpower-field-support': Users,
};

export default function ServiceSlides({
  activeIndex,
  onChangeIndex,
  onEnquireService,
}) {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const currentIndex =
    typeof activeIndex === 'number' ? activeIndex : internalIndex;

  const setIndex = useCallback(
    (nextIdx) => {
      const wrapped = (nextIdx + SERVICE_SLIDES.length) % SERVICE_SLIDES.length;
      if (onChangeIndex) {
        onChangeIndex(wrapped);
      } else {
        setInternalIndex(wrapped);
      }
    },
    [onChangeIndex]
  );

  // Respect user reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Auto-advance through all 4 audit service slides every 7 seconds
  useEffect(() => {
    if (isPaused || prefersReducedMotion || SERVICE_SLIDES.length <= 1) return;

    const timer = setTimeout(() => {
      setIndex(currentIndex + 1);
    }, AUTO_ADVANCE_MS);

    return () => clearTimeout(timer);
  }, [currentIndex, isPaused, prefersReducedMotion, setIndex]);

  // Touch swipe tracking for mobile
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 45) {
        setIndex(currentIndex + 1);
      } else if (distance < -45) {
        setIndex(currentIndex - 1);
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  const currentSlide = SERVICE_SLIDES[currentIndex];
  const SlideIcon = SLIDE_ICONS[currentSlide.id] || Warehouse;
  const hasMultipleImages = currentSlide.images.length > 1;

  return (
    <section
      id="audit-services"
      className="bg-white py-10 sm:py-16 lg:py-20 border-b border-[#E2E8F0]"
    >
      {/* Anchor alias for legacy #audit links */}
      <span id="audit" className="block -mt-20 pt-20 pointer-events-none" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading matching mockup with flanking gold lines */}
        <div className="flex items-center justify-center gap-4 mb-10 sm:mb-12">
          <div className="hidden sm:block w-14 md:w-20 h-[2px] bg-[#C89436]" aria-hidden="true" />
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D2244] text-center"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Our Audit Services
          </h2>
          <div className="hidden sm:block w-14 md:w-20 h-[2px] bg-[#C89436]" aria-hidden="true" />
        </div>

        {/* Carousel Row: Desktop Left Arrow + Active Slide Card + Desktop Right Arrow */}
        <div
          className="relative flex items-center gap-4 lg:gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          {/* Desktop Previous Button */}
          <button
            type="button"
            onClick={() => setIndex(currentIndex - 1)}
            aria-label="Previous audit service"
            className="hidden md:flex w-11 h-11 rounded-full bg-white border border-[#C89436]/70 text-[#A3721B] hover:bg-[#0D2244] hover:text-white hover:border-[#0D2244] items-center justify-center shrink-0 shadow-sm transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Single Active Service Card */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setIndex(currentIndex - 1);
              if (e.key === 'ArrowRight') setIndex(currentIndex + 1);
            }}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Audit services showcase"
            className="relative flex-1 bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_12px_36px_rgba(13,34,68,0.08)] p-5 sm:p-8 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89436]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Text & Enquire Action */}
              <div className="lg:col-span-7 flex flex-col sm:flex-row items-start gap-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#F6F8FB] border border-[#E2E8F0] flex items-center justify-center shrink-0">
                  <SlideIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[#0D2244]" strokeWidth={1.6} />
                </div>

                <div className="flex-1">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#A3721B] mb-1">
                    Service {String(currentIndex + 1).padStart(2, '0')} of {String(SERVICE_SLIDES.length).padStart(2, '0')}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-[#0D2244] mb-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    {currentSlide.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#1E293B] leading-relaxed mb-2">
                    {currentSlide.description}
                  </p>
                  <p className="text-sm text-[#5A6577] leading-relaxed mb-5">
                    {currentSlide.details}
                  </p>

                  <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onEnquireService?.(currentSlide.formValue)}
                      className="inline-flex items-center justify-center gap-2 bg-[#0D2244] hover:bg-[#081730] text-white px-6 py-3 min-h-[44px] rounded-full text-sm font-semibold shadow-sm transition-all cursor-pointer active:scale-[0.98]"
                    >
                      <span>{currentSlide.enquireButtonText}</span>
                      <ArrowRight className="w-4 h-4 text-[#DFB054]" />
                    </button>

                    {/* Mobile / Tablet inline prev & next controls */}
                    <div className="flex md:hidden items-center justify-between sm:justify-start gap-2 sm:ml-auto">
                      <span className="text-xs font-medium text-[#5A6577] sm:hidden">
                        Tap arrows or swipe
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIndex(currentIndex - 1)}
                          aria-label="Previous service"
                          className="w-10 h-10 rounded-full border border-[#C89436] text-[#0D2244] flex items-center justify-center cursor-pointer hover:bg-[#F6F8FB]"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setIndex(currentIndex + 1)}
                          aria-label="Next service"
                          className="w-10 h-10 rounded-full border border-[#C89436] text-[#0D2244] flex items-center justify-center cursor-pointer hover:bg-[#F6F8FB]"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide Image(s) */}
              <div className="lg:col-span-5">
                {hasMultipleImages ? (
                  <div className="grid grid-cols-2 gap-3">
                    {currentSlide.images.map((img) => (
                      <div
                        key={img.src}
                        className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F6F8FB] flex flex-col"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {img.caption && (
                          <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#0D2244] bg-white border-t border-[#E2E8F0] truncate">
                            {img.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl overflow-hidden border border-[#E2E8F0] aspect-[16/10] bg-[#F6F8FB] shadow-xs">
                    <img
                      src={currentSlide.images[0].src}
                      alt={currentSlide.images[0].alt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Subtle 7s Auto-Advance Progress Indicator */}
            {!isPaused && !prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E2E8F0]/50"
              >
                <div
                  key={`progress-${currentIndex}`}
                  className="h-full bg-[#C89436] audit-slide-progress"
                />
              </div>
            )}
          </div>

          {/* Desktop Next Button */}
          <button
            type="button"
            onClick={() => setIndex(currentIndex + 1)}
            aria-label="Next audit service"
            className="hidden md:flex w-11 h-11 rounded-full bg-white border border-[#C89436]/70 text-[#A3721B] hover:bg-[#0D2244] hover:text-white hover:border-[#0D2244] items-center justify-center shrink-0 shadow-sm transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 mt-6" aria-label="Slide pagination">
          {SERVICE_SLIDES.map((slide, idx) => (
            <button
              type="button"
              key={slide.id}
              onClick={() => setIndex(idx)}
              aria-label={`Show ${slide.title}`}
              aria-current={idx === currentIndex ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === currentIndex
                  ? 'w-7 bg-[#C89436]'
                  : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>

        {/* Service Tab Strip — Clean 2x2 grid on mobile for easy thumb tapping */}
        <div className="mt-5 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-3">
          {SERVICE_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                type="button"
                key={slide.id}
                onClick={() => setIndex(idx)}
                className={`px-3 py-2 sm:px-3.5 sm:py-1.5 min-h-[40px] sm:min-h-0 rounded-xl sm:rounded-lg text-[11.5px] sm:text-sm font-medium leading-tight text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#DFB054]/25 text-[#0D2244] font-bold border border-[#C89436]/50'
                    : 'bg-[#F6F8FB] sm:bg-transparent text-[#5A6577] border border-[#E2E8F0] sm:border-transparent hover:text-[#0D2244] hover:bg-[#F6F8FB]'
                }`}
              >
                {slide.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Swipe Indicator on Mobile */}
        <div className="mt-4 flex md:hidden items-center justify-center gap-2 text-xs text-[#5A6577]">
          <MoveHorizontal className="w-4 h-4 text-[#C89436]" aria-hidden="true" />
          <span>Swipe to explore services</span>
        </div>
      </div>
    </section>
  );
}
