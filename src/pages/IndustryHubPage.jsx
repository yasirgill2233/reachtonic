import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, AlertCircle, ShieldAlert } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ReachReveal,
  ReachCard,
} from '../components/common/MotionIcons';
import { SITE_CONFIG } from '../data/siteConfig';
import HeroSection from '../components/sections/HeroSection';

const INDUSTRIES_DATA = {
  'real-estate': {
    path: '/industries/real-estate/',
    iconKey: 'real-estate',
    theme: 'emerald',
    heroImage: '/real-estate.jpg',
    secondaryImage: '/multi-market.jpg',
    title: 'Real Estate Digital Marketing Agency | Reach Tonic',
    description:
      'Digital marketing for real estate agencies and developers: SEO, websites, ads and content that generate vendor, buyer and landlord leads.',
    h1: 'Real Estate Digital Marketing That Wins Instructions',
    heroCopy:
      'Digital marketing for agencies, agents and developers who want vendor, landlord and buyer enquiries coming directly to their own website, not only through portals.',
    primaryCta: 'Get a Real Estate Growth Plan',
    secondaryCta: 'See Real Estate SEO by market',
    defaultIndustry: 'Real Estate',
    painHeading: 'Where property marketing usually stalls',
    pains: [
      'Portals own the first click, so your own site gets little organic traffic.',
      'Suburb and area pages are thin or copied, so they do not rank.',
      'Valuation and appraisal pages are hard to find and slow to answer.',
      'Enquiries from calls, forms and WhatsApp are not tracked to their source.',
      'The website looks like every other agency template.',
    ],
    approachHeading: 'A property marketing plan built around instructions',
    approachCopy:
      'We focus on the searches that lead to listings and mandates: valuations, selling in a specific area, renting out a property and development launches. Then we build the website, content and campaigns to meet those searches and make the next step easy.',
    flowSteps: ['Search', 'Page', 'Enquiry', 'Appraisal', 'Instruction'],
    solutionsHeading: 'What we do for agencies and developers',
    solutions: [
      { title: 'SEO and area pages', desc: 'Suburb, neighbourhood and community pages that answer local questions.', to: '/services/seo/', theme: 'teal', image: '/seo.jpg' },
      { title: 'Valuation & appraisal pages', desc: 'Built to convert and tracked end to end.', to: '/services/web-design-development/', theme: 'emerald', image: '/real-estate.jpg' },
      { title: 'Meta Ads', desc: 'Seller, landlord and launch campaigns by area.', to: '/services/meta-ads-ppc/', theme: 'amber', image: '/meta-ads.jpg' },
      { title: 'Websites', desc: 'Fast, SEO-ready WordPress sites with listing and CRM integrations where needed.', to: '/services/web-design-development/', theme: 'blue', image: '/pexels-pixabay-39559.jpg' },
      { title: 'Content', desc: 'Area guides, vendor guides and investor content.', to: '/services/content-marketing/', theme: 'teal', image: '/content-creating.jpg' },
      { title: 'Social and creative', desc: 'Consistent presence and brand assets.', to: '/services/social-media-marketing/', theme: 'rose', image: '/social-media-marketing.jpg' },
    ],
    searchHeading: 'Property searches differ by market',
    searchCopy:
      'Australia: suburb, vendor, appraisal. UK: estate agent, valuation, instruction, lettings. UAE: off-plan, community and developer. Pakistan: plot sizes in marla and kanal, housing societies and WhatsApp-first enquiry. New Zealand and the USA follow their own conventions.',
    marketLinks: [
      { label: 'Australia Real Estate SEO', to: '/australia/real-estate-seo/', phase: 1 },
      { label: 'New Zealand Real Estate SEO', to: '/new-zealand/real-estate-seo/', phase: 2 },
      { label: 'UK Estate Agent SEO', to: '/uk/estate-agent-seo/', phase: 1 },
      { label: 'USA Real Estate SEO', to: '/usa/real-estate-seo/', phase: 3 },
      { label: 'UAE Real Estate SEO (Dubai)', to: '/uae/real-estate-seo-dubai/', phase: 2 },
      { label: 'Pakistan Real Estate SEO', to: '/pakistan/real-estate-seo/', phase: 1 },
    ],
    complianceHeading: 'Marketing that respects local rules',
    complianceCopy:
      'Property advertising is regulated differently in each country. We check wording, disclosures and permits with you before pages and ads go live, and recommend that your compliance lead approves final copy.',
    resourceLabel: 'Read the checklist',
    resourceTo: '/blog/real-estate-seo-checklist/',
    resourceTitle: 'Real Estate SEO Checklist: 25 steps for agents',
    faqs: [
      {
        question: 'What is real estate digital marketing?',
        answer:
          'Real estate digital marketing is the set of online activities, such as SEO, paid advertising, website design and content, that attract vendors, landlords and buyers to an agency or developer.',
      },
      {
        question: 'How do agents get vendor leads from Google?',
        answer:
          'By building pages for the searches that lead to instructions, such as selling in a suburb or requesting a valuation, and supporting them with local SEO, Google Business Profile management and targeted ads.',
      },
      {
        question: 'Do I still need portals?',
        answer:
          'Portals are still important for listings. Your own site captures people searching for an agent, a valuation or local expertise, and you control the data and the relationship.',
      },
    ],
  },

  'law-firms': {
    path: '/industries/law-firms/',
    iconKey: 'law-firms',
    theme: 'blue',
    heroImage: '/boutique.jpg',
    secondaryImage: '/pexels-mikael-blomkvist-6476256.jpg',
    title: 'Law Firm Digital Marketing Agency | Reach Tonic',
    description:
      'Digital marketing for boutique law firms: compliant websites, SEO, Meta Ads and content that attract the right clients. Book a consultation.',
    h1: 'Law Firm Digital Marketing for Boutique Practices',
    heroCopy:
      'Marketing for firms that win work through reputation and expertise: credible websites, practice-area SEO and compliant content that attracts the clients you want to work with.',
    primaryCta: 'Book a Law Firm Consultation',
    secondaryCta: 'See Law Firm SEO by market',
    defaultIndustry: 'Law Firm',
    painHeading: 'Why legal marketing is different',
    pains: [
      'Prospects choose on trust, so thin pages and vague claims hurt.',
      'Practice areas need separate pages that each answer a specific question.',
      'Advertising rules limit what you can say and how.',
      'Partners have little time to review content.',
      'Enquiries are hard to attribute across calls, forms and referrals.',
    ],
    approachHeading: 'Marketing structured around practice areas',
    approachCopy:
      'We build your digital presence around the matters you want to take on: one clear page for each practice area, supported by partner profiles, local pages and reviews. Content is accurate, plain English and approved by a lawyer before it goes live.',
    flowSteps: ['Firm', 'Practice Area', 'Location', 'Enquiry'],
    solutionsHeading: 'What we do for law firms',
    solutions: [
      { title: 'Practice-area SEO', desc: 'Pages and local visibility for matters you want.', to: '/services/seo/', theme: 'teal', image: '/seo.jpg' },
      { title: 'Compliant website design', desc: 'Clear structure, credibility signals and accessible forms.', to: '/services/web-design-development/', theme: 'blue', image: '/pexels-pixabay-39559.jpg' },
      { title: 'Meta Ads', desc: 'Practice-area campaigns with call tracking and reviewed wording.', to: '/services/meta-ads-ppc/', theme: 'amber', image: '/meta-ads.jpg' },
      { title: 'Content', desc: 'Guides and FAQs reviewed by your lawyers.', to: '/services/content-marketing/', theme: 'emerald', image: '/content-creating.jpg' },
      { title: 'Reviews and reputation', desc: 'A process for ethical review requests.', to: '/services/social-media-marketing/', theme: 'violet', image: '/boutique.jpg' },
      { title: 'Branding', desc: 'Identity that fits professional expectations.', to: '/services/branding-creative/', theme: 'rose', image: '/branding.jpg' },
    ],
    searchHeading: 'Clients search in their own terms',
    searchCopy:
      'Australia and New Zealand: lawyer or solicitor plus practice area and city. UK: solicitor plus service, such as conveyancing. USA: attorney plus practice area. Pakistan: lawyer or advocate plus city and case type.',
    marketLinks: [
      { label: 'Australia Law Firm SEO', to: '/australia/law-firm-seo/', phase: 1 },
      { label: 'New Zealand Law Firm SEO', to: '/new-zealand/law-firm-seo/', phase: 1 },
      { label: 'UK Law Firm SEO', to: '/uk/law-firm-seo/', phase: 1 },
      { label: 'USA Law Firm SEO', to: '/usa/law-firm-seo/', phase: 3 },
      { label: 'Pakistan Law Firm Marketing', to: '/pakistan/law-firm-marketing/', phase: 2 },
    ],
    complianceHeading: 'Compliance built into the process',
    complianceCopy:
      'Advertising and professional conduct rules differ by country and, in some places, by region. We work with your compliance lead, avoid unsupported claims and never publish client information without consent.',
    resourceLabel: 'Read the guide',
    resourceTo: '/blog/law-firm-seo-guide/',
    resourceTitle: 'The Law Firm SEO Guide: Get found by the right clients',
    faqs: [
      {
        question: 'How can a boutique law firm get more clients online?',
        answer:
          'Focus on practice-area pages that describe who you help and how, a strong Google Business Profile, local content, accurate partner profiles, reviews and a website that loads quickly and works on mobile.',
      },
      {
        question: 'Is legal advertising regulated?',
        answer:
          'Yes, in most jurisdictions. Rules differ by country and region, so we check ad copy and website claims against current regulator guidance and ask you to approve final content.',
      },
      {
        question: 'Do you work with specific practice areas?',
        answer:
          'We work by practice area, for example family, commercial, immigration, conveyancing or employment, and agree priorities with you after reviewing your current visibility.',
      },
    ],
  },
};

export default function IndustryHubPage() {
  const { industrySlug } = useParams();
  const data = INDUSTRIES_DATA[industrySlug];

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const activeMarkets = data.marketLinks.filter((m) => SITE_CONFIG.features.showPhase3 || m.phase < 3);

  const industryBackdrops = [
    {
      id: `${industrySlug}-main`,
      label: data.h1,
      imageUrl: data.heroImage,
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(16,185,129,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(59,130,246,0.22),transparent_58%)]',
      paneStrokeA: 'rgba(110,231,183,0.25)',
      paneStrokeB: 'rgba(147,197,253,0.22)',
    },
    {
      id: `${industrySlug}-secondary`,
      label: data.searchHeading,
      imageUrl: data.secondaryImage,
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(59,130,246,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(45,212,191,0.20),transparent_58%)]',
      paneStrokeA: 'rgba(147,197,253,0.25)',
      paneStrokeB: 'rgba(94,234,212,0.22)',
    },
  ];

  return (
    <>
      <SEOHead
        title={data.title}
        description={data.description}
        path={data.path}
        faqs={data.faqs}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: data.h1, path: data.path },
        ]}
      />

      <HeroSection
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        eyebrow="Industry Focus"
        iconKey={data.iconKey}
        title={data.h1}
        description={data.heroCopy}
        primaryCta={{ label: data.primaryCta, href: '#growth-review-form' }}
        secondaryCta={{ label: data.secondaryCta, href: '#market-search' }}
        backdrops={industryBackdrops}
        highlights={data.flowSteps}
      />

      {/* 2. Pain Points */}
      <section className="py-12 sm:py-16 lg:py-20 bg-brand-surface">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
              Common Bottlenecks
            </span>
            <h2 className="mt-1 text-2xl font-bold sm:text-4xl text-brand-ink">{data.painHeading}</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.pains.map((p, idx) => (
              <ReachCard
                key={p}
                theme={data.theme}
                delay={idx * 0.05}
                className="flex items-start gap-4 p-5 bg-white border sm:p-6 rounded-2xl border-slate-200/80 shadow-glass"
              >
                <span className="font-display text-xs font-extrabold px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 border border-teal-200 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-700">{p}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Approach + Visual & Progression */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="grid items-center grid-cols-1 gap-8 px-4 mx-auto lg:gap-10 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-4 lg:col-span-7">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
              Sector Strategy
            </span>
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">{data.approachHeading}</h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">{data.approachCopy}</p>
            <div className="pt-1">
              <a
                href="#growth-review-form"
                className="inline-flex items-center justify-center w-full gap-1.5 px-6 py-3 text-sm font-semibold text-white transition-all rounded-full shadow-sm sm:w-auto bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500"
              >
                <span>{data.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ReachReveal>

          <ReachReveal
            delay={0.1}
            className="overflow-hidden border lg:col-span-5 bg-brand-surface rounded-2xl border-slate-200/80 shadow-glass"
          >
            <div className="w-full overflow-hidden border-b aspect-[16/9] border-slate-200/70">
              <img
                src={data.heroImage}
                alt={data.h1}
                className="object-cover w-full h-full"
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="mb-3 text-xs font-bold tracking-wider uppercase text-slate-500">
                Core Progression
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {data.flowSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-brand-ink shadow-sm">
                      {step}
                    </span>
                    {i < data.flowSteps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </ReachReveal>
        </div>
      </section>

      {/* 4. Solutions with Concept Visual Strips */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 mb-8 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
                Tailored Execution
              </span>
              <h2 className="mt-1 text-2xl font-bold sm:text-4xl text-brand-ink">
                {data.solutionsHeading}
              </h2>
            </div>
            <Link
              to="/services/"
              className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-blue-600"
            >
              <span>Explore services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.solutions.map((s, idx) => (
              <ReachCard key={s.title} theme={s.theme} delay={idx * 0.05}>
                <Link
                  to={s.to}
                  className="block h-full overflow-hidden transition-all bg-white border group rounded-2xl border-slate-200/80 hover:border-slate-300 shadow-glass"
                >
                  {s.image && (
                    <div className="w-full overflow-hidden border-b h-28 sm:h-32 border-slate-100">
                      <img
                        src={s.image}
                        alt={s.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold transition-colors text-brand-ink group-hover:text-teal-700">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.desc}</p>
                  </div>
                </Link>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Search Behaviour & Markets */}
      <section id="market-search" className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100 scroll-mt-20">
        <div className="px-4 mx-auto space-y-6 sm:space-y-8 max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
              Regional Intent
            </span>
            <h2 className="mt-1 text-2xl font-bold sm:text-4xl text-brand-ink">{data.searchHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base text-slate-600">{data.searchCopy}</p>
          </div>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {activeMarkets.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className="px-4 py-2.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs sm:text-sm font-semibold hover:bg-teal-600 hover:text-white transition-colors"
              >
                {m.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. Compliance + Process & Resource */}
      <section className="py-12 border-t sm:py-16 bg-brand-surface border-slate-200/70">
        <div className="grid grid-cols-1 gap-6 px-4 mx-auto sm:gap-8 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-2">
          <div className="p-6 space-y-3 bg-white border sm:p-7 rounded-2xl border-amber-200 shadow-glass">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full bg-amber-50 text-amber-700">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{data.complianceHeading}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">{data.complianceCopy}</p>
          </div>

          <div className="flex flex-col justify-between p-6 space-y-4 bg-white border sm:p-7 rounded-2xl border-slate-200/80 shadow-glass">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-bold tracking-wider text-teal-700 uppercase rounded-full bg-teal-50">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>How We Start & Practical Guide</span>
              </div>
              <h3 className="mt-3 text-lg font-bold sm:text-xl text-brand-ink">{data.resourceTitle}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                We review your site, search visibility and enquiry flow, then recommend a clear sequence of work.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link to={data.resourceTo} className="text-sm font-semibold text-teal-600 hover:underline">
                {data.resourceLabel} →
              </Link>
              <a href="#growth-review-form" className="text-sm font-semibold text-blue-600 hover:underline">
                {data.primaryCta} →
              </a>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion items={data.faqs} ctaLabel={data.primaryCta} ctaTo="#growth-review-form" />
      <LeadFormBand
        heading={data.primaryCta}
        copy="Share your website and key priorities. We will review your visibility and reply with practical next steps."
        ctaLabel={data.primaryCta}
        defaultIndustry={data.defaultIndustry}
      />
    </>
  );
}