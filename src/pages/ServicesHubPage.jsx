import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ColoredIconBadge,
  ReachReveal,
  ReachCard,
} from '../components/common/MotionIcons';
import { NAVIGATION } from '../data/siteConfig';
import HeroSection from '../components/sections/HeroSection';

const SERVICE_CARDS = [
  {
    title: 'SEO Services',
    iconKey: 'seo',
    theme: 'teal',
    image: '/seo.jpg',
    path: '/services/seo/',
    outcome: 'Organic visibility and enquiries.',
    deliverables: ['Technical & speed audit', 'Intent & keyword mapping', 'Local & content SEO'],
  },
  {
    title: 'Meta Ads and PPC',
    iconKey: 'meta-ads-ppc',
    theme: 'amber',
    image: '/meta-ads.jpg',
    path: '/services/meta-ads-ppc/',
    outcome: 'Qualified leads from paid search.',
    deliverables: ['Service & area campaigns', 'Call, form & WhatsApp tracking', 'Search-term refinement'],
  },
  {
    title: 'Web Design and Development',
    iconKey: 'web-design-development',
    theme: 'blue',
    image: '/pexels-pixabay-39559.jpg',
    path: '/services/web-design-development/',
    outcome: 'WordPress sites that convert.',
    deliverables: ['Intent-led UX & UI', 'Core Web Vitals & schema', 'Full ownership & handover'],
  },
  {
    title: 'Social Media Marketing',
    iconKey: 'social-media-marketing',
    theme: 'rose',
    image: '/social-media-marketing.jpg',
    path: '/services/social-media-marketing/',
    outcome: 'Consistent presence and creative.',
    deliverables: ['Monthly content calendar', 'Posts, carousels & scripts', 'Channel-fit execution'],
  },
  {
    title: 'Content Marketing',
    iconKey: 'content-marketing',
    theme: 'emerald',
    image: '/content-creating.jpg',
    path: '/services/content-marketing/',
    outcome: 'Expert-reviewed articles and pages.',
    deliverables: ['Topic & brief planning', 'Human edit & expert review', 'Search-led publishing'],
  },
  {
    title: 'Branding and Creative',
    iconKey: 'branding-creative',
    theme: 'violet',
    image: '/branding.jpg',
    path: '/services/branding-creative/',
    outcome: 'Identity and design assets.',
    deliverables: ['Positioning & visual system', 'Brand guidelines', 'Reusable templates'],
  },
];

const ENGAGEMENT_MODELS = [
  {
    title: 'Project',
    theme: 'blue',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    desc: 'A defined build such as a website or brand identity.',
    detail: 'Clear milestones, agreed deliverables and structured handover.',
  },
  {
    title: 'Monthly retainer',
    theme: 'teal',
    badge: 'bg-teal-50 text-teal-700 border-teal-200',
    desc: 'Ongoing SEO, ads, content or social with monthly reporting.',
    detail: 'Continuous execution, tracking and plain-English monthly reviews.',
  },
  {
    title: 'Audit first',
    theme: 'amber',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    desc: 'A review of your current site and search visibility before any plan.',
    detail: 'Practical priorities so you start with evidence, not guesswork.',
  },
];

const HUB_FAQS = [
  {
    question: 'How do I choose the right digital marketing service?',
    answer:
      'Start with the problem you are solving. If clients cannot find you, begin with SEO or paid search. If your site does not convert, begin with web design. If your message is unclear, begin with branding. A review can confirm the right starting point.',
  },
  {
    question: 'Can I start with one service?',
    answer:
      'Yes. Many clients begin with a single service. We design each one so that further services can be added later without rework.',
  },
  {
    question: 'How is reporting handled?',
    answer:
      'Reports are monthly and follow one structure: enquiries, sources, work completed and next priorities. Dashboards can be shared if you need live access.',
  },
];

export default function ServicesHubPage() {
  return (
    <>
      <SEOHead
        title="Digital Marketing Services | SEO, Ads, Web & Content"
        description="Explore Reach Tonic's digital marketing services: SEO, Meta Ads, social media, web design, content and branding. See how we help you grow."
        path="/services/"
        faqs={HUB_FAQS}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
        ]}
      />

      <HeroSection
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Full-Service Capabilities"
        iconKey="sparkles"
        title="Digital Marketing Services Built for"
        highlight="Growth"
        description="Search, paid media, web, content, social and creative, planned together so each channel supports the others."
        primaryCta={{ label: 'Request a Proposal', href: '#growth-review-form' }}
        secondaryCta={{ label: 'Book a Free Growth Review', href: '#growth-review-form' }}
        rightSlot={
          <>
            <div className="pb-4 mb-4 text-center border-b border-white/10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" /> One Integrated Plan
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {NAVIGATION.services.slice(1).map((s) => (
                <Link
                  key={s.path}
                  to={s.path}
                  className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-200 font-medium transition-colors"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </>
        }
      />

      {/* 2. Service Grid with Visual Concept Previews */}
      <section className="py-12 sm:py-16 lg:py-20 bg-brand-surface">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <ReachReveal className="mb-8 sm:mb-10">
            <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
              Core Capabilities
            </span>
            <h2 className="mt-1 text-2xl font-bold sm:text-4xl text-brand-ink">
              Choose where to start
            </h2>
          </ReachReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((card, idx) => (
              <ReachCard
                key={card.path}
                theme={card.theme}
                delay={idx * 0.06}
                className="flex flex-col justify-between overflow-hidden bg-white border group rounded-2xl border-slate-200/80 shadow-glass"
              >
                <div>
                  <div className="relative w-full overflow-hidden border-b h-36 sm:h-40 border-slate-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050E16]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <ColoredIconBadge name={card.iconKey} size="sm" animated={false} />
                    </div>
                  </div>

                  <div className="p-5 pb-0 sm:p-6">
                    <h3 className="text-lg font-bold sm:text-xl text-brand-ink">{card.title}</h3>
                    <p className="mt-1 text-sm font-semibold text-blue-600">{card.outcome}</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {card.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 text-teal-600 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-5 sm:p-6">
                  <Link
                    to={card.path}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 group-hover:text-blue-600 transition-colors"
                  >
                    <span>Explore the service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How Services Connect (with Side Strategy Visual) */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-8 mb-10 sm:mb-12 lg:grid-cols-12">
            <ReachReveal className="space-y-4 lg:col-span-7">
              <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
                Connected Architecture
              </span>
              <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">
                The website, the search plan and the ads work as one
              </h2>
              <p className="text-sm leading-relaxed sm:text-base text-slate-600">
                A faster, clearer website improves ad conversion. Better content gives SEO more to rank. Tracking set up
                once feeds every report. We plan these links up front so effort is not duplicated.
              </p>
              <Link
                to="/#how-we-work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600 transition-colors"
              >
                <span>See our process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ReachReveal>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-brand-surface shadow-glass">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/pexels-mikael-blomkvist-6476256.jpg"
                    alt="Team aligning web, search, and paid acquisition strategy"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {[
              {
                node: '01 · Website & Conversion',
                theme: 'blue',
                text: 'Clear journeys and fast load times lift enquiry rates across all traffic.',
              },
              {
                node: '02 · Search & Content',
                theme: 'teal',
                text: 'Intent-mapped pages and helpful guides build lasting organic visibility.',
              },
              {
                node: '03 · Paid & Attribution',
                theme: 'amber',
                text: 'Targeted campaigns capture immediate demand with shared enquiry tracking.',
              },
            ].map((n, idx) => (
              <ReachCard
                key={n.node}
                theme={n.theme}
                delay={idx * 0.07}
                className="p-5 border sm:p-6 rounded-2xl bg-brand-tint/60 border-teal-500/20"
              >
                <div className="font-bold font-display text-brand-ink">{n.node}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{n.text}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engagement Models */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
              Flexible Scopes
            </span>
            <h2 className="mt-1 mb-2 text-2xl font-bold sm:text-4xl text-brand-ink">
              Start where it makes sense
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Scope and terms are agreed in writing before work starts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {ENGAGEMENT_MODELS.map((m, idx) => (
              <ReachCard
                key={m.title}
                theme={m.theme}
                delay={idx * 0.07}
                className="p-5 space-y-2.5 bg-white border sm:p-6 rounded-2xl border-slate-200/80 shadow-glass"
              >
                <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border ${m.badge}`}>
                  Model 0{idx + 1}
                </span>
                <h3 className="pt-1 text-xl font-bold text-brand-ink">{m.title}</h3>
                <p className="text-sm font-medium text-brand-ink">{m.desc}</p>
                <p className="text-sm leading-relaxed text-slate-600">{m.detail}</p>
              </ReachCard>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#growth-review-form"
              className="inline-flex items-center justify-center w-full px-6 py-3.5 text-sm font-semibold text-white transition-all rounded-full shadow-md sm:w-auto bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500"
            >
              Request a Proposal
            </a>
          </div>
        </div>
      </section>

      {/* 5. Industries with Visual Concept Covers */}
      <section className="py-12 bg-white border-t sm:py-16 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl text-brand-ink">
              Industry focus, not one-size-fits-all
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Our service plans are shaped for real estate agencies and boutique law firms. See how each service applies to your sector.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              to="/industries/real-estate/"
              className="overflow-hidden transition-all border group rounded-2xl bg-emerald-50/70 border-emerald-200 hover:border-emerald-500 hover:shadow-sm"
            >
              <div className="w-full overflow-hidden border-b h-36 sm:h-40 border-emerald-200/70">
                <img
                  src="/real-estate.jpg"
                  alt="Real estate agency marketing"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center gap-3.5">
                  <ColoredIconBadge name="real-estate" size="md" />
                  <div>
                    <div className="text-base font-bold sm:text-lg font-display text-brand-ink">
                      Real Estate Marketing
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Suburbs, appraisals, portals & direct enquiries
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 transition-transform text-emerald-600 group-hover:translate-x-1 shrink-0" />
              </div>
            </Link>

            <Link
              to="/industries/law-firms/"
              className="overflow-hidden transition-all border border-blue-200 group rounded-2xl bg-blue-50/70 hover:border-blue-600 hover:shadow-sm"
            >
              <div className="w-full overflow-hidden border-b border-blue-200/70 h-36 sm:h-40">
                <img
                  src="/boutique.jpg"
                  alt="Boutique law firm marketing"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                <div className="flex items-center gap-3.5">
                  <ColoredIconBadge name="law-firms" size="md" />
                  <div>
                    <div className="text-base font-bold sm:text-lg font-display text-brand-ink">
                      Law Firm Marketing
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Practice-area SEO, trust & compliance workflows
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-blue-600 transition-transform group-hover:translate-x-1 shrink-0" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <FAQAccordion
        heading="Not sure which service you need?"
        items={HUB_FAQS}
        ctaLabel="Book a Free Growth Review"
      />
      <LeadFormBand />
    </>
  );
}