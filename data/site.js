/* All site copy lives here, so it is easy to edit without touching components. */
export const SITE = {

  contact: {
    email: 'hello@codershive.in',
    phone: '+91 82792 87761',
    phoneHref: '+918279287761',
    hours: 'Mon to Fri 9 AM to 6 PM · Sat 10 AM to 2 PM',
    city: 'Jaipur, India',
    address: 'Fourth Floor, Dalda Factory Rd (above Kotak Mahindra Bank, opposite the Indian Oil Petrol Pump), Mahaveer Nagar 2, Maharani Farm, Gayatri Nagar B, Durgapura, Jaipur, Rajasthan 302018'
  },

  // Home page narrative. `k` is the marker shown on the timeline rail.
  story: [
    { k: 'Where it started', t: 'A room, a laptop, and a city nobody was watching.',
      d: 'CodersHive began in a small town in Rajasthan — one laptop, one room, and client work taken on at night. No office, no funding, no network. Just the habit of shipping something that worked by morning.' },
    { k: 'Learning in public', t: 'Every project taught us what the last one got wrong.',
      d: 'Early builds were small: a store here, a booking system there. We kept the ones that held up under real users and threw out the patterns that did not. That is where our process came from — not a textbook, but the cost of fixing our own mistakes.' },
    { k: 'Going wider', t: 'From local businesses to companies on four continents.',
      d: 'Word moved faster than we did. Indian founders asked us to set them up in the US, the UK, the UAE and Singapore — incorporation, payments, compliance and the software to run it. A studio from Rajasthan became the team behind global launches.' },
    { k: 'Where we are now', t: 'Still building. Still answering our own support tickets.',
      d: 'We are a small senior team in Jaipur, running our own products alongside client work. Same rule as the first week: build the thing that actually solves the problem, and stay on it after launch.' }
  ],

  // Careers / hiring
  roles: [
    { t: 'Full-stack developer intern', type: 'Internship · 6 months', loc: 'Jaipur, on-site',
      d: 'Work on real client builds in React and Node.js from week one, with a senior developer reviewing everything you ship.',
      req: ['Comfortable with JavaScript and Git', 'Built at least one project end to end', 'Available full time for six months'] },
    { t: 'Digital marketing intern', type: 'Internship · 6 months', loc: 'Jaipur, on-site',
      d: 'Run live SEO and paid campaigns for real budgets, and report on what moved and what did not.',
      req: ['Clear written English', 'Curious about search and analytics', 'Available full time for six months'] },
    { t: 'HR and back-office intern', type: 'Internship · 6 months', loc: 'Jaipur, on-site',
      d: 'Hiring, onboarding, vendor coordination and the operational work that keeps a studio running.',
      req: ['Organised and reliable with follow-ups', 'Comfortable with spreadsheets and documents', 'Available full time for six months'] }
  ],

  stats: [
    { n: 50, pre: '', suf: '+', label: 'Global expansions' },
    { n: 100, pre: '₹', suf: 'Cr+', label: 'Revenue generated for clients' },
    { n: 4, pre: '', suf: 'X', label: 'Average organic growth' },
    { n: 100, pre: '', suf: '%', label: 'Compliance rate' }
  ],

  // The three chapters the services page is split into, so 18 cards never land at once.
  serviceGroups: [
    { id: 'build', t: 'Build', h: 'Software we design and ship for you.',
      d: 'Web apps, internal tools and mobile apps, taken from a blank page to something your customers use every day.' },
    { id: 'grow', t: 'Grow', h: 'Getting the right people to find it.',
      d: 'Search, paid campaigns, partners and new markets — the work that turns a finished product into a growing one.' },
    { id: 'manage', t: 'Manage', h: 'Keeping it running once it is live.',
      d: 'Day-to-day IT, security and recovery, so the thing you launched stays online, patched and accounted for.' }
  ],

  // size: 'w' = wide card, 't' = tall card. visual: a concrete mini-mockup (see ServiceVisuals.jsx). photo: a real image shown instead of the CSS mockup.
  // g: which serviceGroup the card belongs to.
  services: [
    { g: 'build', t: 'Web app development', d: 'Fast, secure web apps and SaaS platforms built with React, Node.js and modern cloud tools.', i: 'code', size: 'w', visual: 'web', photo: '/assets/photos/web-dev.jpg' },
    { g: 'build', t: 'CRM tools', d: 'Custom CRMs that track every lead and deal, wired into email, WhatsApp and payments.', i: 'crm', visual: 'crm', photo: '/assets/photos/crm.jpg' },
    { g: 'build', t: 'PMS for hotels and hospitals', d: 'Bookings, rooms, billing, records and reports for hotels and hospitals, in one place.', i: 'bed', size: 't', visual: 'pms' },
    { g: 'build', t: 'Shopify apps and stores', d: 'Custom Shopify apps and stores with multi-currency and international shipping.', i: 'bag', visual: 'shopify', photo: '/assets/photos/shopify.jpg' },
    { g: 'build', t: 'iOS apps', d: 'Polished iPhone and iPad apps, from first design to App Store launch.', i: 'apple', visual: 'ios', photo: '/assets/photos/ios.jpg' },
    { g: 'build', t: 'Android apps', d: 'Reliable Android apps that run smoothly across devices, shipped to Google Play.', i: 'phone', visual: 'android', photo: '/assets/photos/android.jpg' },
    { g: 'grow', t: 'SEO management', d: 'Technical SEO, content and links that put you on the first page and keep you there.', i: 'search', size: 'w', visual: 'seo', photo: '/assets/photos/seo.jpg' },
    { g: 'grow', t: 'Digital marketing', d: 'Localized PPC, social campaigns and branding that turn visitors into customers.', i: 'mega', visual: 'ads' },
    { g: 'grow', t: 'Affiliate marketing', d: 'Affiliate programs with tracking, payouts and partners that sell for you.', i: 'link' },
    { g: 'grow', t: 'Product photography', d: 'Studio photos of your products — shot, edited and ready for your store and your ads.', i: 'camera', photo: '/assets/photos/service-photostudio.jpg' },
    { g: 'grow', t: 'Selling on marketplaces', d: 'Your products listed and selling on marketplaces like Etsy and Amazon, managed for you.', i: 'store', photo: '/assets/photos/service-parcels.jpg' },
    { g: 'grow', t: 'Growth research', d: 'We study your market and your competitors, and give you a clear plan for what to do next.', i: 'chart', photo: '/assets/photos/service-research.jpg' },
    { g: 'grow', t: 'Global expansion', d: 'Company setup in the US, UK, UAE or Singapore, cross-border payments and compliance.', i: 'globe' },
    { g: 'manage', t: 'Help desk & IT support', d: 'Ticketing, remote and on-site troubleshooting, password resets and hardware fixes, with clear SLAs for response and resolution.', i: 'headset', size: 'w', visual: 'helpdesk' },
    { g: 'manage', t: 'Network & hardware management', d: 'Routers, Wi-Fi, VPNs, cabling and devices, kept patched across their full lifecycle.', i: 'router' },
    { g: 'manage', t: 'Cloud & communication setups', d: 'Google Workspace or Microsoft 365, VoIP, SaaS admin and API integrations.', i: 'cloud' },
    { g: 'manage', t: 'Proactive monitoring', d: '24/7 health checks and capacity planning as your traffic grows.', i: 'radar' },
    { g: 'manage', t: 'Security & compliance', d: 'Firewalls, endpoint protection, MFA, phishing controls and staff security training.', i: 'shield', size: 't', visual: 'security' },
    { g: 'manage', t: 'Backup & disaster recovery', d: 'Automated off-site backups with encryption, and recovery timelines we actually test.', i: 'backup' },
    { g: 'manage', t: 'IT governance & ownership', d: 'Your business keeps admin rights to domains, DNS, billing, repos and email tenants, with a documented exit and handover process.', i: 'key', size: 'w' },
    { g: 'manage', t: 'Transparent reporting', d: 'Plain-English summaries of incidents, patch status, renewals and budget risk.', i: 'report' }
  ],

  // ui: illustrated fallback screen (crm | links | seo | news | menu) used only when img is not set
  // img: a real screenshot of the live product, shown in the browser-frame mockup instead of the illustration
  products: [
    { name: 'Link shortening platform', kind: 'URL shortener', ui: 'links',
      d: 'Cuts long links down to short, trackable ones, with expiry and password protection built in. In production; name withheld for confidentiality.',
      f: ['Custom expiry from 10 minutes to 30 days', 'Password-protected links', 'Personal link dashboard', 'API access for developers'] },
    { name: 'AI search visibility platform', kind: 'AI search', ui: 'seo',
      d: 'Scores how often ChatGPT, Gemini and other AI engines recommend a brand, and closes the gaps. In production; name withheld for confidentiality.',
      f: ['Visibility score against named competitors', 'Finds the third-party sources AI trusts', 'AI-optimized content, published to WordPress', 'Fix plans ranked by impact and effort'] },
    { name: 'News aggregation platform', kind: 'News aggregator', ui: 'news',
      d: 'Curates and ranks the stories worth your attention from the sources you choose to trust. Name withheld for confidentiality.',
      f: ['Personalized topic feed', 'Source curation and ranking', 'Save and share favorites', 'Daily digest delivery'] },
    { name: 'CRM platform', kind: 'CRM tool', ui: 'crm',
      d: 'Our own CRM: every lead followed from first contact to paid invoice. Name withheld for confidentiality.',
      f: ['Lead pipeline with drag and drop stages', 'Email and WhatsApp follow-ups', 'Team targets and live reports', 'Invoices and payment links'] },
    { name: 'Salty’s Seafood website', kind: 'Our hospitality brand', ui: 'menu',
      url: 'https://saltysseafood.com/', img: '/assets/previews/saltys.jpg',
      d: 'The site for Salty’s Seafood, our own takeaway brand — built to drive phone orders, with a same-day sourced menu up front.',
      f: ['Daily menu of fresh, made-to-order seafood', 'Click-to-call ordering, no delivery fees', 'Hours, location and reviews up top', 'Fast, mobile-first pages'] }
  ],

  process: [
    { t: 'Discover', d: 'We learn your business, users and goals, and agree on scope, timeline and cost.', photo: '/assets/photos/process-discover.jpg' },
    { t: 'Design', d: 'Wireframes and clickable designs you can try before a line of code is written.', photo: '/assets/photos/process-design.jpg' },
    { t: 'Build', d: 'Weekly sprints with a working demo every week, so you always see progress.', photo: '/assets/photos/process-build.jpg' },
    { t: 'Launch', d: 'Testing, security checks and a smooth release to web, App Store or Play Store.', photo: '/assets/photos/process-launch.jpg' },
    { t: 'Grow', d: 'SEO, marketing and ongoing support to bring users in and keep the product sharp.', viz: 'grow' }
  ],

  // /grow — the page for small product sellers (jewellery, handmade, clothing).
  // Simple English on purpose: short lines, no tech words, no invented numbers.
  grow: {
    whatsapp: {
      number: '918279287761',
      message: 'Hi CodersHive! I make products by hand and want to sell online. Can I show you my product?'
    },
    cards: [
      { i: 'camera', t: 'Photo studio', d: 'Real product photos that make people want to buy.' },
      { i: 'store', t: 'Store development', d: 'An online store with easy payment.' },
      { i: 'search', t: 'SEO', d: 'Help people find you on Google.' },
      { i: 'mega', t: 'Ads and marketing', d: 'Show your products to the right buyers.' },
      { i: 'bag', t: 'More platforms', d: 'Sell on places like Etsy and Amazon too.' },
      { i: 'chart', t: 'Growth research', d: 'Study your market and choose what to do next.' }
    ],
    steps: [
      { t: 'Shoot', d: 'We photograph your products so they look their best.' },
      { t: 'Build', d: 'We build your online store and set up payment.' },
      { t: 'Launch', d: 'Your store goes live and starts taking orders.' },
      { t: 'Grow', d: 'We bring buyers to you through Google and ads.' },
      { t: 'Go global', d: 'We take your products to buyers in other countries.', href: '/global' }
    ],
    faq: [
      { q: 'Do I need tech knowledge?',
        a: 'No. You make the product. We handle everything online and explain it in plain words.' },
      { q: 'Who owns the store?',
        a: 'You do. The store, the name and every photo belong to you, always.' },
      { q: 'What do you need from me?',
        a: 'Your products, a little of your time, and the story behind what you make. We do the rest.' },
      { q: 'Can you sell my products abroad?',
        a: 'Yes. We set up selling to other countries, step by step.', link: ['/global', 'See how on our Go global page'] }
    ]
  },

  work: [
    { t: 'A village workshop selling to the world', tag: 'Offline to global', d: 'Handcrafted pooja products made by 38 village women artisans. They focus on quality and manufacturing; we run the store, brand, payments, logistics and the push into international markets. Brand name withheld for client privacy.',
      m: [['38', 'women artisans'], ['100%', 'of sales run by us'], ['Global', 'markets on the roadmap']], photo: '/assets/photos/process-discover.jpg' },
    { t: 'D2C brand expansion to the US market', tag: 'Global expansion', d: 'Delaware incorporation, Stripe payments and a localized marketing plan for an Indian D2C brand.',
      m: [['200%', 'revenue growth'], ['50K+', 'US customers'], ['3 months', 'to launch']] },
    { t: 'Salty’s Seafood website', tag: 'Our hospitality brand', d: 'Ordering site for Salty’s Seafood, our own takeaway brand — live menu, call-to-order flow and an identity built from scratch.', m: [['Live', 'and taking orders'], ['1 team', 'design to launch']], photo: '/assets/photos/work-seafood.jpg' }
  ],

  markets: [
    { c: 'United States', code: 'US', f: ['Delaware LLC', 'Stripe Atlas', 'US bank account'] },
    { c: 'United Kingdom', code: 'UK', f: ['UK Ltd company', 'UK bank account', 'VAT registration'] },
    { c: 'United Arab Emirates', code: 'AE', f: ['Free Zone setup', 'UAE bank account', 'Trade license'] },
    { c: 'Singapore', code: 'SG', f: ['Pte Ltd company', 'SG bank account', 'GST registration'] }
  ],

  pillars: [
    { t: 'International incorporation', d: 'Register in the US, UK, UAE or Singapore with Stripe Atlas, Firstbase or Sleek.' },
    { t: 'Cross-border payments', d: 'Xflow, Razorpay International and Airwallex set up, with FIRC compliance.' },
    { t: 'Global infrastructure', d: 'Shopify or Webflow stores with multi-currency, Global-e and international logistics.' },
    { t: 'International marketing', d: 'Global SEO, localized PPC campaigns and cultural branding.' }
  ],

  partners: ['Stripe', 'Stripe Atlas', 'Xflow', 'Razorpay', 'Airwallex', 'Shopify', 'Webflow', 'Global-e', 'Firstbase', 'Sleek'],

  stack: ['React', 'Node.js', 'TypeScript', 'JavaScript', 'Shopify', 'Webflow', 'Cloud hosting', 'Stripe', 'Razorpay', 'Meta Ads', 'Google Ads', 'SEO tools', 'Google Workspace', 'Microsoft 365', 'Firewalls & EDR', 'Automated backups'],

  // lead: true renders centred on the top row, the rest sit below it.
  // img: drop a headshot in /public/assets/team/ and point here; falls back to initials.
  team: [
    { n: 'Aakash Sharma', r: 'Founder and CEO', lead: true, img: '/assets/team/aakash.png', b: 'Started CodersHive from one room in Rajasthan. Leads strategy and client delivery — the first call and the final sign-off.' },
    { n: 'Harsh Harchandani', r: 'Co-founder', img: '/assets/team/harsh.png', b: 'Leads engineering — architecture, code reviews and the weekly demo that keeps every build honest.' },
    { n: 'Kiran Varma', r: 'Co-founder', img: '/assets/team/kiran.png', b: 'Leads growth and operations — SEO, campaigns and the global expansions that take clients abroad.' }
  ],

  // Team journal — real moments from /public/assets/gall. Add more photos
  // there and new entries here whenever something happens.
  moments: [
    { img: '/assets/gall/hive-01.jpg', k: 'JAIPUR / MIDNIGHT', t: 'Flat tire at midnight. Fixed it ourselves, obviously.' },
    { img: '/assets/gall/hive-08.jpg', k: 'THE DESK / BUILD HOURS', t: 'Heads down, editor open, chai going cold.' },
    { img: '/assets/gall/hive-13.jpg', k: 'ON THE ROAD / TEAM', t: 'The hive travels together.' },
    { img: '/assets/gall/hive-19.jpg', k: 'OFFICE CAT / QA DEPT', t: 'Chief morale officer, on patrol.' }
  ]
};
