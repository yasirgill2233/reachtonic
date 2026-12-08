export const SITE_CONFIG = {
  name: 'ReachTonic',
  tagline: 'More Reach. Better Results.',
  url: import.meta.env.VITE_SITE_URL || 'https://reachtonic.com',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@reachtonic.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  address: import.meta.env.VITE_OFFICE_ADDRESS || '',
  responseTime: import.meta.env.VITE_RESPONSE_TIME || 'one business day',
  features: {
    showCaseStudies: import.meta.env.VITE_SHOW_CASE_STUDIES === 'true',
    showPhase3: import.meta.env.VITE_SHOW_PHASE_3 === 'true',
  },
};

export const NAVIGATION = {
  services: [
    { label: 'All Services', path: '/services/', desc: 'Integrated growth plans across channels' },
    { label: 'SEO Services', path: '/services/seo/', desc: 'Technical, local & content SEO' },
    { label: 'Meta Ads & PPC', path: '/services/meta-ads-ppc/', desc: 'Qualified enquiries with call & form tracking' },
    { label: 'Social Media Marketing', path: '/services/social-media-marketing/', desc: 'Consistent presence & brand-fit creative' },
    { label: 'Web Design & Development', path: '/services/web-design-development/', desc: 'Fast websites built to rank and convert' },
    { label: 'Content Marketing', path: '/services/content-marketing/', desc: 'Expert-reviewed pages that earn trust' },
    { label: 'Branding & Creative', path: '/services/branding-creative/', desc: 'Clear positioning & visual identity' },
  ],
  industries: [
    { label: 'Real Estate Marketing', path: '/industries/real-estate/', desc: 'Win vendor, landlord & buyer instructions' },
    { label: 'Law Firm Marketing', path: '/industries/law-firms/', desc: 'Practice-area SEO & compliant websites' },
  ],
  markets: [
    {
      country: 'Australia',
      code: 'AU',
      links: [
        { label: 'Real Estate SEO Australia', path: '/australia/real-estate-seo/', phase: 1 },
        { label: 'Law Firm SEO Australia', path: '/australia/law-firm-seo/', phase: 1 },
      ],
    },
    {
      country: 'New Zealand',
      code: 'NZ',
      links: [
        { label: 'Law Firm SEO New Zealand', path: '/new-zealand/law-firm-seo/', phase: 1 },
        { label: 'Real Estate SEO New Zealand', path: '/new-zealand/real-estate-seo/', phase: 2 },
      ],
    },
    {
      country: 'United Kingdom',
      code: 'UK',
      links: [
        { label: 'Estate Agent SEO UK', path: '/uk/estate-agent-seo/', phase: 1 },
        { label: 'Law Firm SEO UK', path: '/uk/law-firm-seo/', phase: 1 },
      ],
    },
    {
      country: 'United States',
      code: 'US',
      links: [
        { label: 'Real Estate SEO USA', path: '/usa/real-estate-seo/', phase: 3 },
        { label: 'Law Firm SEO USA', path: '/usa/law-firm-seo/', phase: 3 },
      ],
    },
    {
      country: 'UAE',
      code: 'AE',
      links: [
        { label: 'Real Estate SEO Dubai', path: '/uae/real-estate-seo-dubai/', phase: 2 },
        { label: 'Digital Marketing Dubai', path: '/uae/digital-marketing-agency-dubai/', phase: 3 },
      ],
    },
    {
      country: 'Pakistan',
      code: 'PK',
      links: [
        { label: 'Real Estate SEO Pakistan', path: '/pakistan/real-estate-seo/', phase: 1 },
        { label: 'Digital Marketing Lahore', path: '/pakistan/digital-marketing-agency-lahore/', phase: 1 },
        { label: 'Law Firm Marketing Pakistan', path: '/pakistan/law-firm-marketing/', phase: 2 },
      ],
    },
  ],
};