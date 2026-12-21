/* All site copy lives here, so it is easy to edit without touching layout or effects.
   Items marked  ph: true  are placeholders for CodersHive to replace with real content. */
window.SITE = {

  stats: [
    { n: 50, pre: '', suf: '+', label: 'Global expansions' },
    { n: 100, pre: '₹', suf: 'Cr+', label: 'Revenue generated for clients' },
    { n: 4, pre: '', suf: 'X', label: 'Average organic growth' },
    { n: 100, pre: '', suf: '%', label: 'Compliance rate' }
  ],

  // size: 'w' = wide card, 't' = tall card
  services: [
    { t: 'Web app development', d: 'Fast, secure web apps and SaaS platforms built with React, Node.js and modern cloud tools.', i: 'code', size: 'w' },
    { t: 'CRM tools', d: 'Custom CRMs that track every lead, deal and customer, wired into your email, WhatsApp and payments.', i: 'crm' },
    { t: 'PMS for hotels and hospitals', d: 'Property and patient management: bookings, rooms, billing, records and reports in one place.', i: 'bed', size: 't' },
    { t: 'Shopify apps and stores', d: 'Custom Shopify apps and high-converting stores with multi-currency and international shipping.', i: 'bag' },
    { t: 'iOS apps', d: 'Polished iPhone and iPad apps, from first design to App Store launch.', i: 'apple' },
    { t: 'Android apps', d: 'Reliable Android apps that run smoothly across devices, shipped to Google Play.', i: 'phone' },
    { t: 'SEO management', d: 'Technical SEO, content and links that put you on the first page and keep you there.', i: 'search', size: 'w' },
    { t: 'Digital marketing', d: 'Localized PPC, social campaigns and branding that turn visitors into customers.', i: 'mega' },
    { t: 'Affiliate marketing', d: 'Affiliate programs with tracking, payouts and partners that sell for you.', i: 'link' },
    { t: 'Global expansion', d: 'Company setup in the US, UK, UAE or Singapore, cross-border payments and compliance.', i: 'globe' },
    { t: 'Help desk & IT support', d: 'Ticketing, remote and on-site troubleshooting, password resets and hardware fixes, with clear SLAs for response and resolution.', i: 'headset', size: 'w' },
    { t: 'Network & hardware management', d: 'Routers, Wi-Fi, VPNs, cabling and device procurement, kept patched and tracked over their full lifecycle.', i: 'router' },
    { t: 'Cloud & communication setups', d: 'Google Workspace or Microsoft 365, VoIP and conferencing, SaaS administration and API integrations.', i: 'cloud' },
    { t: 'Proactive monitoring', d: '24/7 health checks and capacity planning on architecture that scales as your headcount or traffic grows.', i: 'radar' },
    { t: 'Security & compliance', d: 'Firewalls, endpoint protection, MFA enforcement, spam and phishing controls and staff security training, aligned to policy and audit standards.', i: 'shield', size: 't' },
    { t: 'Backup & disaster recovery', d: 'Automated off-site backups, encryption and access controls, with recovery timelines we actually test, not just promise.', i: 'backup' },
    { t: 'IT governance & ownership', d: 'Your business keeps admin rights to domains, DNS, billing, repos and email tenants, with a documented exit and handover process.', i: 'key', size: 'w' },
    { t: 'Transparent reporting', d: 'Plain-English summaries of incidents, patch status, renewals and budget risk, on a schedule you choose.', i: 'report' }
  ],

  // ui: illustrated fallback screen (crm | links | seo | news | menu) used only when img is not set
  // img: a real screenshot of the live product, shown in the browser-frame mockup instead of the illustration
  products: [
    { name: 'redacted', kind: 'URL shortener', ui: 'links', url: 'https://redacted', img: 'assets/previews/redacted.jpg',
      d: 'Cuts long links down to short, trackable ones, with expiry and password protection built in.',
      f: ['Custom expiry from 10 minutes to 30 days', 'Password-protected links', 'Personal link dashboard', 'API access for developers'] },
    { name: 'redacted', kind: 'AI search visibility', ui: 'seo', url: 'https://redacted', img: 'assets/previews/redacted.jpg',
      d: 'Scores how often ChatGPT, Gemini and other AI engines recommend your brand, and closes the gaps.',
      f: ['Visibility score against named competitors', 'Finds the third-party sources AI trusts', 'AI-optimized content, published to WordPress', 'Fix plans ranked by impact and effort'] },
    { name: 'redacted', kind: 'News aggregator', ui: 'news', url: 'https://redacted',
      d: 'Curates and ranks the stories worth your attention from the sources you choose to trust.',
      f: ['Personalized topic feed', 'Source curation and ranking', 'Save and share favorites', 'Daily digest delivery'] },
    { name: 'Codershive Work', kind: 'CRM tool', ui: 'crm', url: 'https://work.codershive.in',
      d: 'Our own CRM: every lead followed from first contact to paid invoice.',
      f: ['Lead pipeline with drag and drop stages', 'Email and WhatsApp follow-ups', 'Team targets and live reports', 'Invoices and payment links'] },
    { name: "redacted Seafood & Takeaway", kind: 'Client website', ui: 'menu', url: 'https://redacted.com', img: 'assets/previews/redacted-seafood.jpg',
      d: 'A takeaway seafood restaurant site built to drive phone orders, with a same-day sourced menu up front.',
      f: ['Daily menu of fresh, made-to-order seafood', 'Click-to-call ordering, no delivery fees', 'Hours, location and reviews up top', 'Fast, mobile-first pages'] }
  ],

  process: [
    { t: 'Discover', d: 'We learn your business, users and goals, and agree on scope, timeline and cost.' },
    { t: 'Design', d: 'Wireframes and clickable designs you can try before a line of code is written.' },
    { t: 'Build', d: 'Weekly sprints with a working demo every week, so you always see progress.' },
    { t: 'Launch', d: 'Testing, security checks and a smooth release to web, App Store or Play Store.' },
    { t: 'Grow', d: 'SEO, marketing and ongoing support to bring users in and keep the product sharp.' }
  ],

  work: [
    { t: 'D2C brand expansion to the US market', tag: 'Global expansion', d: 'Delaware incorporation, Stripe payments and a localized marketing plan for an Indian D2C brand.',
      m: [['200%', 'revenue growth'], ['50K+', 'US customers'], ['3 months', 'to launch']] },
    { t: 'Project name', tag: 'CRM tool', ph: true, d: 'Add a real CRM project here: the client type, what you built and the result.', m: [['00%', 'result one'], ['00', 'result two']] },
    { t: 'Project name', tag: 'Hotel PMS', ph: true, d: 'Add a real PMS project here: the property, what you built and the result.', m: [['00%', 'result one'], ['00', 'result two']] },
    { t: 'Project name', tag: 'Shopify app', ph: true, d: 'Add a real Shopify project here: the store, what you built and the result.', m: [['00%', 'result one'], ['00', 'result two']] }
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

  // Client logo slots: replace label with a client name or swap the slot for an <img>.
  logos: ['Client logo', 'Client logo', 'Client logo', 'Client logo', 'Client logo', 'Client logo'],

  team: [
    { n: 'Full name', r: 'CEO and Founder', ph: true, b: 'One line on background and what they lead.' },
    { n: 'Full name', r: 'Co-founder', ph: true, b: 'One line on background and what they lead.' },
    { n: 'Full name', r: 'Co-founder', ph: true, b: 'One line on background and what they lead.' },
    { n: 'Full name', r: 'Head of Engineering', ph: true, b: 'One line on background and what they lead.' }
  ]
};
