import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export default function CTASection({ onRequestQuote }) {
  const handleQuote = () => {
    if (onRequestQuote) {
      onRequestQuote('Stock & Inventory Audit');
    } else {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#0D2244] py-12 sm:py-16 lg:py-20 overflow-hidden">
      {/* Diagonal gold architectural stripe matching hero wall */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-24 w-[2px] h-[140%] bg-gradient-to-b from-[#C89436]/60 via-[#C89436]/25 to-transparent rotate-[20deg] origin-top pointer-events-none"
      />
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-64 h-64 rounded-full border border-[#C89436]/15" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full border border-white/5" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Let&apos;s Discuss Your <span className="text-[#DFB054]">Audit &amp; Verification Needs</span>
        </h2>
        <div className="w-20 h-[2.5px] bg-[#C89436] mx-auto mb-6 rounded-full" />
        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Whether you require on-site stock counts, fixed asset verification, audit manpower or accounting and growth advisory support, we are ready to assist.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleQuote}
            className="bg-[#C89436] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#B58228] transition-colors flex items-center gap-2 cursor-pointer shadow-lg"
          >
            Request an Audit Quote
            <ArrowRight className="w-5 h-5" />
          </button>
          <a
            href={SITE_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/60 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
