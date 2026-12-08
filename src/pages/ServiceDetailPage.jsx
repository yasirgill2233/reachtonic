import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import SampleReportMockup from '../components/sections/SampleReportMockup';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ColoredIconBadge,
  ReachReveal,
  ReachCard,
} from '../components/common/MotionIcons';
import { SERVICES_DATA } from '../data/servicesData';
import HeroSection from '../components/sections/HeroSection';

const OUTCOME_THEMES = ['teal', 'blue', 'emerald'];
const INCLUDED_THEMES = ['teal', 'blue', 'amber', 'violet', 'emerald', 'rose'];

const SERVICE_VISUALS = {
  seo: {
    image: '/seo.jpg',
    label: 'Search Visibility & Technical SEO',
  },
  'meta-ads-ppc': {
    image: '/meta-ads.jpg',
    label: 'Paid Acquisition & Campaign Tracking',
  },
  'web-design-development': {
    image: '/pexels-pixabay-39559.jpg',
    label: 'Conversion-Focused Web Architecture',
  },
  'social-media-marketing': {
    image: '/social-media-marketing.jpg',
    label: 'Consistent Brand & Social Presence',
  },
  'content-marketing': {
    image: '/content-creating.jpg',
    label: 'Intent-Led Content & Guides',
  },
  'branding-creative': {
    image: '/branding.jpg',
    label: 'Brand Identity & Creative Systems',
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const page = SERVICES_DATA[slug];

  if (!page) {
    return <Navigate to="/services/" replace />;
  }

  const serviceVisual = SERVICE_VISUALS[slug] || {
    image: '/pexels-mikael-blomkvist-6476256.jpg',
    label: page.eyebrow,
  };

  const serviceBackdrops = [
    {
      id: `${slug}-primary`,
      label: serviceVisual.label,
      imageUrl: serviceVisual.image,
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(45,212,191,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(59,130,246,0.22),transparent_58%)]',
      paneStrokeA: 'rgba(94,234,212,0.25)',
      paneStrokeB: 'rgba(147,197,253,0.22)',
    },
    {
      id: `${slug}-strategy`,
      label: 'Team Execution & Growth Strategy',
      imageUrl: '/pexels-mikael-blomkvist-6476256.jpg',
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(59,130,246,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(16,185,129,0.20),transparent_58%)]',
      paneStrokeA: 'rgba(147,197,253,0.25)',
      paneStrokeB: 'rgba(110,231,183,0.22)',
    },
  ];

  return (
    <>
      <SEOHead
        title={page.title}
        description={page.description}
        path={page.path}
        faqs={page.faqs}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services/' },
          { label: page.eyebrow, path: page.path },
        ]}
      />

      <HeroSection
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services/' },
          { label: page.eyebrow },
        ]}
        eyebrow={page.eyebrow}
        iconKey={page.slug}
        title={page.h1}
        description={page.heroCopy}
        primaryCta={{ label: page.primaryCta, href: '#growth-review-form' }}
        secondaryCta={{ label: page.secondaryCta, to: '/contact/' }}
        backdrops={serviceBackdrops}
        highlights={page.outcomes.map((o) => o.title)}
      />

      {/* 2. Outcomes */}
      <section className="py-12 bg-white sm:py-16 lg:py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <ReachReveal className="max-w-3xl mb-10 sm:mb-12">
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">{page.outcomesHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base text-slate-600">{page.outcomesCopy}</p>
          </ReachReveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {page.outcomes.map((o, idx) => (
              <ReachCard
                key={o.title}
                theme={OUTCOME_THEMES[idx % OUTCOME_THEMES.length]}
                delay={idx * 0.07}
                className="p-5 border sm:p-6 rounded-2xl bg-brand-surface border-slate-200/80"
              >
                <div className="mb-2 text-xs font-bold text-teal-600">Outcome 0{idx + 1}</div>
                <h3 className="text-lg font-bold text-brand-ink">{o.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{o.desc}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What is included */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold sm:mb-10 sm:text-4xl text-brand-ink">
            {page.includedHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.included.map((item, idx) => (
              <ReachCard
                key={item.title}
                theme={INCLUDED_THEMES[idx % INCLUDED_THEMES.length]}
                delay={idx * 0.05}
                className="p-5 bg-white border sm:p-6 rounded-2xl border-slate-200/80"
              >
                <h3 className="flex items-start gap-2 text-base font-bold text-brand-ink">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-teal-600 shrink-0" />
                  <span>{item.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold sm:mb-10 sm:text-4xl text-brand-ink">
            {page.processHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.process.map((st, idx) => (
              <ReachReveal
                key={st.step}
                delay={idx * 0.07}
                className="p-5 border sm:p-6 rounded-2xl bg-brand-surface border-slate-200/80"
              >
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  Step {st.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">{st.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{st.desc}</p>
              </ReachReveal>
            ))}
          </div>
          <div className="mt-8">
            <a
              href="#growth-review-form"
              className="inline-flex items-center justify-center w-full gap-1.5 px-6 py-3 text-sm font-semibold text-white transition-all rounded-full shadow-sm sm:w-auto bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500"
            >
              <span>Start with a free review</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. How we approach it */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="grid items-start grid-cols-1 gap-8 px-4 mx-auto lg:gap-10 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-5 lg:col-span-7">
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">{page.approachHeading}</h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">{page.approachCopy}</p>
            <div className="overflow-hidden bg-white border rounded-2xl border-slate-200/80 shadow-glass">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={serviceVisual.image}
                  alt={serviceVisual.label}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </ReachReveal>

          <ReachReveal
            delay={0.1}
            className="p-5 space-y-4 bg-white border sm:p-6 lg:col-span-5 rounded-2xl border-slate-200/80 shadow-glass"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-brand-ink">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Working Standards</span>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600">
              {page.approachNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </ReachReveal>
        </div>
      </section>

      {/* 6. Industry application */}
      <section className="py-12 bg-white border-t sm:py-16 lg:py-20 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold sm:mb-10 sm:text-4xl text-brand-ink">
            {page.industryHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            <ReachCard
              theme="emerald"
              className="flex flex-col justify-between overflow-hidden border rounded-2xl bg-brand-surface border-slate-200/80"
            >
              <div>
                <div className="w-full h-40 overflow-hidden border-b sm:h-44 border-slate-200/70">
                  <img
                    src="/real-estate.jpg"
                    alt="Real estate industry application"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-5 space-y-3 sm:p-7">
                  <div className="flex items-center gap-3">
                    <ColoredIconBadge name="real-estate" size="md" />
                    <h3 className="text-xl font-bold text-brand-ink">Real Estate</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">{page.realEstateApp}</p>
                </div>
              </div>
              <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                <Link
                  to="/industries/real-estate/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-teal-600"
                >
                  <span>Real Estate Marketing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>

            <ReachCard
              theme="blue"
              delay={0.08}
              className="flex flex-col justify-between overflow-hidden border rounded-2xl bg-brand-surface border-slate-200/80"
            >
              <div>
                <div className="w-full h-40 overflow-hidden border-b sm:h-44 border-slate-200/70">
                  <img
                    src="/boutique.jpg"
                    alt="Boutique law firms industry application"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-5 space-y-3 sm:p-7">
                  <div className="flex items-center gap-3">
                    <ColoredIconBadge name="law-firms" size="md" />
                    <h3 className="text-xl font-bold text-brand-ink">Boutique Law Firms</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">{page.lawApp}</p>
                </div>
              </div>
              <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                <Link
                  to="/industries/law-firms/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-indigo-600"
                >
                  <span>Law Firm Marketing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ReachCard>
          </div>
        </div>
      </section>

      {/* 7. Measurement and reporting */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="grid items-center grid-cols-1 gap-8 px-4 mx-auto lg:gap-12 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">{page.reportingHeading}</h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">{page.reportingCopy}</p>
          </ReachReveal>
          <ReachReveal delay={0.1} className="lg:col-span-6">
            <SampleReportMockup title={page.reportingHeading} />
          </ReachReveal>
        </div>
      </section>

      <FAQAccordion items={page.faqs} ctaLabel={page.primaryCta} ctaTo="#growth-review-form" />
      <LeadFormBand heading={page.finalHeading} copy={page.finalCopy} ctaLabel={page.primaryCta} />
    </>
  );
}