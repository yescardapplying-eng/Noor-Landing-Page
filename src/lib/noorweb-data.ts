export const NOORWEB_BRAND = {
  name: 'Noor Web',
  legalName: 'NOOR WEB',
  officialWebsite: 'https://noorweb.in/',
  phoneDisplay: '+91 76209 20087',
  phoneHref: 'tel:+917620920087',
  whatsappNumber: '917620920087',
  whatsappMessage:
    'Hello Noor Web, I am interested in developing a professional website for my business. Please share the available packages and details.',
  email: 'info@noorweb.in',
  location: 'Ambernath West, Maharashtra, India - 421501',
  supportHours: 'Mon–Sat, 10:00 AM – 7:00 PM IST',
  udyamNumber: 'UDYAM-MH-33-0863013',
  udyamLabel: 'Udyam-registered micro enterprise',
};

export interface WebsitePackage {
  id: string;
  name: string;
  billingType: 'monthly' | 'one-time';
  priceDisplay: string;
  pricePeriod: string;
  badge: string | null;
  tagline: string;
  delivery: string;
  support: string;
  domainNote: string;
  featured: boolean;
  ctaLabel: string;
  features: string[];
  formPackageValue: string;
  suggestedRequirement: string;
  suggestedBudget: string;
}

export const MONTHLY_PACKAGE: WebsitePackage = {
  id: 'monthly-business-website',
  name: 'Monthly Business Website',
  billingType: 'monthly',
  priceDisplay: '₹1,000',
  pricePeriod: '/ month (recurring billing)',
  badge: 'Low Initial Cost',
  tagline:
    'Recurring monthly plan for small businesses, startups & local service providers seeking lower initial website cost.',
  delivery: '2–4 Working Days',
  support: '6 Months Customer Support',
  domainNote: 'Subdomain included; custom domain can be connected under your ownership.',
  featured: false,
  ctaLabel: 'Select Monthly Plan',
  features: [
    '4–5 Page Business Website',
    'Free Hosting Included',
    'Free SSL Certificate',
    'Mobile, Tablet & Desktop Responsive Design',
    'WhatsApp Chat, Google Maps & Social Integration',
    'Search-Friendly Website Structure',
    '6 Months Customer Support',
    'Official Commercial Invoice',
    'Delivery: 2–4 Working Days',
  ],
  formPackageValue: 'Monthly Business Website (₹1,000/month)',
  suggestedRequirement: 'New Business Website',
  suggestedBudget: 'Interested in Monthly Website Plan',
};

export const ONE_TIME_PACKAGES: WebsitePackage[] = [
  {
    id: 'professional-landing-page',
    name: 'Professional Landing Page',
    billingType: 'one-time',
    priceDisplay: '₹1,800',
    pricePeriod: 'one-time',
    badge: 'Ad & Lead Funnel',
    tagline:
      'Conversion-focused landing page for Google Ads, Meta Ads, service promotions, offers & appointment enquiries.',
    delivery: '2–3 Working Days',
    support: '3 Months Customer Support',
    domainNote: 'Hosting & SSL included on subdomain; custom domain optional.',
    featured: false,
    ctaLabel: 'Book Landing Page',
    features: [
      'Conversion-Focused Single Landing Page',
      'Hosting Included & Free SSL Certificate',
      'Mobile, Tablet & Desktop Responsive Design',
      'Search-Friendly Structure',
      'WhatsApp and Phone Call Integration',
      'Lead Generation Form with Secure Backend',
      'Admin Login & Admin Dashboard',
      'Analytics-Ready Structure & Official Invoice',
    ],
    formPackageValue: 'Professional Landing Page (₹1,800 one-time)',
    suggestedRequirement: 'New Business Website',
    suggestedBudget: 'Need a Quotation First',
  },
  {
    id: 'launchpad-one-page',
    name: 'Launchpad One-Page',
    billingType: 'one-time',
    priceDisplay: '₹3,999',
    pricePeriod: 'one-time',
    badge: 'Starter Website',
    tagline: 'Ideal for local shops, quick portfolios & focused single-service business launches.',
    delivery: '2–4 Working Days',
    support: '3 Months Customer Support',
    domainNote: 'Subdomain & hosting included; custom domain billed separately if needed.',
    featured: false,
    ctaLabel: 'Get Starter Website',
    features: [
      'One-Page Business Website',
      'Free Hosting & Free SSL Certificate',
      'Mobile, Tablet & Desktop Responsive Design',
      'WhatsApp Chat, Google Maps & Social Integration',
      'Lead Generation & Contact Form Integration',
      'Search-Friendly Website Structure',
      '3 Months Customer Support',
      'Official Commercial Invoice',
      'Delivery: 2–4 Working Days',
    ],
    formPackageValue: 'Launchpad One-Page (₹3,999 one-time)',
    suggestedRequirement: 'New Business Website',
    suggestedBudget: '₹3,999 – ₹5,500',
  },
  {
    id: 'growth-multi-page-pro',
    name: 'Growth Multi-Page Pro',
    billingType: 'one-time',
    priceDisplay: '₹5,500',
    pricePeriod: 'one-time',
    badge: 'Recommended Tier',
    tagline: 'Best for established local businesses, clinics, coaching institutes & growing service brands.',
    delivery: '5–7 Working Days',
    support: '6 Months Customer Support',
    domainNote: 'Fast hosting & SSL included; your preferred domain can be connected.',
    featured: true,
    ctaLabel: 'Get Website Pro',
    features: [
      '5–6 Customized Website Pages',
      'Fast Hosting & Free SSL Certificate',
      'Mobile, Tablet & Desktop Responsive Design',
      'WhatsApp Chat, Google Maps & Social Integration',
      'Lead Generation Forms & Image Placement',
      'Search-Friendly On-Page Setup',
      '6 Months Customer Support',
      'Official Commercial Invoice',
      'Delivery: 5–7 Working Days',
    ],
    formPackageValue: 'Growth Multi-Page Pro (₹5,500 one-time)',
    suggestedRequirement: 'New Business Website',
    suggestedBudget: '₹3,999 – ₹5,500',
  },
  {
    id: 'enterprise-dynamic-elite',
    name: 'Enterprise Dynamic Elite',
    billingType: 'one-time',
    priceDisplay: '₹9,500',
    pricePeriod: 'one-time',
    badge: 'Dynamic Multi-Page',
    tagline: 'Comprehensive 8–12 page web platform with scoped admin panel access for larger service lines.',
    delivery: '5–7 Working Days',
    support: '6 Months Customer Support',
    domainNote: 'High-speed hosting & SSL included; custom domain optional.',
    featured: false,
    ctaLabel: 'Select Enterprise Plan',
    features: [
      '8–12 Customized Website Pages',
      'High-Speed Hosting & Free SSL Certificate',
      'Premium Responsive UI Design',
      'WhatsApp Chat, Google Maps & Social Integration',
      'High-Converting Lead Generation Forms',
      'Admin Panel Access (per agreed scope)',
      'Search-Friendly Architecture',
      '6 Months Customer Support & Official Invoice',
      'Delivery: 5–7 Working Days',
    ],
    formPackageValue: 'Enterprise Dynamic Elite (₹9,500 one-time)',
    suggestedRequirement: 'Dynamic Website with Admin Panel',
    suggestedBudget: '₹5,501 – ₹10,000',
  },
  {
    id: 'custom-ecommerce-business-platform',
    name: 'Custom E-Commerce & Business Platform',
    billingType: 'one-time',
    priceDisplay: '₹14,499',
    pricePeriod: 'one-time',
    badge: 'Custom Domain Included',
    tagline: '15–25 page scalable online store or custom business platform with backend database & role-based admin.',
    delivery: '5–10 Working Days',
    support: '6 Months Customer Support',
    domainNote: 'Custom domain included for the first year + high-speed hosting & SSL.',
    featured: false,
    ctaLabel: 'Get Custom / E-Commerce',
    features: [
      '15–25 Custom Pages Website',
      'High-Speed Hosting & Custom Domain Included',
      'Free SSL Certificate',
      'WhatsApp, Google Maps & Social Integration',
      'Secure Backend & Structured Database',
      'Role-Based Admin Login & Dashboard (per agreed scope)',
      'Catalog, Enquiry & Order Workflow (per agreed scope)',
      '6 Months Customer Support & Official Invoice',
      'Delivery: 5–10 Working Days',
    ],
    formPackageValue: 'Custom E-Commerce & Business Platform (₹14,499 one-time)',
    suggestedRequirement: 'E-commerce Website',
    suggestedBudget: '₹10,001 – ₹15,000',
  },
];

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  projectType: 'client' | 'demo';
  shortDescription: string;
  liveUrl: string | null;
  screenshot: string;
}

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Home Services',
  'Healthcare & Clinics',
  'Manufacturing & B2B',
  'Furniture & Interior',
  'Fitness & Travel',
  'Education & Local',
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'the-wolf-mma-gym',
    title: 'The Wolf MMA Gym & Wrestling Academy',
    category: 'Fitness & Travel',
    projectType: 'client',
    shortDescription:
      'Multi-page combat sports academy website in Ambernath West with program pages, gallery, and direct enquiry CTAs.',
    liveUrl: 'https://thewolfmmagym.com',
    screenshot: '/images/portfolio/the-wolf-mma-gym.webp',
  },
  {
    slug: 'ar-plumbing',
    title: 'A.R Plumbing Contractors',
    category: 'Home Services',
    projectType: 'client',
    shortDescription:
      'Residential plumbing contractor website in Chennai with 16 service pages, project showcase, and instant WhatsApp & call booking.',
    liveUrl: 'https://www.arplumbingchennai.com',
    screenshot: '/images/portfolio/ar-plumbing.webp',
  },
  {
    slug: 'bina-aircon',
    title: 'Bina Aircon',
    category: 'Home Services',
    projectType: 'client',
    shortDescription:
      'AC repair, installation & HVAC services website in Noida built for fast mobile browsing and quick customer enquiries.',
    liveUrl: 'https://binaaircon.in',
    screenshot: '/images/portfolio/bina-aircon.webp',
  },
  {
    slug: 'juned-travels',
    title: 'Juned Travels',
    category: 'Fitness & Travel',
    projectType: 'client',
    shortDescription:
      'Cab & outstation travel website serving Nalasopara, Vasai & Virar with fleet highlights and WhatsApp booking flow.',
    liveUrl: 'https://junedtravels.in/',
    screenshot: '/images/portfolio/juned-travels.webp',
  },
  {
    slug: 'shree-geotech',
    title: 'Shree Geotech',
    category: 'Manufacturing & B2B',
    projectType: 'client',
    shortDescription:
      'Soil testing & geotechnical engineering website featuring technical capability pages and B2B quotation enquiries.',
    liveUrl: 'https://shreegeotech.in/',
    screenshot: '/images/portfolio/shree-geotech.webp',
  },
  {
    slug: 'prime-glass',
    title: 'Prime Glass Systems',
    category: 'Furniture & Interior',
    projectType: 'client',
    shortDescription:
      'Acoustic and toughened office glass partition website in Pune with specification breakdowns and project enquiry forms.',
    liveUrl: 'https://primeglass.in/',
    screenshot: '/images/portfolio/prime-glass.webp',
  },
  {
    slug: 'istiyak-bhangar-wala',
    title: 'Istiyak Bhangar Wala',
    category: 'Education & Local',
    projectType: 'client',
    shortDescription:
      'Local Mumbai scrap & recycling service website with category pages, pickup schedules, and direct call/WhatsApp actions.',
    liveUrl: 'https://istiyakbhangarwala.noorweb.in/',
    screenshot: '/images/portfolio/istiyak-bhangar-wala.webp',
  },
  {
    slug: 'share-market-expert',
    title: 'Share Market Expert',
    category: 'Education & Local',
    projectType: 'client',
    shortDescription:
      'Training institute website in Navi Mumbai integrated with a dedicated database-backed lead management portal.',
    liveUrl: 'https://sharemarketexpert.in',
    screenshot: '/images/portfolio/share-market-expert.webp',
  },
  {
    slug: 'badshah-enterprises',
    title: 'Badshah Enterprises',
    category: 'Manufacturing & B2B',
    projectType: 'demo',
    shortDescription:
      'Demonstration manufacturing website for a uPVC doors & windows maker featuring product catalogs and regional coverage.',
    liveUrl: null,
    screenshot: '/images/portfolio/badshah-enterprises.webp',
  },
  {
    slug: 'm-metal-design',
    title: 'M Metal Design',
    category: 'Furniture & Interior',
    projectType: 'demo',
    shortDescription:
      'Demonstration architectural metalwork and luxury home décor website showcasing custom furniture & metal collections.',
    liveUrl: null,
    screenshot: '/images/portfolio/m-metal-design.webp',
  },
  {
    slug: 'ruby-spa',
    title: 'Ruby Spa',
    category: 'Healthcare & Clinics',
    projectType: 'demo',
    shortDescription:
      'Demonstration wellness & spa showcase with clean service menus, transparent pricing layout, and WhatsApp booking.',
    liveUrl: null,
    screenshot: '/images/portfolio/ruby-spa.webp',
  },
  {
    slug: 'dental-clinic',
    title: 'Dental Clinic Showcase',
    category: 'Healthcare & Clinics',
    projectType: 'demo',
    shortDescription:
      'Demonstration dental healthcare website featuring treatment sections, clinic timings, and appointment request forms.',
    liveUrl: null,
    screenshot: '/images/portfolio/dental-clinic.webp',
  },
];

export const INDUSTRIES_LIST = [
  'Doctors & Clinics',
  'Dental Clinics',
  'Furniture Businesses',
  'Interior Designers',
  'Manufacturers',
  'Retail Shops',
  'Restaurants & Cafes',
  'Real Estate Businesses',
  'Travel Agencies',
  'Educational Institutes',
  'Packers & Movers',
  'AC Repair & Home Services',
  'Salons & Beauty Businesses',
  'Consultants & Professionals',
  'Startups & Small Businesses',
];

export const WEBSITE_REQUIREMENT_OPTIONS = [
  'New Business Website',
  'Existing Website Redesign',
  'Product Catalogue Website',
  'E-commerce Website',
  'Dynamic Website with Admin Panel',
  'Custom Website Development',
  'Need Website Consultation',
];

export const BUDGET_OPTIONS = [
  '₹3,999 – ₹5,500',
  '₹5,501 – ₹10,000',
  '₹10,001 – ₹15,000',
  'Above ₹15,000',
  'Interested in Monthly Website Plan',
  'Need a Quotation First',
];

export const FAQS_LIST = [
  {
    q: 'How much does a business website cost?',
    a: 'Our website packages start at ₹3,999 one-time for a one-page business website, ₹1,800 one-time for a focused ad landing page, or ₹1,000/month on our recurring monthly plan. The final price depends on your website type, number of pages, features, domain requirements, and customization.',
  },
  {
    q: 'Will my website work on mobile phones?',
    a: 'Yes. Our websites are designed to provide a responsive experience across smartphones, tablets, laptops, and desktops.',
  },
  {
    q: 'How long does website development take?',
    a: 'Delivery timelines depend on the selected package, project requirements, and availability of business content (typically 2–4 working days for starter/monthly sites and 5–10 working days for multi-page or custom platforms). We communicate the expected timeline before starting your project.',
  },
  {
    q: 'Do you provide domain and hosting?',
    a: 'Hosting and SSL security are included in all website packages. Subdomains are included on starter plans, while custom domain registration/setup is included in our ₹14,499 Custom E-Commerce & Business Platform (or we can link your preferred custom domain under your ownership on other tiers). Our team explains all inclusions and renewal details before project confirmation.',
  },
  {
    q: 'Can I connect WhatsApp to my website?',
    a: 'Yes. WhatsApp integration can be included according to your selected package and requirements.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Yes. We can review your existing website and recommend a redesign based on your business requirements.',
  },
  {
    q: 'Can you create a website for my specific industry?',
    a: 'Yes. We develop websites for various businesses, professional services, manufacturers, retailers, clinics, and other industries.',
  },
  {
    q: 'Do you provide website support after delivery?',
    a: 'Yes. Website support is available according to the selected package and agreed support period (3 months on Starter/Landing Page packages and 6 months on Pro, Monthly, Enterprise, and E-Commerce tiers).',
  },
  {
    q: 'How do I get started?',
    a: 'Submit the enquiry form or contact us directly via phone or WhatsApp. Our team will discuss your requirements and provide a suitable quotation.',
  },
  {
    q: 'Will my website appear on Google?',
    a: 'We can provide a search-friendly website foundation. Google indexing and search rankings depend on multiple factors and cannot be guaranteed.',
  },
];
