import { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_CONTENT, SITE_INFO } from '../data/siteContent';

function GoldEnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 24 18"
      className="w-[18px] h-[14px] shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="24" height="18" rx="2" fill="#D19A36" />
      <path
        d="M1.2 1.5L12 10.2L22.8 1.5"
        stroke="#04214D"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.2 16.5L8.4 9.6M22.8 16.5L15.6 9.6"
        stroke="#04214D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar({ onRequestQuote, onSelectAuditSlide }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [mobileExpandedId, setMobileExpandedId] = useState(null);

  const navRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_CONTENT.links.map((l) => l.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -45% 0px', threshold: [0, 0.2, 0.5, 0.75] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const smoothScrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = window.innerWidth < 1024 ? 72 : 84;
    const top = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - headerOffset
    );
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  const runAfterMenuClose = useCallback(
    (action) => {
      const wasMobileOpen = mobileOpen;
      document.body.style.overflow = '';
      setMobileOpen(false);
      setOpenDropdownId(null);
      setMobileExpandedId(null);

      if (wasMobileOpen) {
        requestAnimationFrame(() => {
          setTimeout(action, 50);
        });
      } else {
        action();
      }
    },
    [mobileOpen]
  );

  const scrollTo = useCallback(
    (id) => {
      runAfterMenuClose(() => smoothScrollToId(id));
    },
    [runAfterMenuClose, smoothScrollToId]
  );

  const handleSubItemSelect = useCallback(
    (item) => {
      runAfterMenuClose(() => {
        if (typeof item.slideIndex === 'number' && onSelectAuditSlide) {
          onSelectAuditSlide(item.slideIndex);
          smoothScrollToId(item.targetId);
        } else {
          smoothScrollToId(item.targetId);
        }
      });
    },
    [onSelectAuditSlide, runAfterMenuClose, smoothScrollToId]
  );

  const handleMouseEnterDropdown = (id) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdownId(id);
  };

  const handleMouseLeaveDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 150);
  };

  const handleQuoteClick = useCallback(() => {
    runAfterMenuClose(() => {
      if (onRequestQuote) {
        onRequestQuote();
      }
      smoothScrollToId('contact');
    });
  }, [onRequestQuote, runAfterMenuClose, smoothScrollToId]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm'
            : 'bg-white/95 backdrop-blur-md xl:bg-transparent xl:backdrop-blur-none border-b border-[#E2E8F0]/70 xl:border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1400px] flex items-center justify-between gap-2 sm:gap-4 px-3.5 sm:px-6 xl:px-8 h-[66px] lg:h-[76px]">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="flex items-center shrink-0 cursor-pointer focus:outline-none text-left"
            aria-label={`${SITE_INFO.companyName} Home`}
          >
            <BrandLogo variant="dark" className="!h-7 sm:!h-9 2xl:!h-[40px]" />
          </button>

          {/* Desktop Nav */}
          <nav
            ref={navRef}
            className="hidden xl:flex items-center gap-4 2xl:gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_CONTENT.links.map((link) => {
              const hasChildren = Array.isArray(link.children) && link.children.length > 0;
              const isActive = activeSection === link.id;
              const isOpen = openDropdownId === link.id;

              if (!hasChildren) {
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`relative py-2 text-[13.5px] font-['Inter'] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#0D2244] font-semibold'
                        : 'text-[#1E293B] font-medium hover:text-[#0D2244]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 mx-auto h-[2.5px] rounded-full bg-[#C89436] transition-all duration-200 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </button>
                );
              }

              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnterDropdown(link.id)}
                  onMouseLeave={handleMouseLeaveDropdown}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdownId((prev) => (prev === link.id ? null : link.id))
                    }
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className={`relative py-2 inline-flex items-center gap-1 text-[13.5px] font-['Inter'] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      isActive || isOpen
                        ? 'text-[#0D2244] font-semibold'
                        : 'text-[#1E293B] font-medium hover:text-[#0D2244]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C89436]' : 'text-[#5A6577]'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 mx-auto h-[2.5px] rounded-full bg-[#C89436] transition-all duration-200 ${
                        isActive || isOpen ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 z-50">
                      <div
                        role="menu"
                        aria-label={`${link.label} submenu`}
                        className="w-72 bg-white rounded-xl border border-[#E2E8F0] border-t-2 border-t-[#C89436] shadow-[0_14px_34px_rgba(13,34,68,0.12)] py-2 px-1.5"
                      >
                        {link.children.map((item) => (
                          <button
                            type="button"
                            key={item.label}
                            role="menuitem"
                            onClick={() => handleSubItemSelect(item)}
                            className="w-full text-left flex items-center px-3.5 py-2.5 rounded-lg text-[13px] font-medium font-['Inter'] text-[#1E293B] hover:bg-[#F6F8FB] hover:text-[#0D2244] transition-colors cursor-pointer"
                          >
                            <span className="leading-snug">{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right side: Desktop Phone + CTA + Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 2xl:gap-4 shrink-0">
            {/* Desktop White Pill Phone */}
            <a
              href={SITE_INFO.phoneHref}
              className={`hidden lg:flex items-center gap-1.5 font-['Inter'] text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap transition-all ${
                scrolled
                  ? 'text-[#0D2244] hover:text-[#C89436]'
                  : 'text-[#0D2244] xl:px-3.5 xl:py-2 xl:rounded-full xl:bg-white/90 xl:backdrop-blur-sm xl:border xl:border-[#E2E8F0] xl:shadow-sm hover:text-[#C89436]'
              }`}
              aria-label={`Call ${SITE_INFO.phoneDisplay}`}
            >
              <Phone
                size={14}
                strokeWidth={2.2}
                className="text-[#0D2244] fill-[#0D2244] shrink-0"
              />
              <span>{NAV_CONTENT.phoneLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleQuoteClick}
              className="hidden md:inline-flex items-center gap-2.5 px-4 2xl:px-5 py-2.5 rounded-xl bg-[#04214D] hover:bg-[#081730] text-white text-[13.5px] font-medium font-['Inter'] whitespace-nowrap border border-white/15 shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.98]"
            >
              <GoldEnvelopeIcon />
              <span>{NAV_CONTENT.ctaButtonText}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden flex items-center justify-center w-11 h-11 rounded-lg hover:bg-[#F6F8FB] transition-colors cursor-pointer text-[#0D2244]"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col pt-[66px] pb-20 overflow-y-auto">
          <nav className="w-full my-auto flex flex-col items-center gap-1.5 px-5 py-6" aria-label="Mobile Navigation">
            {NAV_CONTENT.links.map((link) => {
              const hasChildren = Array.isArray(link.children) && link.children.length > 0;
              const isActive = activeSection === link.id;
              const isExpanded = mobileExpandedId === link.id;

              if (!hasChildren) {
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`w-full max-w-sm text-center py-3.5 min-h-[48px] rounded-xl text-base font-medium font-['Inter'] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#0D2244] bg-[#F6F8FB] font-semibold border-b-2 border-[#C89436]'
                        : 'text-[#5A6577] hover:text-[#0D2244] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              }

              return (
                <div key={link.id} className="w-full max-w-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedId((prev) => (prev === link.id ? null : link.id))
                    }
                    aria-expanded={isExpanded}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 min-h-[48px] px-4 rounded-xl text-base font-medium font-['Inter'] transition-colors duration-200 cursor-pointer ${
                      isActive || isExpanded
                        ? 'text-[#0D2244] bg-[#F6F8FB] font-semibold'
                        : 'text-[#5A6577] hover:text-[#0D2244] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[#C89436]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-1 mb-2 rounded-xl bg-[#F6F8FB] border border-[#E2E8F0] p-1.5 space-y-1">
                      {link.children.map((item) => (
                        <button
                          type="button"
                          key={item.label}
                          onClick={() => handleSubItemSelect(item)}
                          className="w-full text-center flex items-center justify-center px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium text-[#1E293B] hover:bg-white hover:text-[#0D2244] transition-colors cursor-pointer"
                        >
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-5 flex flex-col items-center gap-3 w-full max-w-sm pt-5 border-t border-[#E2E8F0]">
              <a
                href={SITE_INFO.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 min-h-[48px] px-4 rounded-xl border border-[#E2E8F0] bg-[#F6F8FB] text-[#0D2244] font-['Inter'] text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <Phone size={16} className="text-[#C89436]" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 min-h-[48px] px-4 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 text-[#0D2244] font-['Inter'] text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleQuoteClick}
                className="w-full py-3.5 min-h-[48px] px-4 rounded-xl bg-[#04214D] text-white text-sm font-semibold font-['Inter'] hover:bg-[#081730] transition-colors cursor-pointer inline-flex items-center justify-center gap-2.5"
              >
                <GoldEnvelopeIcon />
                <span>{NAV_CONTENT.ctaButtonText}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
