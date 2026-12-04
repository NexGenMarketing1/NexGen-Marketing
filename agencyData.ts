export type PageId = 'home' | 'about' | 'services' | 'case-studies' | 'contact';

export type ServiceCategory =
  | 'All'
  | 'Paid Acquisition'
  | 'Web & Tech'
  | 'Personal Marketer'
  | 'Organic & Content';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'All'>;
  tagline: string;
  description: string;
  deliverables: string[];
  outcomeFocus: string;
  featuredOnHome?: boolean;
  image?: string;
  imageAlt?: string;
  diagramType:
    | 'meta'
    | 'tiktok'
    | 'google'
    | 'web-dev'
    | 'personal-marketer'
    | 'leads'
    | 'social-mkt'
    | 'social-mgmt'
    | 'seo'
    | 'content'
    | 'cro'
    | 'consult';
}

export interface CaseStudyItem {
  id: string;
  title: string;
  clientName: string;
  industry: string;
  category: 'Paid Social' | 'Social & Content' | 'E-Commerce';
  priceRange: string;
  duration: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  strategy: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  channels: string[];
}

export interface LeadershipMember {
  role: string;
  title: string;
  handle: string;
  linkedinUrl: string;
  bio: string;
  focus: string[];
  image: string;
  imageAlt: string;
}

export interface PartnershipStandard {
  id: string;
  pillar: string;
  headline: string;
  detail: string;
  scope: string;
}

export const AGENCY_INFO = {
  brandName: 'NexGen Marketing',
  tagline: 'Strategy · Ads · Growth — Turning Clicks Into Customers',
  whatsappDisplay: '+880 1400-154288',
  whatsappRaw: '8801400154288',
  whatsappUrl: 'https://wa.me/8801400154288',
  email: 'nexgenmarketingofficial@gmail.com',
  facebookUrl: 'https://www.facebook.com/nexgenmarketing1.0',
  instagramUrl: 'https://www.instagram.com/nexgenmarketing1.0',
  operatingHours: 'Sun – Thu · 09:00 – 20:00 GMT+6 · Global Remote Coverage',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-02_at_10.11.21_PM_e751e361.jpeg',
  bannerUrl: '/assets/aistudio/WhatsApp_Image_2026-11-02_at_10.11.22_PM_9fb4a2b2.jpeg',
};

export const VERIFIED_RESULTS = [
  { label: 'Facebook Ads ROAS', value: '7.87x', subtext: 'Ecommerce Sales Growth' },
  { label: 'Purchases Generated', value: '1,499', subtext: '$22,266.52 Purchase Value' },
  { label: 'TikTok Conversions', value: '2,943', subtext: '226,046 Impressions' },
  { label: 'TikTok Cost Per Lead', value: '$0.17', subtext: '$502.74 Total Ad Spend' },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    role: 'Founder',
    title: 'Founder & Managing Director',
    handle: 'linkedin.com/in/emranigs2',
    linkedinUrl: 'https://www.linkedin.com/in/emranigs2/',
    bio: 'Leads agency vision, international client partnerships, paid acquisition strategy, and all-in-one digital transformation across Meta Ads, TikTok Ads, Google Ads, and high-converting web platforms.',
    focus: ['Paid Acquisition', 'Growth Strategy', 'Client Advisory'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-02_at_9.57.18_PM_a66b8fb1.jpeg',
    imageAlt: 'Founder of NexGen Marketing in formal suit',
  },
  {
    role: 'Co-Founder',
    title: 'Co-Founder & Head of Growth',
    handle: 'linkedin.com/in/najmul7',
    linkedinUrl: 'https://www.linkedin.com/in/najmul7/',
    bio: 'Directs campaign execution, dedicated personal marketer operations, creative testing frameworks, and scalable acquisition systems for international brands.',
    focus: ['Campaign Operations', 'Creative Testing', 'Lead Generation'],
    image: '/assets/aistudio/image_d5297208.png',
    imageAlt: 'Co-Founder of NexGen Marketing in dark blazer',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'meta-ads',
    number: '01',
    title: 'Facebook & Instagram Ads (Meta Ads)',
    shortTitle: 'Meta Ads',
    category: 'Paid Acquisition',
    tagline: 'Full-funnel paid social engineered for profitable purchases and leads.',
    description:
      'We build conversion-driven Facebook and Instagram ad structures—combining Advantage+ shopping, lookalike prospecting, and dynamic retargeting backed by Pixel & Conversions API tracking.',
    deliverables: [
      'Conversions API (CAPI) & Pixel server-side tracking',
      'Prospecting, lookalike & retargeting campaign setup',
      'Weekly creative hook, copy & offer split testing',
      'ROAS, CPA & purchase value scaling management',
    ],
    outcomeFocus: 'Profitable e-commerce sales & direct leads',
    featuredOnHome: true,
    image: '/assets/aistudio/image_de31fb75.png',
    imageAlt: 'Facebook and Instagram Meta Ads 3D studio campaign visual with social icons and growth chart',
    diagramType: 'meta',
  },
  {
    id: 'tiktok-ads',
    number: '02',
    title: 'TikTok Ads',
    shortTitle: 'TikTok Ads',
    category: 'Paid Acquisition',
    tagline: 'High-volume, ultra-low CPA video acquisition campaigns.',
    description:
      'We plan, launch, and optimize TikTok Ads Manager lead generation and purchase campaigns—pairing native video hooks with tight bid management and continuous cost-reduction optimization.',
    deliverables: [
      'TikTok Pixel & Events API conversion tracking',
      'Audience, interest & Spark Ads targeting setup',
      'Daily budget scaling & CPA reduction management',
      'Weekly creative refresh & performance reporting',
    ],
    outcomeFocus: 'High-volume conversions at low CPA',
    featuredOnHome: true,
    image: '/src/assets/images/service_tiktok_ads_1796327324564.jpg',
    imageAlt: 'TikTok Ads 3D neon campaign illustration showing mobile short-form video feed and conversion growth',
    diagramType: 'tiktok',
  },
  {
    id: 'google-ads',
    number: '03',
    title: 'Google Ads',
    shortTitle: 'Google Ads',
    category: 'Paid Acquisition',
    tagline: 'Capture high-intent buyers at the exact moment they search.',
    description:
      'From commercial Search and Google Shopping feeds to Performance Max and YouTube remarketing, we eliminate wasted spend with negative keyword sculpting and landing page alignment.',
    deliverables: [
      'High-intent Search & Shopping feed optimization',
      'Performance Max asset group & audience signals',
      'Negative keyword & placement exclusions',
      'GA4 & offline conversion import tracking',
    ],
    outcomeFocus: 'Intent-driven search pipeline & ROI',
    featuredOnHome: true,
    image: '/src/assets/images/service_google_ads_1796327324933.jpg',
    imageAlt: 'Google Ads 3D dark navy studio illustration with search laptop, magnifying lens, and rising chart',
    diagramType: 'google',
  },
  {
    id: 'website-development',
    number: '04',
    title: 'Website Design & Development',
    shortTitle: 'Web Development',
    category: 'Web & Tech',
    tagline: 'Custom, fast, conversion-engineered websites built to sell.',
    description:
      'An all-in-one agency must deliver where clicks land. We design and build modern, mobile-first business websites, e-commerce storefronts, and high-converting landing pages using React, Next.js, and Tailwind.',
    deliverables: [
      'Custom responsive UI/UX & landing page builds',
      'E-commerce storefront & checkout optimization',
      'Speed, Core Web Vitals & SEO-ready architecture',
      'WhatsApp, CRM, Pixel & Analytics integration',
    ],
    outcomeFocus: 'Higher conversion rates & modern brand authority',
    featuredOnHome: true,
    image: '/src/assets/images/service_web_dev_1796327325939.jpg',
    imageAlt: 'Website Design and Development 3D illustration showing responsive laptop, phone UI, code brackets, and speed rocket',
    diagramType: 'web-dev',
  },
  {
    id: 'personal-digital-marketer',
    number: '05',
    title: 'Dedicated Personal Digital Marketer',
    shortTitle: 'Personal Marketer',
    category: 'Personal Marketer',
    tagline: 'Your own 1-on-1 growth specialist embedded directly with your business.',
    description:
      'Need consistent daily execution without hiring full-time in-house overhead? Hire a dedicated personal digital marketer from NexGen Marketing to manage your ads, content, web updates, and reporting.',
    deliverables: [
      'Dedicated 1-on-1 marketer assigned to your brand',
      'Daily campaign monitoring, creative & post updates',
      'Direct WhatsApp & weekly strategy call access',
      'Flexible monthly retainer tailored to your scope',
    ],
    outcomeFocus: 'Full-time marketing execution without in-house cost',
    featuredOnHome: true,
    image: '/src/assets/images/service_personal_marketer_1796327327308.jpg',
    imageAlt: 'Dedicated Personal Digital Marketer 3D illustration with strategist badge, campaign dashboard, and chat bubbles',
    diagramType: 'personal-marketer',
  },
  {
    id: 'lead-generation',
    number: '06',
    title: 'Lead Generation',
    shortTitle: 'Lead Generation',
    category: 'Paid Acquisition',
    tagline: 'Qualified buyer inquiries routed straight to your sales pipeline.',
    description:
      'Built for service businesses, restaurants, construction, real estate, and B2B firms. We combine targeted paid ads with qualifying forms and direct WhatsApp/CRM lead handoffs.',
    deliverables: [
      'Conversion-focused lead funnel & landing pages',
      'Instant Lead Forms & multi-step buyer filtering',
      'Direct WhatsApp, Email & CRM lead routing',
      'Cost-per-qualified-lead optimization cycles',
    ],
    outcomeFocus: 'Booked appointments & sales-ready leads',
    featuredOnHome: true,
    image: '/src/assets/images/service_lead_gen_1796327327533.jpg',
    imageAlt: 'Lead Generation 3D funnel illustration converting audience prospects into verified leads on a tablet dashboard',
    diagramType: 'leads',
  },
  {
    id: 'social-media-marketing',
    number: '07',
    title: 'Social Media Marketing',
    shortTitle: 'Social Marketing',
    category: 'Organic & Content',
    tagline: 'Campaign-driven storytelling that builds loyal local and global audiences.',
    description:
      'We craft enticing visual promotions, seasonal offers, and audience growth campaigns across Instagram, Facebook, and TikTok that strengthen brand loyalty and drive repeat customers.',
    deliverables: [
      'Platform growth & campaign launch playbooks',
      'Food, retail & brand promo visual direction',
      'Reels, TikTok & carousel engagement campaigns',
      'Follower-to-customer conversion funnels',
    ],
    outcomeFocus: 'Brand demand & repeat customer loyalty',
    diagramType: 'social-mkt',
  },
  {
    id: 'social-media-management',
    number: '08',
    title: 'Social Media Management',
    shortTitle: 'Social Management',
    category: 'Organic & Content',
    tagline: 'Consistent daily publishing, visual curation, and community engagement.',
    description:
      'We handle end-to-end daily social operations—content calendars, branded visual creatives, captions, inbox & comment engagement, and monthly performance tracking.',
    deliverables: [
      'Monthly editorial & promotional calendar',
      'Branded social graphics & copywriting',
      'Active comment & DM community management',
      'Monthly reach & engagement reporting',
    ],
    outcomeFocus: 'Active, trustworthy presence every single day',
    diagramType: 'social-mgmt',
  },
  {
    id: 'seo-optimization',
    number: '09',
    title: 'SEO Optimization',
    shortTitle: 'SEO Optimization',
    category: 'Web & Tech',
    tagline: 'Compounding organic Google rankings that lower acquisition cost.',
    description:
      'We optimize your website structure, Core Web Vitals, local and global keywords, and schema markup so high-intent customers find your business organically without paying for every click.',
    deliverables: [
      'Technical SEO, speed & schema markup audit',
      'Commercial keyword mapping & on-page SEO',
      'Google Search Console & local SEO setup',
      'Ranking & organic traffic growth tracking',
    ],
    outcomeFocus: 'Long-term organic search traffic & authority',
    image: '/src/assets/images/service_seo_growth_1796327328559.jpg',
    imageAlt: 'SEO Optimization 3D illustration showing global search lens, #1 ranking badge, backlinks, and upward traffic curve',
    diagramType: 'seo',
  },
  {
    id: 'content-strategy',
    number: '10',
    title: 'Content Strategy & Creative Direction',
    shortTitle: 'Content Strategy',
    category: 'Organic & Content',
    tagline: 'Scroll-stopping visuals and messaging tailored to convert.',
    description:
      'From appetizing restaurant product posters to high-converting UGC video scripts and ad copy, we craft creative assets built specifically for modern feeds.',
    deliverables: [
      'Customer pain-point & offer messaging matrix',
      'Static ad creatives, posters & carousel design',
      'Short-form video & UGC hook scripting',
      'Landing page conversion copywriting',
    ],
    outcomeFocus: 'Higher click-through rates & brand recall',
    diagramType: 'content',
  },
  {
    id: 'ecommerce-cro',
    number: '11',
    title: 'E-Commerce Growth & CRO',
    shortTitle: 'E-Commerce & CRO',
    category: 'Web & Tech',
    tagline: 'Turn existing store traffic into higher average order value and ROAS.',
    description:
      'We audit product pages, checkout flows, upsells, and retargeting sequences so every visitor who arrives from your paid ads converts at a significantly higher rate.',
    deliverables: [
      'Product page & checkout friction teardown',
      'Cart abandonment & retention funnel setup',
      'Offer bundling & AOV optimization',
      'Full-funnel ROAS & LTV attribution tracking',
    ],
    outcomeFocus: 'Higher store conversion rate & ROAS',
    diagramType: 'cro',
  },
  {
    id: 'digital-marketing-consultation',
    number: '12',
    title: 'Digital Marketing Consultation',
    shortTitle: 'Growth Consultation',
    category: 'Personal Marketer',
    tagline: '1-on-1 strategic audits and clear 90-day scaling roadmaps.',
    description:
      'Ideal for founders wanting expert clarity before scaling ad spend or rebuilding their website. We audit your ad accounts, tracking, and offers into an actionable growth plan.',
    deliverables: [
      'Complete audit of Meta, TikTok, Google & Website',
      'Break-even ROAS & budget allocation model',
      'Funnel & creative bottleneck breakdown',
      'Prioritized 90-day scaling roadmap',
    ],
    outcomeFocus: 'Clear direction before committing major budget',
    diagramType: 'consult',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'elite-food-manchester',
    title: 'Elite Food Manchester — Brand Growth & Digital Presence',
    clientName: 'Elite Food Manchester',
    industry: 'Food & Beverage',
    category: 'Social & Content',
    priceRange: '$1,000 – $2,500',
    duration: '1 – 3 Months',
    image: '/assets/aistudio/image_f097e7ee.png',
    imageAlt: 'Elite Food Manchester Spicy Crunchy Burger promotional social creative',
    summary:
      'Managed end-to-end digital marketing and social media presence for Elite Food Manchester, a fast-food brand specializing in high-quality chicken dishes.',
    challenge:
      'Standing out in Manchester’s competitive fast-food market required mouth-watering visual storytelling, cohesive branding, and a smoother website journey to turn local viewers into loyal repeat diners.',
    strategy:
      'Crafted enticing product creatives spotlighting signature chicken offerings, launched targeted local marketing campaigns, optimized website engagement paths, and maintained active audience interaction.',
    highlights: [
      'Enticing product creative highlighting signature chicken dishes',
      'Targeted local social media & promotional campaigns',
      'Website user-engagement optimization for direct orders',
      'Strategic content management & audience interaction',
    ],
    metrics: [
      { label: 'Investment Tier', value: '$1K–$2.5K', detail: 'Full brand & web scope' },
      { label: 'Duration', value: '1–3 Mos', detail: 'Retainer & launch sprint' },
      { label: 'Industry', value: 'Food & Bev', detail: 'Competitive UK dining' },
    ],
    channels: ['Social Media Marketing', 'Content Strategy', 'Website Design & Development'],
  },
  {
    id: 'tiktok-ads-lead-gen',
    title: 'TikTok Ads | 2,943 Conversions | $0.17 CPA',
    clientName: 'Infrastructure & Construction Client',
    industry: 'Infrastructure Construction',
    category: 'Paid Social',
    priceRange: '$600 – $800',
    duration: '7 – 30 Days',
    image: '/assets/aistudio/image_42a5ccb6.png',
    imageAlt: 'TikTok Ads Lead Generation Campaign showing 2,943 conversions and $0.17 CPA',
    summary:
      'Planned, launched, managed, and optimized a high-performing TikTok Ads Lead Generation campaign delivering 2,943 conversions at $0.17 Cost Per Conversion from $502.74 total spend.',
    challenge:
      'Generating high-volume qualified leads in the infrastructure construction sector while maintaining an exceptionally low cost per acquisition on a disciplined $20/day budget.',
    strategy:
      'Executed complete campaign setup, audience & interest targeting, Pixel conversion tracking, continuous bid optimization, and cost-reduction scaling across 226,046 impressions.',
    highlights: [
      'TikTok Ads Campaign Setup & Lead Generation Strategy',
      'Audience & Interest Targeting with $20 Daily Budget',
      'Pixel & Conversion Tracking with continuous optimization',
      'Cost reduction & scaling achieving $2.22 CPM',
    ],
    metrics: [
      { label: 'Conversions', value: '2,943', detail: '$0.17 Cost Per Conversion' },
      { label: 'Impressions', value: '226,046', detail: '$2.22 CPM efficiency' },
      { label: 'Total Ad Spend', value: '$502.74', detail: '$20/day disciplined budget' },
    ],
    channels: ['TikTok Ads', 'Lead Generation', 'Dedicated Personal Digital Marketer'],
  },
  {
    id: 'facebook-ads-sales-growth',
    title: 'Facebook Ads Sales Growth — 7.87x ROAS',
    clientName: 'E-Commerce Retail Partner',
    industry: 'Ecommerce',
    category: 'E-Commerce',
    priceRange: '$1,000 – $2,500',
    duration: '1 – 3 Months',
    image: '/assets/aistudio/image_ea6076b8.png',
    imageAlt: 'Facebook Ads Campaign Performance showing 1,499 purchases, $22,266.52 purchase value, and 7.87 ROAS',
    summary:
      'Restructured and scaled ongoing Meta Ads campaigns to drive 1,499 purchases and $22,266.52 in purchase value from $2,830.92 ad spend—delivering a 7.87 ROAS at $1.89 per purchase.',
    challenge:
      'Prior campaigns lacked clean conversion structure, precise audience direction, and purchase-focused optimization, leaving ad spend focused on traffic instead of profitable sales.',
    strategy:
      'Reviewed campaign structure and purchase-level data, refined lookalike, interest, dynamic, and retargeting tiers, and aligned bidding strictly around Cost Per Purchase and Purchase Value.',
    highlights: [
      '1,499 Total Purchases across 5 optimized campaigns',
      '$22,266.52 Total Purchase Value from $2,830.92 spent',
      '7.87 Average Return on Ad Spend (ROAS)',
      '$1.89 Average Cost Per Purchase across 639,855 reach',
    ],
    metrics: [
      { label: 'Purchases', value: '1,499', detail: '$1.89 Avg Cost Per Purchase' },
      { label: 'Purchase Value', value: '$22,266.52', detail: 'From $2,830.92 ad spend' },
      { label: 'Blended ROAS', value: '7.87x', detail: '1,346,260 total impressions' },
    ],
    channels: ['Facebook & Instagram Ads (Meta Ads)', 'E-Commerce Growth & CRO'],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'All-in-One Execution Under One Roof',
    description:
      'From Meta, TikTok, and Google Ads to custom Website Development and SEO—every piece of your growth funnel works together seamlessly.',
  },
  {
    number: '02',
    title: 'Dedicated Personal Digital Marketer',
    description:
      'Work 1-on-1 with an assigned marketing specialist who knows your brand, monitors performance daily, and communicates directly.',
  },
  {
    number: '03',
    title: 'Proven Low-CPA & High-ROAS Track Record',
    description:
      'Real campaign optimization focused strictly on purchase value, qualified leads, and profitable return on ad spend.',
  },
  {
    number: '04',
    title: 'Founder-Led Transparency',
    description:
      'Full client ownership of ad accounts and websites, clear weekly reporting, and direct access to leadership via WhatsApp and LinkedIn.',
  },
];

export const PARTNERSHIP_STANDARDS: PartnershipStandard[] = [
  {
    id: 'p1',
    pillar: 'Full Ownership',
    headline: '100% Client-Owned Accounts & Websites',
    detail:
      'Your Meta Business Manager, TikTok Ads Manager, Google Ads, website code, and analytics remain strictly yours—with total cost and conversion visibility.',
    scope: 'Meta Ads · TikTok Ads · Web Dev',
  },
  {
    id: 'p2',
    pillar: 'Personal Support',
    headline: 'Dedicated 1-on-1 Marketer & Direct Desk',
    detail:
      'Skip generic agency ticket queues. Connect directly with your dedicated digital marketer and founding team via WhatsApp, email, and scheduled reviews.',
    scope: 'Personal Marketer · WhatsApp Desk',
  },
  {
    id: 'p3',
    pillar: 'Full-Funnel Alignment',
    headline: 'Creative, Ads & Conversion Pages Unified',
    detail:
      'We build both the ad campaigns that bring attention and the websites that convert that attention into purchases and booked inquiries.',
    scope: 'Paid Social · SEO · CRO',
  },
];
