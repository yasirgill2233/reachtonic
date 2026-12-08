import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckSquare } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import SampleReportMockup from '../components/sections/SampleReportMockup';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ColoredIconBadge,
  ReachReveal,
  ReachCard,
} from '../components/common/MotionIcons';
import { SITE_CONFIG } from '../data/siteConfig';
import HeroSection from '../components/sections/HeroSection';
import { FocusMarqueeStrip } from '../components/sections/FocusMarqueeStrip';

const FOCUS_CHIPS = [
  { label: 'Real Estate', to: '/industries/real-estate/', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-600 hover:text-white' },
  { label: 'Boutique Law Firms', to: '/industries/law-firms/', badge: 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-600 hover:text-white' },
  { label: 'Australia', to: '/australia/real-estate-seo/', badge: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-600 hover:text-white' },
  { label: 'New Zealand', to: '/new-zealand/law-firm-seo/', badge: 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-600 hover:text-white' },
  { label: 'United Kingdom', to: '/uk/estate-agent-seo/', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-600 hover:text-white' },
  { label: 'United States', to: SITE_CONFIG.features.showPhase3 ? '/usa/real-estate-seo/' : null, badge: 'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-600 hover:text-white' },
  { label: 'UAE', to: '/uae/real-estate-seo-dubai/', badge: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-500 hover:text-white' },
  { label: 'Pakistan', to: '/pakistan/real-estate-seo/', badge: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-500 hover:text-white' },
];

const SERVICES_GRID = [
  {
    title: 'SEO Services',
    iconKey: 'seo',
    theme: 'teal',
    image: '/seo.jpg',
    outcome: 'Be found when the right clients search.',
    desc: 'Technical, local and content SEO planned around enquiries rather than vanity rankings.',
    included: 'Crawl & speed audit, intent mapping, on-page & local SEO, monthly reporting.',
    to: '/services/seo/',
  },
  {
    title: 'Meta Ads and PPC',
    iconKey: 'meta-ads-ppc',
    theme: 'amber',
    image: '/meta-ads.jpg',
    outcome: 'Turn search demand into qualified enquiries.',
    desc: 'Paid search campaigns with call, form and WhatsApp tracking tied to real leads.',
    included: 'Campaign structure, ad copy & extensions, conversion tracking, search-term hygiene.',
    to: '/services/meta-ads-ppc/',
  },
  {
    title: 'Social Media Marketing',
    iconKey: 'social-media-marketing',
    theme: 'rose',
    image: '/social-media-marketing.jpg',
    outcome: 'Stay visible with a consistent presence.',
    desc: 'Brand-aligned content and publishing rhythm that supports trust between searches.',
    included: 'Content calendar, post & carousel creative, short video direction, monthly review.',
    to: '/services/social-media-marketing/',
  },
  {
    title: 'Web Design and Development',
    iconKey: 'web-design-development',
    theme: 'blue',
    image: '/pexels-pixabay-39559.jpg',
    outcome: 'WordPress websites designed to convert.',
    desc: 'Built from search intent and technical SEO foundations so pages load fast and rank.',
    included: 'UX/UI design, WordPress build, Core Web Vitals & schema setup, full ownership.',
    to: '/services/web-design-development/',
  },
  {
    title: 'Content Marketing',
    iconKey: 'content-marketing',
    theme: 'emerald',
    image: '/content-creating.jpg',
    outcome: 'Expert-reviewed articles and pages.',
    desc: 'Search-led guides and pages that answer buyer questions and earn credibility.',
    included: 'Topic mapping, structured briefs, human editing & expert review, publishing.',
    to: '/services/content-marketing/',
  },
  {
    title: 'Branding and Creative',
    iconKey: 'branding-creative',
    theme: 'violet',
    image: '/branding.jpg',
    outcome: 'A clear identity that makes marketing work harder.',
    desc: 'Cohesive positioning, visual systems and templates built to perform on screen.',
    included: 'Brand positioning, identity system, guidelines & templates, usage handover.',
    to: '/services/branding-creative/',
  },
];

const WHY_ITEMS = [
  {
    num: '01',
    title: 'Niche-first',
    desc: 'We learn your sector’s language, buyers and rules before we write a word.',
    badgeClass: 'bg-teal-100 text-teal-700',
  },
  {
    num: '02',
    title: 'SEO-ready builds',
    desc: 'We build WordPress sites ourselves, so technical SEO is part of the build, not a later fix.',
    badgeClass: 'bg-blue-100 text-blue-700',
  },
  {
    num: '03',
    title: 'Honest forecasting',
    desc: 'We do not guarantee rankings. We set realistic goals and show what moved.',
    badgeClass: 'bg-amber-100 text-amber-700',
  },
  {
    num: '04',
    title: 'Plain-English reporting',
    desc: 'You see enquiries, sources and priorities, not a wall of metrics.',
    badgeClass: 'bg-violet-100 text-violet-700',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Review',
    desc: 'We look at your site, search visibility and enquiry flow, and agree what success means.',
    pillClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'We build a prioritised plan with scope, sequence and measurement.',
    pillClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    step: '03',
    title: 'Build',
    desc: 'We launch the pages, campaigns and creative in order of impact.',
    pillClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    step: '04',
    title: 'Improve',
    desc: 'We report monthly in plain English and adjust based on what the data shows.',
    pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

const MARKETS_LIST = [
  {
    country: 'Australia',
    accent: 'border-l-teal-500',
    note: 'Suburb appraisals, vendor intent and state-aware real estate & legal SEO.',
    links: [
      { label: 'Real Estate SEO', to: '/australia/real-estate-seo/' },
      { label: 'Law Firm SEO', to: '/australia/law-firm-seo/' },
    ],
  },
  {
    country: 'New Zealand',
    accent: 'border-l-cyan-500',
    note: 'Focused local practice-area pages and suburb-level property visibility.',
    links: [
      { label: 'Law Firm SEO', to: '/new-zealand/law-firm-seo/' },
      { label: 'Real Estate SEO', to: '/new-zealand/real-estate-seo/' },
    ],
  },
  {
    country: 'United Kingdom',
    accent: 'border-l-blue-600',
    note: 'Valuation & instruction intent for estate agents; SRA-aware solicitor SEO.',
    links: [
      { label: 'Estate Agent SEO', to: '/uk/estate-agent-seo/' },
      { label: 'Law Firm SEO', to: '/uk/law-firm-seo/' },
    ],
  },
  {
    country: 'United States',
    accent: 'border-l-violet-600',
    note: 'Neighbourhood and practice-area focus tailored to local market competition.',
    links: SITE_CONFIG.features.showPhase3
      ? [
          { label: 'Real Estate SEO', to: '/usa/real-estate-seo/' },
          { label: 'Law Firm SEO', to: '/usa/law-firm-seo/' },
        ]
      : [],
  },
  {
    country: 'UAE',
    accent: 'border-l-amber-500',
    note: 'Community and off-plan property search with tracked enquiry paths.',
    links: [
      { label: 'Real Estate SEO Dubai', to: '/uae/real-estate-seo-dubai/' },
      ...(SITE_CONFIG.features.showPhase3
        ? [{ label: 'Digital Marketing Dubai', to: '/uae/digital-marketing-agency-dubai/' }]
        : []),
    ],
  },
  {
    country: 'Pakistan',
    accent: 'border-l-emerald-600',
    note: 'Housing society & plot search, Lahore digital marketing and legal visibility.',
    links: [
      { label: 'Real Estate SEO', to: '/pakistan/real-estate-seo/' },
      { label: 'Digital Marketing Lahore', to: '/pakistan/digital-marketing-agency-lahore/' },
      { label: 'Law Firm Marketing', to: '/pakistan/law-firm-marketing/' },
    ],
  },
];

const HOME_FAQS = [
  {
    question: 'What does a full-service digital marketing agency do?',
    answer:
      'A full-service digital marketing agency covers the channels that bring in enquiries: search engine optimisation, paid advertising, website design, content and creative. At ReachTonic, one team plans and delivers all of them against shared goals.',
  },
  {
    question: 'Which industries does Reach Tonic specialise in?',
    answer:
      'Real estate agencies and boutique law firms are our launch specialisations. We also support other service businesses where our approach fits.',
  },
  {
    question: 'Which countries do you work in?',
    answer:
      'We work with clients in Australia, New Zealand, the United Kingdom, the United States, the UAE and Pakistan, with market-specific strategies for each.',
  },
];

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Full Service Digital Marketing Agency | Reach Tonic"
        description="ReachTonic is a full-service digital marketing and creative agency. SEO, ads, web design and content for growing brands. Get a free growth review."
        path="/"
        faqs={HOME_FAQS}
      />

      <HeroSection
        eyebrow="Full-service digital marketing and creative agency"
        iconKey="sparkles"
        title="More Reach."
        highlight="Better Results."
        description="Reach Tonic brings search, paid media, web, content and creative together in one team, built first for real estate agencies and boutique law firms in Australia, New Zealand, the UK, the USA, the UAE and Pakistan."
        primaryCta={{ label: 'Book a Free Growth Review', href: '#growth-review-form' }}
        secondaryCta={{ label: 'Explore Our Services', to: '/services/' }}
        rightSlot={
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-200">
                Enquiry Flow Path
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/30">
                Illustrative
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: '01',
                  label: 'Search visibility',
                  sub: 'Relevant queries surface your pages and local listings',
                  badge: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
                },
                {
                  step: '02',
                  label: 'Enquiries',
                  sub: 'Clear forms, calls and messages capture buyer intent',
                  badge: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
                },
                {
                  step: '03',
                  label: 'Booked consultations',
                  sub: 'Qualified conversations progress without channel friction',
                  badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-start gap-4 transition-colors"
                >
                  <span className={`font-display text-xs font-bold px-2.5 py-1 rounded-lg border shrink-0 ${item.badge}`}>
                    {item.step}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white font-display">{item.label}</div>
                    <div className="text-xs text-slate-300/85 mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* 2. FOCUS STRIP */}
      <FocusMarqueeStrip chips={FOCUS_CHIPS} />

      {/* 3. POSITIONING WITH SIDE CONCEPT VISUAL */}
      <section className="py-12 sm:py-16 lg:py-20 bg-brand-surface">
        <div className="grid items-start grid-cols-1 gap-8 px-4 mx-auto lg:gap-12 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-5 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-tight sm:text-4xl text-brand-ink">
              One team for every channel that earns attention
            </h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">
              Most businesses manage search, ads, website and content through separate suppliers who rarely share a goal.
              Reach Tonic works as one accountable team. The website is built to rank, the content is written for the
              people who search, and every campaign is measured against enquiries, not clicks.
            </p>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">
              We focus on two sectors, real estate and boutique law, because the way clients search, the trust they need
              and the rules you work within are different from general retail or SaaS.
            </p>

            {/* Modern Side Studio Concept Card */}
            <div className="relative overflow-hidden bg-white border shadow-glass rounded-2xl border-slate-200/80">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/pexels-mikael-blomkvist-6476256.jpg"
                  alt="Digital marketing team planning campaigns and growth strategy"
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs bg-white border-t border-slate-100">
                <span className="font-semibold text-brand-ink">Unified Strategy & Execution</span>
                <span className="font-medium text-teal-700">Search · Web · Paid · Creative</span>
              </div>
            </div>

            <a
              href="#how-we-work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600 transition-colors"
            >
              Learn how we work <ArrowRight className="w-4 h-4" />
            </a>
          </ReachReveal>

          <div className="grid grid-cols-1 gap-4 lg:col-span-6">
            {[
              {
                title: 'One team',
                desc: 'Search, web, content and creative aligned under shared enquiry goals.',
                icon: 'growth',
                theme: 'teal',
              },
              {
                title: 'One plan',
                desc: 'Pages, campaigns and tracking connected from day one without duplicated effort.',
                icon: 'web-design-development',
                theme: 'blue',
              },
              {
                title: 'One report',
                desc: 'Plain-English monthly summaries showing enquiries, sources and next steps.',
                icon: 'trust',
                theme: 'violet',
              },
            ].map((item, idx) => (
              <ReachCard
                key={item.title}
                theme={item.theme}
                delay={idx * 0.08}
                className="flex items-start gap-4 p-5 bg-white border sm:p-6 rounded-2xl border-slate-200/80"
              >
                <ColoredIconBadge name={item.icon} size="md" />
                <div>
                  <h3 className="text-lg font-bold text-brand-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                </div>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW (3x2 grid with service concept visuals) */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 mb-10 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">Services built around outcomes</h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600 transition-colors"
            >
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_GRID.map((srv, idx) => (
              <ReachCard
                key={srv.title}
                theme={srv.theme}
                delay={idx * 0.06}
                className="flex flex-col justify-between overflow-hidden border group bg-brand-surface hover:bg-white rounded-2xl border-slate-200/80 hover:border-slate-300"
              >
                <div>
                  <div className="relative w-full overflow-hidden border-b h-36 sm:h-40 border-slate-200/70">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050E16]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <ColoredIconBadge name={srv.iconKey} size="sm" animated={false} />
                    </div>
                  </div>

                  <div className="p-5 pb-0 sm:p-6">
                    <h3 className="text-lg font-bold text-brand-ink">{srv.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600">{srv.outcome}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{srv.desc}</p>
                    <p className="pt-3 mt-3 text-xs border-t text-slate-500 border-slate-200/70">
                      <span className="font-semibold text-brand-ink">What’s included:</span> {srv.included}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4 sm:p-6">
                  <Link
                    to={srv.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 group-hover:text-blue-600 transition-colors"
                  >
                    Explore service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRY SPECIALISATION WITH SIDE/TOP CONCEPT PHOTOS */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold sm:mb-10 sm:text-4xl text-brand-ink">
            Specialist marketing for two industries
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
            <ReachCard
              theme="emerald"
              className="flex flex-col justify-between overflow-hidden bg-white border border-t-4 rounded-2xl border-t-emerald-500 border-slate-200/80"
            >
              <div>
                <div className="w-full overflow-hidden border-b h-44 sm:h-52 border-slate-100">
                  <img
                    src="/real-estate.jpg"
                    alt="Modern residential property and real estate marketing"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6 space-y-4 sm:p-8">
                  <div className="flex items-center gap-3">
                    <ColoredIconBadge name="real-estate" size="md" />
                    <h3 className="text-xl font-bold sm:text-2xl text-brand-ink">Real Estate</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    Win vendor, landlord and buyer enquiries from your own website, not only from portals. Suburb and area
                    pages, valuation landing pages, Google Business Profile and lead tracking.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li>• Dedicated suburb, area and valuation pages built around seller and landlord intent</li>
                    <li>• Direct enquiry paths across forms, phone calls and WhatsApp</li>
                    <li>• Local search strategy tailored to each property market</li>
                  </ul>
                </div>
              </div>
              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <Link
                  to="/industries/real-estate/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-teal-700"
                >
                  Explore Real Estate Marketing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>

            <ReachCard
              theme="blue"
              delay={0.1}
              className="flex flex-col justify-between overflow-hidden bg-white border border-t-4 rounded-2xl border-t-blue-600 border-slate-200/80"
            >
              <div>
                <div className="w-full overflow-hidden border-b h-44 sm:h-52 border-slate-100">
                  <img
                    src="/boutique.jpg"
                    alt="Boutique law firm interior and legal advisory office"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6 space-y-4 sm:p-8">
                  <div className="flex items-center gap-3">
                    <ColoredIconBadge name="law-firms" size="md" />
                    <h3 className="text-xl font-bold sm:text-2xl text-brand-ink">Boutique Law Firms</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    Be found for the matters you want to take on. Practice-area pages, compliant content, local search and
                    enquiry tracking built around how clients actually choose a lawyer.
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li>• Clear practice-area pages with partner credibility and plain-English answers</li>
                    <li>• Content workflows that respect local advertising and conduct rules</li>
                    <li>• Enquiry tracking by matter, page and search channel</li>
                  </ul>
                </div>
              </div>
              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <Link
                  to="/industries/law-firms/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-indigo-700"
                >
                  Explore Law Firm Marketing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>
          </div>
        </div>
      </section>

      {/* 6. WHY REACHTONIC */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 mb-10 sm:mb-12 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">Why businesses choose Reach Tonic</h2>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600"
            >
              Talk to the team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ITEMS.map((item, idx) => (
              <ReachCard
                key={item.num}
                theme={idx === 0 ? 'teal' : idx === 1 ? 'blue' : idx === 2 ? 'amber' : 'violet'}
                delay={idx * 0.06}
                className="p-6 border rounded-2xl bg-brand-surface border-slate-200/80"
              >
                <span className={`inline-block font-display text-xs font-extrabold px-2.5 py-1 rounded-md mb-3 ${item.badgeClass}`}>
                  {item.num}
                </span>
                <h3 className="text-lg font-bold text-brand-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK */}
      <section id="how-we-work" className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70 scroll-mt-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-10 text-2xl font-bold sm:mb-12 sm:text-4xl text-brand-ink">
            A clear process from first call to ongoing growth
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <ReachReveal
                key={item.step}
                delay={idx * 0.07}
                className="p-6 bg-white border rounded-2xl border-slate-200/80 shadow-glass"
              >
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border mb-4 ${item.pillClass}`}>
                  Step {item.step}
                </span>
                <h3 className="text-xl font-bold text-brand-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </ReachReveal>
            ))}
          </div>

          <div className="mt-8 sm:mt-10">
            <a
              href="#growth-review-form"
              className="inline-flex items-center justify-center w-full px-6 py-3 text-sm font-semibold text-white transition-all rounded-full shadow-md sm:w-auto bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500"
            >
              Start with a free review
            </a>
          </div>
        </div>
      </section>

      {/* 8. MARKETS WITH SIDE CONCEPT IMAGE */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-8 mb-10 sm:mb-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">
                Local search is local. We treat it that way.
              </h2>
              <p className="text-sm leading-relaxed sm:text-base text-slate-600">
                Search behaviour, terminology and rules differ by market. A suburb appraisal in Australia, an instruction in
                the UK and an off-plan launch in Dubai call for different pages, so we build market-specific strategies,
                not copied templates.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-brand-surface shadow-glass">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/multi-market.jpg"
                    alt="Multi-market digital growth across global property and legal hubs"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MARKETS_LIST.map((m, idx) => (
              <ReachCard
                key={m.country}
                delay={idx * 0.05}
                className={`p-6 rounded-2xl bg-brand-surface border border-slate-200/80 border-l-4 ${m.accent} flex flex-col justify-between`}
              >
                <div>
                  <h3 className="text-lg font-bold text-brand-ink">{m.country}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{m.note}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-4 mt-4 border-t border-slate-200/70">
                  {m.links.length > 0 ? (
                    m.links.map((lnk) => (
                      <Link
                        key={lnk.to}
                        to={lnk.to}
                        className="text-xs font-semibold text-teal-600 underline hover:text-blue-600"
                      >
                        {lnk.label}
                      </Link>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">Coming soon</span>
                  )}
                </div>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RESULTS AND CREDIBILITY */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="grid items-center grid-cols-1 gap-8 px-4 mx-auto lg:gap-12 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-4 sm:space-y-5 lg:col-span-6">
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">Results you can trace</h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">
              Every Reach Tonic report follows the same structure: enquiries received, where they came from, what we
              changed and what we will do next. If a number cannot be traced to a source, it does not appear.
            </p>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">
              When approved client work is available, this section shows case studies with the client’s name, scope,
              timeframe and measured outcome.
            </p>
            {SITE_CONFIG.features.showCaseStudies && (
              <Link
                to="/case-studies/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600"
              >
                See how we report <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </ReachReveal>

          <ReachReveal delay={0.12} className="lg:col-span-6">
            <SampleReportMockup title="How We Report Results" />
          </ReachReveal>
        </div>
      </section>

      {/* 10. RESOURCES WITH CONCEPT IMAGES */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold sm:mb-10 sm:text-4xl text-brand-ink">Practical guides for your sector</h2>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <ReachCard
              theme="emerald"
              className="flex flex-col justify-between overflow-hidden border rounded-2xl bg-brand-surface border-slate-200/80"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200/70">
                  <img
                    src="/real-estate.jpg"
                    alt="Real estate SEO checklist guide preview"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
                    <CheckSquare className="w-3.5 h-3.5" /> Real Estate Guide
                  </div>
                  <h3 className="text-lg font-bold sm:text-xl text-brand-ink">
                    Real Estate SEO Checklist: 25 steps for agents.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Practical steps across technical foundations, Google Business Profile, suburb pages, page quality and
                    enquiry tracking.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <Link
                  to="/blog/real-estate-seo-checklist/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-teal-600"
                >
                  Read the checklist <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>

            <ReachCard
              theme="blue"
              delay={0.08}
              className="flex flex-col justify-between overflow-hidden border rounded-2xl bg-brand-surface border-slate-200/80"
            >
              <div>
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200/70">
                  <img
                    src="/boutique.jpg"
                    alt="Law firm SEO guide preview"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                    <BookOpen className="w-3.5 h-3.5" /> Legal Sector Guide
                  </div>
                  <h3 className="text-lg font-bold sm:text-xl text-brand-ink">
                    Law Firm SEO Guide: How to get found by the right clients.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    How boutique practices structure practice-area pages, local listings, E-E-A-T and compliance review.
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <Link
                  to="/blog/law-firm-seo-guide/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-indigo-600"
                >
                  Read the guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <FAQAccordion items={HOME_FAQS} ctaLabel="Book a free growth review" ctaTo="#growth-review-form" />

      {/* 12. FINAL CTA */}
      <LeadFormBand />
    </>
  );
}