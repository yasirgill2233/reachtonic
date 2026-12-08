import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Globe } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ReachReveal,
  ReachCard,
} from '../components/common/MotionIcons';
import { MARKET_PAGES } from '../data/marketData';
import HeroSection from '../components/sections/HeroSection';

const STEP_THEMES = ['teal', 'blue', 'amber', 'emerald'];

function getMarketImages(countrySlug, industry, fullPath) {
  const isDubaiOrUae =
    countrySlug === 'uae' || fullPath.toLowerCase().includes('dubai');

  if (industry === 'Law Firm') {
    return {
      primaryImage: '/boutique.jpg',
      secondaryImage: '/multi-market.jpg',
    };
  }

  if (industry === 'Real Estate') {
    return {
      primaryImage: '/real-estate.jpg',
      secondaryImage: isDubaiOrUae ? '/multi-market.jpg' : '/seo.jpg',
    };
  }

  return {
    primaryImage: '/multi-market.jpg',
    secondaryImage: '/pexels-mikael-blomkvist-6476256.jpg',
  };
}

export default function MarketNichePage() {
  const { countrySlug, pageSlug } = useParams();
  const fullPath = `/${countrySlug}/${pageSlug}/`;
  const data = MARKET_PAGES[fullPath];

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const iconKey =
    data.industry === 'Law Firm'
      ? 'law-firms'
      : data.industry === 'Real Estate'
      ? 'real-estate'
      : 'growth';

  const marketImages = getMarketImages(countrySlug, data.industry, fullPath);

  const marketBackdrops = [
    {
      id: `${countrySlug}-${pageSlug}-primary`,
      label: `${data.country} · ${data.industry}`,
      imageUrl: marketImages.primaryImage,
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(45,212,191,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(59,130,246,0.22),transparent_58%)]',
      paneStrokeA: 'rgba(94,234,212,0.25)',
      paneStrokeB: 'rgba(147,197,253,0.22)',
    },
    {
      id: `${countrySlug}-${pageSlug}-secondary`,
      label: `${data.country} Local Search & Intent`,
      imageUrl: marketImages.secondaryImage,
      gradient:
        'bg-[radial-gradient(ellipse_at_60%_75%,rgba(59,130,246,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(16,185,129,0.20),transparent_58%)]',
      paneStrokeA: 'rgba(147,197,253,0.25)',
      paneStrokeB: 'rgba(110,231,183,0.22)',
    },
  ];

  return (
    <>
      <SEOHead
        title={data.title}
        description={data.description}
        path={fullPath}
        faqs={data.faqs}
        lang={data.lang}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: data.country, path: fullPath },
        ]}
      />

      <HeroSection
        breadcrumb={[{ label: 'Home', to: '/' }, { label: data.country }]}
        eyebrow={`${data.country} · ${data.industry}`}
        iconKey={iconKey}
        title={data.h1}
        description={data.heroCopy}
        primaryCta={{ label: data.primaryCta, href: '#growth-review-form' }}
        secondaryCta={{ label: data.secondaryCta, to: data.secondaryTo }}
        backdrops={marketBackdrops}
        highlights={data.steps.slice(0, 2)}
      />

      {/* 2. Market Context & 3. Search Table */}
      <section className="py-12 bg-white sm:py-16 lg:py-20">
        <div className="px-4 mx-auto space-y-10 sm:space-y-12 max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-8 lg:grid-cols-12">
            <ReachReveal className="space-y-3 lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-teal-700">
                <Globe className="w-3.5 h-3.5" />
                <span>{data.country} Market Context</span>
              </div>
              <h2 className="text-2xl font-bold sm:text-4xl text-brand-ink">
                {data.contextHeading}
              </h2>
              <p className="text-sm leading-relaxed sm:text-base text-slate-600">
                {data.contextCopy}
              </p>
            </ReachReveal>

            <div className="lg:col-span-5">
              <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-brand-surface shadow-glass">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={marketImages.primaryImage}
                    alt={`${data.country} ${data.industry}`}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 text-xs bg-white border-t border-slate-100">
                  <span className="font-semibold text-brand-ink">{data.country}</span>
                  <span className="font-medium text-teal-700">{data.industry}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto border rounded-2xl border-slate-200 shadow-glass">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="text-xs font-bold tracking-wider uppercase border-b bg-brand-surface border-slate-200 text-slate-600">
                  <th className="p-3.5 sm:p-4">What people search</th>
                  <th className="p-3.5 sm:p-4">What the page should answer</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-200">
                {data.searchRows.map((r) => (
                  <tr key={r.query} className="transition-colors bg-white hover:bg-teal-50/30">
                    <td className="p-3.5 sm:p-4 font-semibold text-brand-ink align-top">{r.query}</td>
                    <td className="p-3.5 sm:p-4 text-slate-600 leading-relaxed align-top">{r.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Approach, 5. Deliverables & 6. Compliance */}
      <section className="py-12 border-t sm:py-16 lg:py-20 bg-brand-surface border-slate-200/70">
        <div className="grid grid-cols-1 gap-8 px-4 mx-auto lg:gap-10 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
              Execution Plan
            </span>
            <h2 className="text-2xl font-bold sm:text-3xl text-brand-ink">{data.approachHeading}</h2>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {data.steps.map((s, i) => (
                <ReachCard
                  key={s}
                  theme={STEP_THEMES[i % STEP_THEMES.length]}
                  delay={i * 0.06}
                  className="p-5 bg-white border rounded-2xl border-slate-200/80 shadow-glass"
                >
                  <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700">
                    0{i + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{s}</p>
                </ReachCard>
              ))}
            </div>
          </div>

          <div className="space-y-5 sm:space-y-6 lg:col-span-5">
            <div className="overflow-hidden bg-white border rounded-2xl border-slate-200/80 shadow-glass">
              <div className="w-full h-32 overflow-hidden border-b sm:h-36 border-slate-100">
                <img
                  src={marketImages.secondaryImage}
                  alt={`${data.country} deliverables`}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-brand-ink">What we build</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{data.deliverables}</p>
              </div>
            </div>

            <div className="p-5 border border-teal-200 sm:p-6 bg-teal-50/70 rounded-2xl">
              <div className="flex items-center gap-2 mb-2 text-sm font-bold text-teal-900">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Compliance</span>
              </div>
              <p className="text-xs leading-relaxed sm:text-sm text-slate-700">{data.complianceCopy}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Process strip */}
      <section className="py-12 bg-white border-t sm:py-14 border-slate-100">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-6 text-xl font-bold sm:text-2xl text-brand-ink">How we start</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              '1. Review your site and local search visibility.',
              '2. Agree priorities and measures.',
              '3. Build and publish in order of impact.',
              '4. Report in plain English.',
            ].map((item) => (
              <div
                key={item}
                className="p-4 text-sm font-medium leading-relaxed border rounded-xl bg-brand-surface border-slate-200/80 text-brand-ink"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQAccordion items={data.faqs} ctaLabel={data.primaryCta} ctaTo="#growth-review-form" />
      <LeadFormBand
        heading={`Ready to grow in ${data.country}?`}
        copy="Share your website and priorities. We will review your visibility and suggest practical next steps."
        ctaLabel={data.primaryCta}
        defaultCountry={data.country}
        defaultIndustry={data.industry}
      />
    </>
  );
}