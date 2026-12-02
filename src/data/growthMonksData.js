export const BRAND_INFO = {
  name: 'The Growth Monks',
  shortName: 'Growth Monks',
  tagline: 'Performance-led digital marketing agency in Virar serving Mumbai & India.',
  phone: '+91 75060 27927',
  phoneHref: 'tel:+917506027927',
  whatsappHref:
    'https://wa.me/917506027927?text=Hi%20The%20Growth%20Monks%2C%20I%20would%20like%20a%20free%20growth%20audit.',
  email: 'sales@thegrowthmonks.in',
  emailHref: 'mailto:sales@thegrowthmonks.in',
  address: 'Office No. 210, Padmibai Tower, Near Virar Subway, Manvelpada Rd., Virar East, 401305',
  trustedClients: ['Atul', 'IG Chem', 'DPCL', 'NIFD Panvel', 'Sparsha Ayurveda'],
}

export const SERVICES = [
  {
    id: 'seo',
    slug: '/services/seo-services/',
    number: '01',
    title: 'SEO Services',
    shortPromise: 'Get found when buyers search. Local and national SEO that puts your business on page one of Google.',
    h1: 'SEO Services That Put Your Business on Page One',
    story:
      'Search engines are not a black box, they are a shop window. If you are not on page one, your competitor is standing in yours. We fix the technical faults that hold your site back, write pages people want to read, and build the local signals that make Google trust you.',
    included: [
      'Keyword research by buyer intent & technical SEO fixes',
      'On-page optimisation & Google Business Profile setup',
      'Local citations in Vasai, Virar, Nalasopara, Naigaon & Mumbai',
      'B2B SEO for product and industry purchase enquiries',
    ],
    faq: {
      q: 'How long does SEO take?',
      a: 'Most sites see movement in 3 to 6 months, and the gains compound after that. We commit to a plan, a timeline and monthly reporting.',
    },
  },
  {
    id: 'ppc',
    slug: '/services/performance-marketing-ppc/',
    number: '02',
    title: 'Google & Meta Ads',
    shortPromise: 'Ads built around cost per lead, not clicks. We test, trim waste and scale what converts.',
    h1: 'Google and Meta Ads That Earn Back Every Rupee',
    story:
      'Pay-per-click can drain a budget fast when nobody is watching the numbers. We build campaigns around cost per lead, test headlines and audiences weekly, and cut waste before it grows.',
    included: [
      'Search, Display, YouTube & Performance Max campaigns',
      'Facebook & Instagram lead ads with dedicated landing pages',
      'Conversion, WhatsApp and call tracking + retargeting',
      'Weekly optimisation & plain-English monthly lead reports',
    ],
    faq: {
      q: 'Who owns the ad accounts?',
      a: 'You do, always. We recommend an initial test budget after reviewing your market so you collect actionable data within 2 to 4 weeks.',
    },
  },
  {
    id: 'social',
    slug: '/services/social-media-marketing/',
    number: '03',
    title: 'Social Media Marketing',
    shortPromise: 'Content your customers actually stop for, then reply to.',
    h1: 'Social Media Marketing That Gets Replies, Not Just Reactions',
    story:
      'Pretty posts do not pay the bills. We plan content around what your buyers ask, show your work in formats people watch, and answer comments and messages fast, because that is where sales happen.',
    included: [
      'Content calendar, custom designs, reels & short video',
      'Caption writing & fast community replies',
      'ASCI-compliant creator & influencer collaborations',
      'Targeted paid boosts & monthly performance insights',
    ],
    faq: {
      q: 'Which platforms should I use?',
      a: 'Wherever your buyers already spend time — usually Instagram and Facebook for consumer brands, and LinkedIn for B2B.',
    },
  },
  {
    id: 'web',
    slug: '/services/website-design-development/',
    number: '04',
    title: 'Website Design & Dev',
    shortPromise: 'Fast, mobile-first sites built to turn visitors into enquiries.',
    h1: 'Websites Built to Convert, Not Just to Look Good',
    story:
      'A website that loads slowly, reads badly on a phone and hides the contact button is a locked shop. We design clear pages, build them fast and set them up for search from day one.',
    included: [
      'Business sites, ecommerce stores & high-converting landing pages',
      'Custom React builds, WordPress & mobile/web apps',
      'Core Web Vitals speed optimisation & SEO-ready architecture',
      'Analytics, call, form and WhatsApp click tracking',
    ],
    faq: {
      q: 'How long does a website take?',
      a: 'A standard business site takes 3 to 5 weeks. Every page is tested for mobile usability and Core Web Vitals before launch.',
    },
  },
  {
    id: 'branding',
    slug: '/services/branding-design/',
    number: '05',
    title: 'Branding & Design',
    shortPromise: 'Logos, packaging and brand kits that look like a company worth trusting.',
    h1: 'A Brand That Looks Like the Business You Are Building',
    story:
      'Your brand is the first thing a customer judges. We shape a name, a look and a voice that feel consistent on your shopfront, packaging, website and social pages.',
    included: [
      'Logo design & complete brand guidelines',
      'Product packaging, brochures & industrial catalogues',
      'Social media templates & signage artwork',
      'Full editable source files delivered on completion',
    ],
    faq: {
      q: 'Do I get the source files?',
      a: 'Yes, all print-ready and editable source files are handed over on final payment.',
    },
  },
  {
    id: 'video',
    slug: '/services/video-production/',
    number: '06',
    title: 'Video Production',
    shortPromise: 'Reels, ad films and corporate videos that tell your story in 30 seconds.',
    h1: 'Videos That Stop the Scroll and Start the Conversation',
    story:
      'Video is the most watched format online, and the most wasted when it has no point. We write the story first, shoot with purpose and cut versions for Instagram, YouTube, WhatsApp and your website.',
    included: [
      'Scripting, on-site shoots, editing & motion graphics',
      'Product & factory floor videos for B2B manufacturers',
      'Client testimonials, ad creatives & burned-in subtitles',
      'Multi-aspect cuts for Reels, YouTube & WhatsApp',
    ],
    faq: {
      q: 'Can you shoot at my premises?',
      a: 'Yes — we shoot directly at your office, factory, clinic, showroom or project site.',
    },
  },
  {
    id: 'content',
    slug: '/services/content-marketing/',
    number: '07',
    title: 'Content Marketing',
    shortPromise: 'Articles and pages that bring in search traffic and buyer enquiries every month.',
    h1: 'Content That Works While You Sleep',
    story:
      'One good article can bring in buyers for years. We plan topics from real search demand, write for people first and search engines second, and link every piece to a service page so readers become enquiries.',
    included: [
      'Search-led content strategy & editorial calendar',
      'SEO blog posts, service & location landing pages',
      'B2B case studies, email newsletters & LinkedIn articles',
      'Quarterly content refreshes to hold page-one rankings',
    ],
    faq: {
      q: 'Why invest in content alongside ads?',
      a: 'Ads stop the day you pause spend; search-focused content compounds month after month and lowers your blended cost per lead.',
    },
  },
]

export const REASONS = [
  {
    num: '01',
    title: 'Leads first',
    body: 'We report enquiries and cost per lead every month, in plain language — never vanity likes.',
  },
  {
    num: '02',
    title: 'Local roots, wider reach',
    body: 'Our office is in Virar East, and we know how Vasai-Virar, Mumbai and the MMR buy.',
  },
  {
    num: '03',
    title: 'One team, every channel',
    body: 'SEO, ads, social, design and development under one roof, so nothing falls between vendors.',
  },
  {
    num: '04',
    title: 'No jargon, no lock-in',
    body: 'You get a clear plan, a clear price and a clear exit — we earn your renewal every month.',
  },
  {
    num: '05',
    title: 'Built for SME budgets',
    body: 'We start where the return is highest and expand only when the numbers justify it.',
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Goal',
    headline: 'Define the number that matters',
    detail: 'Whether qualified B2B enquiries, WhatsApp leads, site visits, orders or clinic footfall — we lock the exact target before spending a rupee.',
  },
  {
    step: '02',
    title: 'Analysis',
    headline: 'Audit market, audience & rivals',
    detail: 'We examine your current website, Google Business Profile, ad account waste, and what local & national competitors are ranking for.',
  },
  {
    step: '03',
    title: 'Strategy',
    headline: 'Pick the fastest payback channels',
    detail: 'Need calls this month? Start with Google Ads. Want steady compounding leads? Layer SEO and conversion-focused landing pages.',
  },
  {
    step: '04',
    title: 'Execution',
    headline: 'Launch & track from day one',
    detail: 'Campaigns, high-speed pages, creatives and local citations go live with full call, form and WhatsApp event tracking.',
  },
  {
    step: '05',
    title: 'Repeat',
    headline: 'Cut waste, double down on winners',
    detail: 'We review numbers monthly in plain English, pause underperforming ads and scale the channels lowering your cost per lead.',
  },
]

export const INDUSTRIES = [
  {
    id: 'manufacturing',
    name: 'Manufacturing & Chemical',
    slug: '/industries/manufacturing-chemical/',
    h1: 'B2B Lead Generation for Manufacturers and Chemical Suppliers',
    pain: 'Buyers search by product and spec, and the sales team chases cold leads.',
    fix: 'Product-page SEO, LinkedIn and Google Ads for buyer keywords, digital catalogue & factory video content, and enquiry tracking across India and export markets.',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    slug: '/industries/real-estate/',
    h1: 'Digital Marketing That Fills Site Visits for Builders and Brokers',
    pain: 'Leads are plenty, but few qualified buyers actually turn up for site visits.',
    fix: 'Pin-code targeted Google & Meta ads, automated WhatsApp follow-up, walkthrough project videos, and lead-quality filters.',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Wellness',
    slug: '/industries/healthcare-wellness/',
    h1: 'Digital Marketing for Clinics, Hospitals and Ayurveda Brands',
    pain: 'Patients trust verified reviews and doctors, not generic promotional ads.',
    fix: 'Google Business Profile dominance, structured patient review systems, doctor-led educational reels, and appointment-booking campaigns.',
  },
  {
    id: 'education',
    name: 'Education',
    slug: '/industries/education/',
    h1: 'Admissions Marketing for Schools, Colleges and Coaching Institutes',
    pain: 'Admissions are seasonal and parents compare multiple nearby options.',
    fix: 'Seasonal admission ad calendars, counsellor-ready landing pages, student outcome proof, and rapid enquiry follow-up.',
  },
]

export const LOCATIONS = [
  {
    id: 'vasai-virar',
    label: 'Vasai-Virar',
    slug: '/digital-marketing-agency-vasai-virar/',
    h1: 'The Digital Marketing Agency Vasai-Virar Businesses Call First',
    summary:
      'From our Virar East office near Virar Subway, we help shops, clinics, institutes, builders and industrial units across Virar, Vasai Road, Nalasopara, Naigaon, Bolinj and Palghar turn local searches into walk-ins and calls.',
    highlights: [
      'Google Maps & "near me" pack dominance across Vasai-Virar pin codes',
      'Click-to-WhatsApp ads & catalogues that capture after-hours enquiries',
      'B2B lead generation for the Vasai-Virar & Tarapur MIDC industrial belt',
    ],
  },
  {
    id: 'mumbai',
    label: 'Mumbai & MMR',
    slug: '/digital-marketing-agency-mumbai/',
    h1: 'Digital Marketing in Mumbai, Without the Mumbai Agency Price Tag',
    summary:
      'A lean Western-line team treating small and mid-size budgets like big ones. Senior strategists on your account, fast turnaround, and in-person meetings across Borivali, Andheri, Vashi or by video.',
    highlights: [
      'Focused senior teams — never handed off to junior interns',
      'Transparent pricing with zero long-term lock-in contracts',
      'Built for Mumbai SMEs, clinics, exporters, real estate & D2C brands',
    ],
  },
  {
    id: 'india',
    label: 'All of India',
    slug: '/digital-marketing-agency-india/',
    h1: 'A Digital Marketing Agency for Businesses Across India',
    summary:
      'Remote-first execution built on shared live dashboards, weekly check-ins and direct WhatsApp approvals. Serving manufacturers, exporters, D2C brands and multi-city institutes nationwide.',
    highlights: [
      '45-minute discovery call & written roadmap within 5 working days',
      'Live shared dashboard tracking spend, leads and cost per lead',
      'City, state or pin-code targeted campaigns anywhere you sell',
    ],
  },
]

export const CASE_STUDIES = [
  {
    id: 'b2b-chem',
    client: 'Industrial & Chemical B2B',
    industry: 'Manufacturing & Chemical',
    metric: 'Qualified RFQs',
    summary:
      'Restructured product-spec pages for buyer-intent search and paired them with targeted Google Search campaigns across India and export buyers.',
    tags: ['B2B SEO', 'Google Search', 'Enquiry Tracking'],
  },
  {
    id: 'ayurveda',
    client: 'Wellness & Ayurveda',
    industry: 'Healthcare & Wellness',
    metric: 'Direct Appointments',
    summary:
      'Rebuilt Google Business Profile signals, launched doctor-led short-form video, and streamlined WhatsApp consultation booking.',
    tags: ['Local SEO', 'Reels', 'WhatsApp Funnel'],
  },
  {
    id: 'institute',
    client: 'Design & Coaching Institute',
    industry: 'Education',
    metric: 'Admission Leads',
    summary:
      'Built fast mobile-first counsellor landing pages with Meta Lead Ads and pin-code targeting across the Western suburbs and Vasai-Virar.',
    tags: ['Meta Lead Ads', 'Landing Pages', 'CRO'],
  },
]

export const FAQS = [
  {
    q: 'Which is the best digital marketing agency in Vasai-Virar?',
    a: 'The best fit is the one that reports leads, not likes. The Growth Monks is based in Virar East and works on SEO, ads, social media and websites for local and national businesses. Book a free audit and judge us on the plan we show you.',
  },
  {
    q: 'How much does digital marketing cost for a small business?',
    a: 'It depends on the channels and goals. Most small businesses start with one or two channels, such as local SEO and Google Ads, and add more as results come in.',
  },
  {
    q: 'How long before I see results?',
    a: 'Paid ads can bring enquiries within the first weeks. SEO usually takes three to six months to build steady traffic. We set expected timelines in writing at the start.',
  },
  {
    q: 'Do you work with businesses outside Vasai-Virar?',
    a: 'Yes. We work with clients in Mumbai and across India, with calls, shared dashboards and WhatsApp updates.',
  },
  {
    q: 'What do I get in the free audit?',
    a: 'A review of your website, Google Business Profile, ads and social pages, plus the three fastest changes that would bring you more enquiries.',
  },
  {
    q: 'Who owns the ad accounts, website and content?',
    a: 'You do — 100%. All ad accounts, domains, source files and analytics properties stay in your name.',
  },
]
