export const PORTFOLIO_CATEGORIES = [
  {
    id: 'performance-ads',
    num: '01',
    title: 'Performance Ads',
    subtitle: 'Meta Ads · Google Search · Lead Gen & ROAS',
    description:
      'High-intent paid acquisition campaigns, funnel creatives, and conversion-tracked ad systems built for measurable leads and sales.',
    heroHeadline: 'Performance Ads Built to Move Business.',
    heroSubcopy:
      'Attention is easy. Conversions take strategy. We build and manage Meta and Google campaigns around qualified leads, customer acquisition, and return on ad spend — never vanity clicks.',
    heroImage: '/images/project-1.jpg',
    aspect: '16 / 10',
    tools: [
      { id: 'meta', label: 'Meta' },
      { id: 'gads', label: 'Google Ads' },
      { id: 'ga4', label: 'GA4' },
      { id: 'gtm', label: 'GTM' },
    ],
    verifiedOutcomes: [
      {
        label: 'Account Ownership',
        value: '100% Client-Owned',
        detail: 'You own your ad accounts, pixel history, and conversion data in full.',
      },
      {
        label: 'B2B Search & RFQs',
        value: 'Qualified RFQs',
        detail: 'Spec-driven product pages paired with buyer-intent Google Search across India and export markets.',
      },
      {
        label: 'Education & Local',
        value: 'Admission & Trial Leads',
        detail: 'Pin-code Meta Lead Ads routed into fast mobile landing pages and WhatsApp follow-up.',
      },
      {
        label: 'Track Record',
        value: '5.5+ Years',
        detail: 'Building performance-first growth across Mumbai, Pan-India, Canada, the USA, and Australia.',
      },
    ],
    craftSteps: [
      {
        num: '01',
        title: 'Understand',
        headline: 'We start with questions, not a package.',
        detail: 'We audit your unit economics, buying cycle, ad account history, and conversion leaks before spending a rupee.',
      },
      {
        num: '02',
        title: 'Strategise',
        headline: 'Channel & intent architecture.',
        detail: 'We map high-intent Google Search, Meta acquisition, and retargeting layers around your actual buyer journey.',
      },
      {
        num: '03',
        title: 'Execute',
        headline: 'Creative, landing & tracking aligned.',
        detail: 'Scroll-stopping ad creatives paired 1:1 with conversion landing pages, Pixel/CAPI, and WhatsApp lead capture.',
      },
      {
        num: '04',
        title: 'Optimise & Scale',
        headline: 'Challenge what doesn’t convert.',
        detail: 'We cut wasted spend, test new hooks, and compound winning campaigns into predictable pipeline growth.',
      },
    ],
    archiveFrames: [
      {
        id: 'pa-a1',
        title: 'B2B Buyer-Intent Search',
        category: 'Google Search · Industrial & Chemical',
        image: '/images/project-1.jpg',
        layout: 'tall',
      },
      {
        id: 'pa-a2',
        title: 'D2C & Retail Acquisition',
        category: 'Meta Advantage+ · Shopping Funnels',
        image: '/images/work-fashion.jpg',
        layout: 'wide',
      },
      {
        id: 'pa-a3',
        title: 'Pin-Code Real Estate Intent',
        category: 'Google Search · WhatsApp Qualification',
        image: '/images/work-real-estate.jpg',
        layout: 'square',
      },
      {
        id: 'pa-a4',
        title: 'Local Footfall & Discovery',
        category: 'Hyper-Local Meta · Maps Integration',
        image: '/images/work-cafes.jpg',
        layout: 'tall',
      },
    ],
    projects: [
      {
        id: 'perf-1',
        num: '01',
        title: 'Industrial & Chemical B2B Search Engine',
        client: 'Atul / IG Chem / DPCL Sector',
        industry: 'Manufacturing & Chemical',
        image: '/images/project-1.jpg',
        summary:
          'Restructured product-spec pages for buyer-intent search and paired them with targeted Google Search campaigns across India and export buyers.',
        challenge:
          'High-intent industrial buyers were searching by technical specifications, but fragmented pages failed to capture or route qualified RFQs.',
        solution:
          'Built specification-led landing architecture, intent-segmented Google Search campaigns, and direct enquiry tracking.',
        deliverables: ['B2B SEO Architecture', 'Google Search Campaigns', 'Enquiry & RFQ Tracking'],
      },
      {
        id: 'perf-2',
        num: '02',
        title: 'Design & Coaching Admissions Funnel',
        client: 'NIFD Panvel',
        industry: 'Education',
        image: '/images/service-strategy.jpg',
        summary:
          'Built fast mobile-first counsellor landing pages with Meta Lead Ads and pin-code targeting across the Western suburbs and Navi Mumbai.',
        challenge:
          'Broad awareness campaigns generated low-intent clicks without translating into campus visits or counsellor conversations.',
        solution:
          'Launched geo-fenced Meta Lead Ads connected to fast mobile landing pages and instant WhatsApp callback flows.',
        deliverables: ['Meta Lead Ads', 'Counsellor Landing Pages', 'Conversion Rate Optimisation'],
      },
      {
        id: 'perf-3',
        num: '03',
        title: 'Fashion D2C Acquisition & Retention',
        client: 'D2C Apparel & Lifestyle',
        industry: 'Fashion D2C',
        image: '/images/work-fashion.jpg',
        summary:
          'Paired scroll-stopping lookbook creatives with Meta Advantage+ and Google Shopping campaigns, plus WhatsApp cart recovery.',
        challenge:
          'Rising ad costs and cart abandonment compressed margins when relying on generic single-image ads.',
        solution:
          'Structured full-funnel creative testing, product-page CRO, and automated WhatsApp cart-recovery flows.',
        deliverables: ['Meta Advantage+ & Shopping', 'Product Page CRO', 'WhatsApp Cart Recovery'],
      },
      {
        id: 'perf-4',
        num: '04',
        title: 'Real Estate Site-Visit Pipeline',
        client: 'Residential & Commercial Developers',
        industry: 'Real Estate',
        image: '/images/work-real-estate.jpg',
        summary:
          'Filtered out low-intent enquiries by pairing pin-code search & Meta campaigns with automated WhatsApp budget and configuration qualification.',
        challenge:
          'High raw lead volume with low sales-lounge show-up rates.',
        solution:
          'Added intent-led search capture, dedicated project microsites, and pre-call WhatsApp qualification.',
        deliverables: ['Pin-Code Meta & Google Ads', 'Project Microsite', 'WhatsApp Qualification'],
      },
    ],
  },
  {
    id: 'graphics',
    num: '02',
    title: 'Graphics',
    subtitle: 'Brand Identity · Ad Creatives · Social Design',
    description:
      'Scroll-stopping static creatives, brand systems, pitch decks, and visual communication designed to stand out and convert.',
    heroHeadline: 'Branding & Creative Built to Be Remembered.',
    heroSubcopy:
      'Be remembered, not just seen. We craft distinctive visual identities, ad creatives, and campaign systems that build lasting brand preference.',
    heroImage: '/images/service-identity.jpg',
    aspect: '4 / 5',
    tools: [
      { id: 'figma', label: 'Figma' },
      { id: 'ps', label: 'Photoshop' },
      { id: 'ai', label: 'Illustrator' },
      { id: 'canva', label: 'Canva' },
    ],
    verifiedOutcomes: [
      {
        label: 'Asset Ownership',
        value: 'Full Source Files',
        detail: 'All brand guidelines, ad creatives, and editable source files handed over in full.',
      },
      {
        label: 'Visual Craft',
        value: 'Strategy-First Design',
        detail: 'Every layout is anchored in brand positioning and clear offer hierarchy — never decorative fluff.',
      },
      {
        label: 'Campaign Ready',
        value: 'Multi-Format Systems',
        detail: 'Built to scale across Meta statics, Instagram grids, print menus, and corporate decks.',
      },
      {
        label: 'Cross-Industry',
        value: 'B2B · D2C · Hospitality',
        detail: 'Serving Manufacturing, Legal, Education, Fashion D2C, Cafes, and Wellness brands.',
      },
    ],
    craftSteps: [
      {
        num: '01',
        title: 'Positioning',
        headline: 'Clarity before aesthetics.',
        detail: 'We define how your brand should be perceived and remembered in your category.',
      },
      {
        num: '02',
        title: 'Identity System',
        headline: 'Typography, colour & grid.',
        detail: 'We craft bespoke visual tokens, marks, and editorial rules built for consistency.',
      },
      {
        num: '03',
        title: 'Ad & Social Craft',
        headline: 'Designed to stop the scroll.',
        detail: 'Static ad creatives, carousels, and launch key visuals engineered for attention and action.',
      },
      {
        num: '04',
        title: 'Full Handover',
        headline: 'Editable files & guidelines.',
        detail: 'Clean Figma, Illustrator, and Photoshop source files delivered ready for your team.',
      },
    ],
    archiveFrames: [
      {
        id: 'gr-a1',
        title: 'Brand Identity & Art Direction',
        category: 'Visual Identity · Brand Systems',
        image: '/images/service-identity.jpg',
        layout: 'tall',
      },
      {
        id: 'gr-a2',
        title: 'Campaign Key Visuals',
        category: 'Creative Direction · Ad Statics',
        image: '/images/service-creative.jpg',
        layout: 'wide',
      },
      {
        id: 'gr-a3',
        title: 'Editorial & Print Craft',
        category: 'Packaging · Menu & Brand Collateral',
        image: '/images/service-art.jpg',
        layout: 'square',
      },
      {
        id: 'gr-a4',
        title: 'Fashion Lookbook & Social Grid',
        category: 'D2C Creative · Campaign Drops',
        image: '/images/work-fashion.jpg',
        layout: 'tall',
      },
    ],
    projects: [
      {
        id: 'gfx-1',
        num: '01',
        title: 'Corporate & Legal Brand Positioning',
        client: 'Khyristor Legal',
        industry: 'Professional Services',
        image: '/images/service-identity.jpg',
        summary:
          'Editorial visual identity, typography hierarchy, and corporate communication collateral built for enterprise credibility.',
        challenge:
          'Needed a cohesive, authoritative brand language across digital and client-facing documents.',
        solution:
          'Developed a clean brand identity system, typography rules, and modular presentation templates.',
        deliverables: ['Visual Identity', 'Brand Guidelines', 'Corporate Collateral'],
      },
      {
        id: 'gfx-2',
        num: '02',
        title: 'Performance Ad Creative System',
        client: 'D2C & Retail Brands',
        industry: 'D2C & E-Commerce',
        image: '/images/service-creative.jpg',
        summary:
          'High-contrast static ad creatives structured around sharp hooks, product proof, and clear conversion offers.',
        challenge:
          'Ad fatigue from repetitive templates slowed down paid social testing.',
        solution:
          'Built modular static creative frameworks for rapid A/B testing across Meta placements.',
        deliverables: ['Advertising Creatives', 'Hook Variations', 'Source Templates'],
      },
      {
        id: 'gfx-3',
        num: '03',
        title: 'Hospitality & Cafe Visual Experience',
        client: 'Cafes & Restaurants',
        industry: 'Hospitality & F&B',
        image: '/images/work-cafes.jpg',
        summary:
          'Menu design, launch posters, and local offer creatives uniting physical ambience with hyper-local social discovery.',
        challenge:
          'Needed cohesive visuals across in-store menus and weekday footfall Instagram campaigns.',
        solution:
          'Created tactile menu layouts alongside hyper-local social promo graphics.',
        deliverables: ['Menu & Print Design', 'Local Promo Statics', 'Social Grid System'],
      },
      {
        id: 'gfx-4',
        num: '04',
        title: 'Sports Academy Campaign Visuals',
        client: 'Sports & Coaching Academies',
        industry: 'Sports & Education',
        image: '/images/work-sports.jpg',
        summary:
          'Parent-trust infographic carousels, batch admission creatives, and tournament highlight graphics.',
        challenge:
          'Needed consistent weekly visual communication to sustain off-season batch admissions.',
        solution:
          'Designed an energetic, repeatable visual system for drills, milestones, and admission campaigns.',
        deliverables: ['Admission Creatives', 'Carousel Templates', 'Campaign Art Direction'],
      },
    ],
  },
  {
    id: 'videos',
    num: '03',
    title: 'Videos',
    subtitle: 'Reels · Product Shoots · Brand Films',
    description:
      'On-site shoots, short-form Reels, walkthrough films, and ad-ready video edits crafted to earn attention and build trust.',
    heroHeadline: 'Content & Video That Earns Real Attention.',
    heroSubcopy:
      'Don’t just fill a content calendar. From scripting and on-location shoots to Reels and ad-ready edits, we turn your expertise into video people actually watch.',
    heroImage: '/images/bento-left.jpg',
    aspect: '4 / 5',
    tools: [
      { id: 'pr', label: 'Premiere' },
      { id: 'ae', label: 'After FX' },
      { id: 'davinci', label: 'DaVinci' },
      { id: 'reels', label: 'Reels' },
    ],
    verifiedOutcomes: [
      {
        label: 'End-to-End Production',
        value: 'Script · Shoot · Edit',
        detail: 'We handle scripting, on-site shoots, editing, Reels, and ad-ready short-form cuts.',
      },
      {
        label: 'Healthcare & Trust',
        value: 'Doctor-Led Reels',
        detail: 'Short-form educational video paired with WhatsApp consultation booking.',
      },
      {
        label: 'Real Estate & Hospitality',
        value: 'Walkthrough & Action',
        detail: 'Drone elevation films, sample-flat tours, and sensory cafe/academy reels.',
      },
      {
        label: 'Performance Ready',
        value: 'Ad-Cut Variations',
        detail: 'Every shoot is cut for both organic social momentum and paid Meta/YouTube hooks.',
      },
    ],
    craftSteps: [
      {
        num: '01',
        title: 'Script & Hook',
        headline: 'Earn the first 3 seconds.',
        detail: 'We script around real customer questions, proof points, and sharp visual hooks.',
      },
      {
        num: '02',
        title: 'On-Site Shoot',
        headline: 'Authentic, high-craft capture.',
        detail: 'On-location production capturing your team, space, product, or ground in motion.',
      },
      {
        num: '03',
        title: 'Edit & Grade',
        headline: 'Pacing, motion & sound.',
        detail: 'Tight editorial cuts, colour grading, and clean captions built for mobile retention.',
      },
      {
        num: '04',
        title: 'Deploy & Test',
        headline: 'Organic Reels + Paid Cuts.',
        detail: 'Delivered in vertical and widescreen cuts ready for Reels, YouTube, and Meta Ads.',
      },
    ],
    archiveFrames: [
      {
        id: 'vd-a1',
        title: 'On-Site Content Production',
        category: 'Scripting · Direction · Filming',
        image: '/images/bento-left.jpg',
        layout: 'tall',
      },
      {
        id: 'vd-a2',
        title: 'Action & Training Reels',
        category: 'Sports Academy · Coach Drills',
        image: '/images/work-sports.jpg',
        layout: 'wide',
      },
      {
        id: 'vd-a3',
        title: 'Walkthrough & Drone Films',
        category: 'Real Estate · Sample Flat Tours',
        image: '/images/work-real-estate.jpg',
        layout: 'square',
      },
      {
        id: 'vd-a4',
        title: 'Dish & Pour Sensory Reels',
        category: 'Cafes & Restaurants · Local Discovery',
        image: '/images/work-cafes.jpg',
        layout: 'tall',
      },
    ],
    projects: [
      {
        id: 'vid-1',
        num: '01',
        title: 'Doctor-Led Wellness Video Series',
        client: 'Sparsha Ayurveda',
        industry: 'Healthcare & Wellness',
        image: '/images/bento-left.jpg',
        summary:
          'Launched doctor-led short-form video alongside Google Business Profile signals and streamlined WhatsApp consultation booking.',
        challenge:
          'Needed authentic, trust-building video content to convert local searchers into direct clinic appointments.',
        solution:
          'Scripted and produced concise doctor-led Reels paired with direct WhatsApp booking links.',
        deliverables: ['Doctor-Led Reels', 'Scripting & Shoot', 'WhatsApp Funnel Sync'],
      },
      {
        id: 'vid-2',
        num: '02',
        title: 'Sample-Flat & Drone Walkthroughs',
        client: 'Real Estate Developers',
        industry: 'Real Estate',
        image: '/images/work-real-estate.jpg',
        summary:
          'Drone elevation films, sample-flat tours, and founder testimonial shoots built to give homebuyers confidence before visiting.',
        challenge:
          'Static renders alone failed to communicate neighbourhood connectivity and finished quality.',
        solution:
          'Produced walkthrough films and cut multiple vertical ad hooks for local buyer targeting.',
        deliverables: ['Drone & Site Films', 'Sample-Flat Tour', 'Ad-Ready Video Cuts'],
      },
      {
        id: 'vid-3',
        num: '03',
        title: 'Cafe Ambience & Pour Reels',
        client: 'Cafes & Restaurants',
        industry: 'Hospitality & F&B',
        image: '/images/work-cafes.jpg',
        summary:
          'Monthly on-site photo and video shoots capturing signature dishes, coffee pours, and seating atmosphere.',
        challenge:
          'Needed scroll-stopping food visuals to drive weekday footfall and neighbourhood discovery.',
        solution:
          'Shot and edited high-tempo Reels tailored for local Instagram discovery and creator collaborations.',
        deliverables: ['Monthly On-Site Shoot', 'Signature Dish Reels', 'Local Ad Creatives'],
      },
      {
        id: 'vid-4',
        num: '04',
        title: 'Coach-Led Training & Match Reels',
        client: 'Sports Academies',
        industry: 'Sports & Coaching',
        image: '/images/work-sports.jpg',
        summary:
          'On-ground action photography, high-energy training reels, and coach & parent testimonial videos.',
        challenge:
          'Parents needed visible proof of coaching discipline and student progress before booking trials.',
        solution:
          'Captured weekly training drills and tournament highlights in tight short-form edits.',
        deliverables: ['On-Ground Action Shoot', 'Training Reels', 'Testimonial Videos'],
      },
    ],
  },
  {
    id: 'web-development',
    num: '04',
    title: 'Web Development',
    subtitle: 'Business Sites · Landing Pages · E-Commerce',
    description:
      'Fast, mobile-first websites, conversion landing pages, and custom storefronts engineered to turn visitors into enquiries.',
    heroHeadline: 'Websites Built to Work Hard and Convert.',
    heroSubcopy:
      'Your website should do more than look good. We design and engineer mobile-first digital experiences with fast load times and full conversion tracking.',
    heroImage: '/images/project-2.jpg',
    aspect: '16 / 10',
    tools: [
      { id: 'react', label: 'React' },
      { id: 'next', label: 'Next.js' },
      { id: 'shopify', label: 'Shopify' },
      { id: 'tailwind', label: 'Tailwind' },
    ],
    verifiedOutcomes: [
      {
        label: 'Engineering Standard',
        value: 'Mobile-First & Fast',
        detail: 'Clean UI/UX built for speed, clarity, and effortless mobile navigation.',
      },
      {
        label: 'Conversion Ready',
        value: 'Full Event Tracking',
        detail: 'Every site ships with form, event, and WhatsApp conversion tracking wired from day one.',
      },
      {
        label: 'B2B & Education',
        value: 'Spec & Landing Pages',
        detail: 'From industrial product-spec SEO pages to fast counsellor admission landing pages.',
      },
      {
        label: 'E-Commerce',
        value: 'Storefront CRO',
        detail: 'Product page hierarchy, size guides, and mobile checkout built to lift conversion rate.',
      },
    ],
    craftSteps: [
      {
        num: '01',
        title: 'UX & Conversion',
        headline: 'Structure around buyer intent.',
        detail: 'Clear value proposition, proof points, and zero-friction enquiry paths above the fold.',
      },
      {
        num: '02',
        title: 'Editorial UI',
        headline: 'Distinctive, brand-first design.',
        detail: 'Bespoke typography, responsive grids, and purposeful motion — never generic templates.',
      },
      {
        num: '03',
        title: 'Clean Build',
        headline: 'Speed & technical SEO.',
        detail: 'Mobile-first code, semantic structure, schema markup, and fast asset delivery.',
      },
      {
        num: '04',
        title: 'Track & Iterate',
        headline: 'Wired to WhatsApp & CRM.',
        detail: 'Full analytics, form webhooks, and CRO refinement based on real visitor behaviour.',
      },
    ],
    archiveFrames: [
      {
        id: 'wb-a1',
        title: 'Conversion Web Architecture',
        category: 'Corporate & Business Websites',
        image: '/images/project-2.jpg',
        layout: 'wide',
      },
      {
        id: 'wb-a2',
        title: 'High-Converting Landing Pages',
        category: 'Campaign Microsites · CRO',
        image: '/images/project-3.jpg',
        layout: 'tall',
      },
      {
        id: 'wb-a3',
        title: 'D2C Storefront Experience',
        category: 'E-Commerce · Mobile Checkout',
        image: '/images/bento-right.jpg',
        layout: 'square',
      },
      {
        id: 'wb-a4',
        title: 'Interactive Brand & UI Craft',
        category: 'Custom Motion · Design Systems',
        image: '/images/service-art.jpg',
        layout: 'wide',
      },
    ],
    projects: [
      {
        id: 'web-1',
        num: '01',
        title: 'B2B Product-Spec & Enquiry Architecture',
        client: 'Manufacturing & Chemical B2B',
        industry: 'Manufacturing & Chemical',
        image: '/images/project-2.jpg',
        summary:
          'Restructured product-spec pages for buyer-intent search with clean technical hierarchy and direct RFQ capture.',
        challenge:
          'Legacy product pages were hard to navigate on mobile and lacked structured conversion paths.',
        solution:
          'Engineered clean spec-driven pages with technical SEO and instant enquiry routing.',
        deliverables: ['Corporate Website', 'B2B SEO Structure', 'Enquiry Tracking'],
      },
      {
        id: 'web-2',
        num: '02',
        title: 'Mobile-First Counsellor Landing System',
        client: 'NIFD Panvel',
        industry: 'Education',
        image: '/images/project-3.jpg',
        summary:
          'Fast mobile-first counsellor landing pages built to convert Meta Lead Ads traffic across Mumbai and Navi Mumbai.',
        challenge:
          'Paid traffic needed a focused, fast-loading destination tailored to course and campus enquiries.',
        solution:
          'Designed and launched high-converting landing pages with instant WhatsApp and form capture.',
        deliverables: ['Landing Page Design', 'Mobile-First Build', 'CRO & Event Tracking'],
      },
      {
        id: 'web-3',
        num: '03',
        title: 'D2C Storefront & Checkout Optimisation',
        client: 'Fashion & Lifestyle D2C',
        industry: 'Fashion D2C',
        image: '/images/bento-right.jpg',
        summary:
          'Conversion-focused D2C storefront with lookbook collections, size guides, and smooth mobile checkout.',
        challenge:
          'High mobile drop-off between product discovery and checkout completion.',
        solution:
          'Optimised product pages, size clarity, and streamlined mobile checkout flows.',
        deliverables: ['E-Commerce Storefront', 'UI/UX Design', 'Checkout CRO'],
      },
      {
        id: 'web-4',
        num: '04',
        title: 'Project Microsite & Booking Flows',
        client: 'Real Estate & Hospitality',
        industry: 'Real Estate & Cafes',
        image: '/images/work-real-estate.jpg',
        summary:
          'Dedicated project microsites and mobile-first cafe websites with one-tap WhatsApp booking and Maps integration.',
        challenge:
          'Visitors needed instant access to floor plans, menus, or table/visit booking on their phones.',
        solution:
          'Built focused microsites with interactive details and one-tap WhatsApp scheduling.',
        deliverables: ['Project Microsite', 'WhatsApp Integration', 'Speed Optimisation'],
      },
    ],
  },
]
