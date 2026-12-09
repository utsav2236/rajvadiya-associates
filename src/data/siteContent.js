// Centralized editable content configuration for Rajvadiya Associates.
// Update any text, button labels, contact details, or service items here.

export const WHATSAPP_BASE_URL = 'https://wa.me/919316168475';

export const buildWhatsAppUrl = (
  message = 'Hello Rajvadiya Associates, I would like to enquire about stock audits, fixed asset verification or audit support services.'
) => `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;

export const SITE_INFO = {
  companyName: 'Rajvadiya Associates',
  brandSubtitle: 'AUDIT & VERIFICATION SERVICES',
  categories: 'Audit | Accounting | Taxation | Business Finance',
  tagline: 'Reliable Financial Support. Better Business Decisions.',
  proprietor: 'Harsh A. Rajvadiya',
  locationShort: 'Ahmedabad, Gujarat',
  locationFull: 'Ahmedabad, Gujarat, India',
  serviceCoverage: 'PAN India (Across India)',
  phoneDisplay: '+91 93161 68475',
  phoneCompact: '93161 68475',
  phoneHref: 'tel:+919316168475',
  whatsappUrl: buildWhatsAppUrl(),
  email: 'rajvadiyaassociates@gmail.com',
  emailHref: 'mailto:rajvadiyaassociates@gmail.com',
  copyrightYear: '2026',
};

export const NAV_CONTENT = {
  links: [
    { label: 'Home', id: 'home' },
    {
      label: 'Audit Services',
      id: 'audit-services',
      children: [
        {
          label: 'Stock & Inventory Audit',
          targetId: 'audit-services',
          slideIndex: 0,
        },
        {
          label: 'Fixed Asset Audit',
          targetId: 'audit-services',
          slideIndex: 1,
        },
        {
          label: 'Inventory Reconciliation',
          targetId: 'audit-services',
          slideIndex: 2,
        },
        {
          label: 'Audit Manpower & Field Support',
          targetId: 'audit-services',
          slideIndex: 3,
        },
      ],
    },
    {
      label: 'Other Services',
      id: 'other-services',
      children: [
        {
          label: 'Business Finance & Growth Advisory',
          targetId: 'business-finance',
        },
        {
          label: 'GST & ITR',
          targetId: 'taxation',
        },
        {
          label: 'Accounting',
          targetId: 'accounting',
        },
      ],
    },
    { label: 'About Us', id: 'about' },
    { label: 'Industries', id: 'industries' },
    { label: 'Contact', id: 'contact' },
  ],
  ctaButtonText: 'Request an Audit Quote',
  phoneLabel: '+91 93161 68475',
};

export const HERO_CONTENT = {
  eyebrow: 'AHMEDABAD, GUJARAT • PAN INDIA FIELD AUDITS',
  headline: 'Stock Audits & Fixed Asset Verification',
  description:
    'On-site counting, asset verification and reconciliation for warehouses, factories and offices.',
  locationLabel: 'Ahmedabad, Gujarat',
  primaryButtonText: 'Request an Audit Quote',
  secondaryButtonText: 'Chat on WhatsApp',
  heroImage: {
    src: '/images/hero-warehouse-auditor.jpg',
    alt: 'Rajvadiya Associates auditor in neon safety vest conducting warehouse stock verification',
  },
  highlightCards: [
    {
      id: 'experience-team',
      metric: '5+',
      title: 'Years Experience Team',
      isLogo: true,
      src: '/favicon.png',
      alt: 'RA Logo',
    },
    {
      id: 'assignments-completed',
      metric: '935+',
      title: 'Assignments Completed',
      isLogo: false,
      src: '/images/assignments-completed.jpg',
      alt: 'Completed physical stock audit binders and verified verification checklists on desk',
    },
    {
      id: 'client-sites',
      metric: '1,458+',
      title: 'Distinct Client Sites',
      isLogo: false,
      src: '/images/client-sites.jpg',
      alt: 'Indian industrial warehouse and manufacturing client site with loading docks',
    },
    {
      id: 'cities-available',
      metric: '2,177',
      title: 'Cities Service Available',
      isLogo: false,
      src: '/images/cities-coverage.jpg',
      alt: 'Indian commercial logistics highway connecting industrial distribution hubs across cities',
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT RAJVADIYA ASSOCIATES',
  heading: 'Professional Financial Support Built Around Your Business Needs',
  coverageSubheading: 'Based in Gujarat, Serving Clients Across India',
  paragraphs: [
    'Rajvadiya Associates is based in Ahmedabad, with Gujarat as our primary service area. From here, we coordinate stock audits, fixed asset verification and on-site audit teams across our service network.',
    'We aim to support businesses and professionals with reliable execution, accurate financial information and practical business support, combining field-level audit coordination with accounting and financial reporting capabilities.',
  ],
  highlights: [
    'Audit & Field-Level Coordination',
    'Accounting & Financial Reporting',
    'Practical Business Support',
  ],
  credentials: [
    '800+ assignments completed; 1,600+ distinct client sites.',
    'Harsh Rajvadiya: 5+ years of hands-on verification experience.',
  ],
  reachLabel: 'Service reach: 2,177 cities',
  baseCity: {
    city: 'Ahmedabad',
    state: 'Gujarat',
    lat: 23.0225,
    lon: 72.5714,
    pinLabel: 'Ahmedabad · Our Base',
  },
  featuredRouteCities: ['Mumbai', 'Bengaluru', 'Kolkata'],
  highlightedStates: ['rajasthan', 'uttar pradesh', 'assam'],
};

export const SERVICE_SLIDES = [
  {
    id: 'stock-inventory-audit',
    title: 'Stock & Inventory Audit',
    formValue: 'Stock & Inventory Audit',
    shortLabel: 'Stock & Inventory Audit',
    description: 'Physical stock counts and comparison with system quantities.',
    details:
      'Structured warehouse, factory and godown stock counting with batch, SKU and book-vs-physical variance reporting.',
    enquireButtonText: 'Enquire',
    images: [
      {
        src: '/images/stock-verification.jpg',
        alt: 'Warehouse racking and pallet inventory during physical stock audit',
      },
    ],
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    formValue: 'Fixed Asset Audit',
    shortLabel: 'Fixed Asset Audit',
    description:
      'Verification of machinery, computers and office equipment against the asset register.',
    details:
      'On-site tagging, serial number matching, location checks and condition verification for factory machinery and IT infrastructure.',
    enquireButtonText: 'Enquire',
    images: [
      {
        src: '/images/machinery-verification.jpg',
        alt: 'Factory machinery fixed asset verification with physical asset tag',
        caption: 'Machinery & Plant Verification',
      },
      {
        src: '/images/it-verification.jpg',
        alt: 'IT equipment verification of monitor, desktop and laptop asset tags',
        caption: 'IT & Office Equipment Verification',
      },
    ],
  },
  {
    id: 'inventory-reconciliation',
    title: 'Inventory Reconciliation',
    formValue: 'Inventory Reconciliation',
    shortLabel: 'Inventory Reconciliation',
    description: 'Identify item-wise shortages and excess quantities.',
    details:
      'Detailed SKU-by-SKU comparison against ERP, Tally or ledger stock records with clear shortage, excess and damaged stock summaries.',
    enquireButtonText: 'Enquire',
    images: [
      {
        src: '/images/stock-verification.jpg',
        alt: 'Organized warehouse stock aisles prepared for item-wise inventory reconciliation',
      },
    ],
  },
  {
    id: 'audit-manpower-field-support',
    title: 'Audit Manpower & Field Support',
    formValue: 'Audit Manpower & Field Support',
    shortLabel: 'Audit Manpower & Field Support',
    description:
      'Provide on-site personnel for stock counts and asset verification.',
    details:
      'Trained audit field executives supporting CA firms, banks, NBFCs and corporate audit teams across warehouse, branch and plant locations.',
    enquireButtonText: 'Enquire',
    images: [
      {
        src: '/images/hero-warehouse-auditor.jpg',
        alt: 'Rajvadiya Associates field audit personnel inspecting warehouse inventory records',
      },
    ],
  },
];

export const OTHER_SERVICES_CONTENT = {
  eyebrow: 'OTHER SERVICES',
  heading: 'Business Finance, GST & ITR & Accounting Support',
  description:
    'Alongside our core on-site stock audits, fixed asset verification and field audit manpower, we support businesses with growth advisory, GST & ITR compliance, and accounting.',
  ctaText: 'Enquire About Other Services',
};

export const BUSINESS_FINANCE_CONTENT = {
  eyebrow: 'BUSINESS FINANCE & GROWTH ADVISORY',
  heading: 'Business Finance & Growth Advisory',
  description:
    'Sales analysis, gross and net profit margin review, budgeting and cash-flow planning.',
  image: {
    src: '/images/business-finance-advisory.jpg',
    alt: 'Executive desk with laptop showing sales, margin and cash-flow financial charts',
  },
  ctaText: 'Discuss Growth Advisory',
  disclaimer:
    'These services concern business financial management. Personal investment recommendations or regulated investment advisory services are not offered unless appropriately authorised.',
};

export const SERVICE_DROPDOWN_OPTIONS = [
  'Stock & Inventory Audit',
  'Fixed Asset Audit',
  'Inventory Reconciliation',
  'Audit Manpower & Field Support',
  'Business Finance & Growth Advisory',
  'GST Services',
  'Income Tax Return (ITR)',
  'Accounting & Bookkeeping',
  'Other',
];

export const CONTACT_CONTENT = {
  eyebrow: 'GET IN TOUCH',
  heading: "Let's Connect",
  description:
    'Need on-site stock audits, fixed asset verification, audit manpower, or ongoing financial support? Reach out to Rajvadiya Associates in Ahmedabad, Gujarat.',
  submitButtonText: 'Send Enquiry',
  submittingButtonText: 'Sending Enquiry...',
};
