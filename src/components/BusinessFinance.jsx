import React from 'react';
import {
  TrendingUp,
  Percent,
  Target,
  ArrowUpDown,
  Repeat,
  LayoutDashboard,
  ArrowRight,
} from 'lucide-react';
import { BUSINESS_FINANCE_CONTENT } from '../data/siteContent';

const advisoryAreas = [
  {
    title: 'Sales Analysis',
    icon: TrendingUp,
    description:
      'Product-wise, customer-wise and period-wise sales trend analysis to identify growth opportunities.',
  },
  {
    title: 'Gross & Net Profit Margin Review',
    icon: Percent,
    description:
      'Detailed review of gross margins, operating expenses and net profitability drivers across business lines.',
  },
  {
    title: 'Budgeting & Variance Tracking',
    icon: Target,
    description:
      'Structured annual and monthly budget preparation with ongoing comparison against actual performance.',
  },
  {
    title: 'Cash-Flow Planning',
    icon: ArrowUpDown,
    description:
      'Cash inflow and outflow forecasting to maintain liquidity and avoid short-term funding gaps.',
  },
  {
    title: 'Working Capital Management',
    icon: Repeat,
    description:
      'Tracking inventory holding, receivables collection cycles and payable schedules for smoother cash cycles.',
  },
  {
    title: 'Management Reporting',
    icon: LayoutDashboard,
    description:
      'Clear MIS dashboards and management summaries supporting confident business decisions.',
  },
];

export default function BusinessFinance({ onSelectService }) {
  return (
    <section id="business-finance" className="bg-white py-20 border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Featured Executive Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#A3721B] mb-3">
              {BUSINESS_FINANCE_CONTENT.eyebrow}
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#0D2244] mb-4 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {BUSINESS_FINANCE_CONTENT.heading}
            </h2>
            <div className="w-20 h-[2.5px] bg-[#C89436] mb-5 rounded-full" />
            <p className="text-lg text-[#1E293B] font-medium leading-relaxed mb-4">
              {BUSINESS_FINANCE_CONTENT.description}
            </p>
            <p className="text-[#5A6577] leading-relaxed mb-7">
              We support business owners and management teams with clear financial reporting, margin insights and cash-flow visibility to drive sustainable business growth.
            </p>
            <button
              type="button"
              onClick={() => onSelectService?.('Business Finance & Growth Advisory')}
              className="inline-flex items-center gap-2 bg-[#0D2244] hover:bg-[#081730] text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-md cursor-pointer"
            >
              <span>{BUSINESS_FINANCE_CONTENT.ctaText}</span>
              <ArrowRight className="w-4 h-4 text-[#DFB054]" />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-lg aspect-[16/10] bg-[#F6F8FB]">
              <img
                src={BUSINESS_FINANCE_CONTENT.image.src}
                alt={BUSINESS_FINANCE_CONTENT.image.alt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {advisoryAreas.map(({ title, icon: Icon, description }) => (
            <div
              key={title}
              className="group bg-[#F6F8FB] rounded-2xl p-6 border border-[#E2E8F0] shadow-sm hover:bg-white hover:shadow-md hover:border-[#C89436]/40 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#0D2244] group-hover:bg-[#C89436] flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-5 h-5 text-[#DFB054] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-[#0D2244] mb-2">{title}</h3>
              <p className="text-sm text-[#5A6577] leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-sm italic text-[#5A6577] text-center max-w-3xl mx-auto">
          {BUSINESS_FINANCE_CONTENT.disclaimer}
        </p>
      </div>
    </section>
  );
}
