import React from 'react';
import {
  TrendingUp,
  Percent,
  Target,
  ArrowUpDown,
  Repeat,
  LayoutDashboard,
  Receipt,
  FileText,
  CheckCircle,
  ShieldCheck,
  BookOpen,
  FileSpreadsheet,
  Landmark,
  BarChart3,
  PieChart,
  ArrowRight,
} from 'lucide-react';
import { OTHER_SERVICES_CONTENT, BUSINESS_FINANCE_CONTENT } from '../data/siteContent';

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

const gstItems = [
  'GST Registration Assistance',
  'GST Return Preparation and Filing',
  'GSTR Reconciliation',
  'Input Tax Credit Reconciliation',
  'GST Record Maintenance',
];

const itrItems = [
  'Individual ITR Preparation and Filing',
  'Business ITR Assistance',
  'Income and Expense Documentation',
  'Tax-Related Record Organisation',
];

const accountingItems = [
  {
    icon: BookOpen,
    title: 'Bookkeeping',
    description: 'Recording and maintaining daily financial transactions.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Ledger Reconciliation',
    description:
      'Review and reconciliation of customer, supplier, bank and other ledger accounts.',
  },
  {
    icon: Landmark,
    title: 'Bank Reconciliation',
    description:
      'Matching bank statements with accounting records and identifying differences.',
  },
  {
    icon: BarChart3,
    title: 'Financial Reporting',
    description:
      'Preparation of management-oriented financial reports and supporting schedules.',
  },
  {
    icon: PieChart,
    title: 'MIS Reporting',
    description:
      'Regular financial and operational reporting to support management decisions.',
  },
];

export default function OtherServices({ onSelectService }) {
  return (
    <section id="other-services" className="bg-[#F6F8FB] py-12 sm:py-16 lg:py-20 border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-[#A3721B] mb-3">
            {OTHER_SERVICES_CONTENT.eyebrow}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0D2244] mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {OTHER_SERVICES_CONTENT.heading}
          </h2>
          <div className="w-20 h-[2.5px] bg-[#C89436] mx-auto mb-5 rounded-full" />
          <p className="text-[#5A6577] text-base md:text-lg leading-relaxed">
            {OTHER_SERVICES_CONTENT.description}
          </p>
        </div>

        {/* 1. Business Finance & Growth Advisory (Matches Navbar #1) */}
        <div
          id="business-finance"
          className="scroll-mt-24 bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#E2E8F0] shadow-sm mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest uppercase text-[#A3721B] mb-2">
                OTHER SERVICES &bull; 01
              </p>
              <h3
                className="text-2xl md:text-3xl font-bold text-[#0D2244] mb-3"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {BUSINESS_FINANCE_CONTENT.heading}
              </h3>
              <p className="text-base sm:text-lg text-[#1E293B] font-medium leading-relaxed mb-3">
                {BUSINESS_FINANCE_CONTENT.description}
              </p>
              <p className="text-sm sm:text-base text-[#5A6577] leading-relaxed mb-6">
                We support business owners and management teams with clear financial reporting, margin insights and cash-flow visibility to drive sustainable business growth.
              </p>
              <button
                type="button"
                onClick={() => onSelectService?.('Business Finance & Growth Advisory')}
                className="inline-flex items-center gap-2 bg-[#0D2244] hover:bg-[#081730] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors shadow-sm cursor-pointer"
              >
                <span>{BUSINESS_FINANCE_CONTENT.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-[#DFB054]" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md aspect-[16/10] bg-[#F6F8FB]">
                <img
                  src={BUSINESS_FINANCE_CONTENT.image.src}
                  alt={BUSINESS_FINANCE_CONTENT.image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {advisoryAreas.map(({ title, icon: Icon, description }) => (
              <div
                key={title}
                className="group bg-[#F6F8FB] rounded-2xl p-5 border border-[#E2E8F0] hover:bg-white hover:shadow-md hover:border-[#C89436]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-full bg-[#0D2244] group-hover:bg-[#C89436] flex items-center justify-center mb-3.5 transition-colors">
                  <Icon className="w-5 h-5 text-[#DFB054] group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-base font-bold text-[#0D2244] mb-1.5">{title}</h4>
                <p className="text-xs sm:text-sm text-[#5A6577] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm italic text-[#5A6577] text-center max-w-3xl mx-auto">
            {BUSINESS_FINANCE_CONTENT.disclaimer}
          </p>
        </div>

        {/* 2. GST & ITR (Matches Navbar #2) */}
        <div id="taxation" className="scroll-mt-24 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#A3721B] mb-1">
                OTHER SERVICES &bull; 02
              </p>
              <h3 className="text-2xl font-bold text-[#0D2244]">
                GST &amp; ITR
              </h3>
              <p className="text-sm text-[#5A6577] mt-1">
                Routine GST and Income Tax compliance support coordinated through appropriately qualified professionals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectService?.('GST Services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D2244] hover:text-[#A3721B] transition-colors cursor-pointer shrink-0"
            >
              <span>Enquire for GST / ITR</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-5">
            {/* GST Services */}
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-sm hover:border-[#C89436]/40 transition-colors">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0D2244] flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-[#DFB054]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0D2244]">GST Services</h4>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService?.('GST Services')}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F6F8FB] hover:bg-[#0D2244] text-[#0D2244] hover:text-white border border-[#E2E8F0] transition-colors cursor-pointer"
                >
                  Enquire
                </button>
              </div>
              <ul className="space-y-3">
                {gstItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-4.5 h-4.5 text-[#C89436] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base text-[#1E293B]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Income Tax Return (ITR) */}
            <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-sm hover:border-[#C89436]/40 transition-colors">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0D2244] flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#DFB054]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0D2244]">Income Tax Return (ITR)</h4>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService?.('Income Tax Return (ITR)')}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#F6F8FB] hover:bg-[#0D2244] text-[#0D2244] hover:text-white border border-[#E2E8F0] transition-colors cursor-pointer"
                >
                  Enquire
                </button>
              </div>
              <ul className="space-y-3">
                {itrItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-4.5 h-4.5 text-[#C89436] mt-0.5 shrink-0" />
                    <span className="text-sm sm:text-base text-[#1E293B]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl p-5 border border-[#C89436]/35 bg-[#C89436]/[0.06] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#0D2244] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#DFB054]" />
            </div>
            <div>
              <h4 className="font-semibold text-[#0D2244] mb-0.5 text-sm sm:text-base">
                Tax Compliance Support
              </h4>
              <p className="text-xs sm:text-sm text-[#5A6577]">
                Assistance with maintaining records, organising documents and coordinating compliance requirements through appropriately qualified professionals.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Accounting (Matches Navbar #3) */}
        <div id="accounting" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#A3721B] mb-1">
                OTHER SERVICES &bull; 03
              </p>
              <h3 className="text-2xl font-bold text-[#0D2244]">
                Accounting &amp; Bookkeeping
              </h3>
              <p className="text-sm text-[#5A6577] mt-1">
                Organised daily accounting, reconciliations and MIS reporting for better business control.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectService?.('Accounting & Bookkeeping')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D2244] hover:text-[#A3721B] transition-colors cursor-pointer shrink-0"
            >
              <span>Enquire for Accounting</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {accountingItems.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-sm hover:shadow-md hover:border-[#C89436]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-full bg-[#0D2244] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#DFB054]" strokeWidth={1.8} />
                </div>
                <h4 className="text-base font-bold text-[#0D2244] mb-1.5">
                  {title}
                </h4>
                <p className="text-xs sm:text-sm text-[#5A6577] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
