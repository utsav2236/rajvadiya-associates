import React from 'react';
import { CheckCircle, Award, MapPin } from 'lucide-react';
import ServiceCoverageMap from './ServiceCoverageMap';
import { ABOUT_CONTENT } from '../data/siteContent';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#A3721B] mb-3">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0D2244] mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {ABOUT_CONTENT.heading}
          </h2>
          <div className="w-20 h-[2.5px] bg-[#C89436] mx-auto rounded-full" />
        </div>

        {/* Unified Two-Column Layout: Left = India Map (replacing RA box), Right = Unified Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT — India Service Coverage Map */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <ServiceCoverageMap />
          </div>

          {/* RIGHT — Combined About & Gujarat-to-India Service Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col">
            <p className="text-xs font-bold tracking-widest uppercase text-[#A3721B] mb-2">
              OUR SERVICE COVERAGE
            </p>
            <h3
              className="text-2xl sm:text-3xl font-bold text-[#0D2244] mb-4 leading-snug"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {ABOUT_CONTENT.coverageSubheading}
            </h3>

            <div className="space-y-4 mb-6">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-[#1E293B] leading-relaxed text-base md:text-lg'
                      : 'text-[#5A6577] leading-relaxed text-base'
                  }
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Key Service Highlights */}
            <div className="space-y-2.5 mb-7">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#C89436] shrink-0" />
                  <span className="text-[#1E293B] font-medium text-sm sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Experience, Track Record & Service Reach Block */}
            <div className="rounded-2xl bg-[#F6F8FB] border border-[#E2E8F0] p-5 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#0D2244] mt-0.5 shrink-0" />
                <p className="text-sm sm:text-base font-semibold text-[#0D2244]">
                  {ABOUT_CONTENT.credentials[0]}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#C89436] mt-0.5 shrink-0" />
                <p className="text-sm sm:text-base font-medium text-[#1E293B]">
                  {ABOUT_CONTENT.credentials[1]}
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#C89436] shrink-0" />
                <span className="text-sm sm:text-base font-bold text-[#0D2244]">
                  {ABOUT_CONTENT.reachLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
