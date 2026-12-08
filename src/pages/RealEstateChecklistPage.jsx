import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Printer, CheckSquare, Square, RotateCcw } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import { ReachReveal } from '../components/common/MotionIcons';
import HeroSection from '../components/sections/HeroSection';

const CHECKLIST_GROUPS = [
  {
    id: 'foundations',
    heading: '1. Foundations',
    tag: 'Technical & Speed',
    image: '/pexels-pixabay-39559.jpg',
    items: [
      '1. Confirm your site is on HTTPS and loads without errors.',
      '2. Make sure your pages are indexable: no accidental noindex tags or blocked folders.',
      '3. Submit an XML sitemap in Google Search Console.',
      '4. Check mobile usability and page speed on real devices.',
      '5. Fix broken links and redirect chains.',
    ],
  },
  {
    id: 'gbp',
    heading: '2. Google Business Profile',
    tag: 'Local Office Presence',
    image: '/real-estate.jpg',
    items: [
      '6. Claim and verify your profile for each real office.',
      '7. Choose accurate primary and secondary categories.',
      '8. Use consistent name, address and phone details everywhere.',
      '9. Add photos, services and opening hours.',
      '10. Ask for reviews after every completed sale or lease and reply to each one.',
    ],
  },
  {
    id: 'areas',
    heading: '3. Area or suburb pages',
    tag: 'Suburb & Appraisal Intent',
    image: '/multi-market.jpg',
    items: [
      '11. Choose the areas where you can credibly win.',
      '12. Write each page with local knowledge, such as recent activity and local advice, not copied text.',
      '13. Add a clear valuation or appraisal request.',
      '14. Link area pages from the homepage and relevant guides.',
      '15. Update pages as market conditions change.',
    ],
  },
  {
    id: 'quality',
    heading: '4. Page quality',
    tag: 'Structure & Schema',
    image: '/seo.jpg',
    items: [
      '16. Give each page one primary topic and one primary keyword.',
      '17. Write unique title tags and meta descriptions.',
      '18. Use one clear H1 per page.',
      '19. Add descriptive alt text to images.',
      '20. Add schema markup such as Organization, LocalBusiness or RealEstateAgent where it fits, and validate it.',
    ],
  },
  {
    id: 'measurement',
    heading: '5. Measurement',
    tag: 'Attribution & Leads',
    image: '/pexels-mikael-blomkvist-6476256.jpg',
    items: [
      '21. Install Google Analytics 4.',
      '22. Track form submissions, calls and WhatsApp clicks as conversions.',
      '23. Connect Google Search Console.',
      '24. Review enquiry sources monthly.',
      '25. Update pages that get impressions but few clicks.',
    ],
  },
];

const CHECKLIST_FAQS = [
  {
    question: 'What is real estate SEO?',
    answer:
      'Real estate SEO is the work of making your website easy to find for people looking to buy, sell, rent or find an agent, including local pages, a strong Google Business Profile and technical health.',
  },
  {
    question: 'How often should I update pages?',
    answer:
      'Review key pages regularly and update area pages when market conditions or your activity change. Fix technical issues as they appear.',
  },
  {
    question: 'Which schema types apply?',
    answer:
      'Common choices include Organization, LocalBusiness and RealEstateAgent, plus BreadcrumbList. Use only markup that matches visible page content and validate it in Google’s Rich Results Test.',
  },
];

const CHECKLIST_BACKDROPS = [
  {
    id: 'real-estate-checklist',
    label: 'Real Estate SEO & Appraisal Visibility',
    imageUrl: '/real-estate.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_60%_75%,rgba(16,185,129,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(45,212,191,0.22),transparent_58%)]',
    paneStrokeA: 'rgba(110,231,183,0.25)',
    paneStrokeB: 'rgba(94,234,212,0.22)',
  },
  {
    id: 'search-checklist-audit',
    label: '25-Step Search Audit & Execution',
    imageUrl: '/seo.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_60%_75%,rgba(45,212,191,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(59,130,246,0.20),transparent_58%)]',
    paneStrokeA: 'rgba(94,234,212,0.25)',
    paneStrokeB: 'rgba(147,197,253,0.22)',
  },
];

export default function RealEstateChecklistPage() {
  const [checked, setChecked] = useState({});

  const toggleItem = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAll = () => {
    setChecked({});
  };

  const totalItems = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const progressPct = Math.round((totalChecked / totalItems) * 100);

  return (
    <>
      <SEOHead
        title="Real Estate SEO Checklist: 25 Steps for Agents"
        description="A practical real estate SEO checklist for agents: Google Business Profile, suburb pages, schema and reviews. Download the printable version."
        path="/blog/real-estate-seo-checklist/"
        faqs={CHECKLIST_FAQS}
      />

      <HeroSection
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog/' },
          { label: 'Checklist' },
        ]}
        eyebrow="Resource · Real Estate SEO Checklist"
        iconKey="real-estate"
        title="Real Estate SEO Checklist"
        highlight="for Agents"
        description="Portals handle listings. Your website should win the searches that lead to appraisals, valuations and instructions across 25 practical steps."
        primaryCta={{ label: 'Get a Real Estate Growth Plan', href: '#growth-review-form' }}
        secondaryCta={{ label: 'Explore Real Estate Hub', to: '/industries/real-estate/' }}
        backdrops={CHECKLIST_BACKDROPS}
      />

      <section className="py-12 sm:py-16 bg-brand-surface">
        <div className="max-w-4xl px-4 mx-auto space-y-6 sm:space-y-8 sm:px-6 lg:px-8">
          {/* Interactive Progress & Print Bar */}
          <div className="p-4 bg-white border sm:p-5 rounded-2xl border-slate-200/80 shadow-glass print:hidden">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                  Interactive Audit Progress
                </div>
                <div className="text-sm font-bold sm:text-base text-brand-ink">
                  {totalChecked} of {totalItems} steps completed ({progressPct}%)
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {totalChecked > 0 && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Checklist</span>
                </button>
              </div>
            </div>

            <div className="w-full h-2 mt-3.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full transition-all duration-300 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {CHECKLIST_GROUPS.map((group, idx) => (
            <ReachReveal
              key={group.id}
              delay={idx * 0.05}
              className="overflow-hidden bg-white border rounded-2xl border-slate-200/80 shadow-glass"
            >
              <div className="flex flex-col justify-between gap-4 p-5 border-b sm:p-6 sm:flex-row sm:items-center bg-slate-50/70 border-slate-100">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-700">
                    {group.tag}
                  </span>
                  <h2 className="mt-0.5 text-xl font-bold sm:text-2xl text-brand-ink">
                    {group.heading}
                  </h2>
                </div>

                {group.image && (
                  <div className="w-full h-24 overflow-hidden border rounded-xl sm:w-32 sm:h-20 border-slate-200/80 shrink-0">
                    <img
                      src={group.image}
                      alt={group.heading}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
              </div>

              <div className="p-4 space-y-2 sm:p-6">
                {group.items.map((text, itemIdx) => {
                  const key = `${group.id}-${itemIdx}`;
                  const isDone = !!checked[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleItem(key)}
                      className={`flex items-start w-full gap-3 p-3 text-left transition-colors rounded-xl ${
                        isDone ? 'bg-emerald-50/50' : 'hover:bg-teal-50/50'
                      }`}
                    >
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          isDone ? 'line-through text-slate-400' : 'text-slate-700'
                        }`}
                      >
                        {text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </ReachReveal>
          ))}

          {/* Help & Market Links Card with Visual */}
          <div className="overflow-hidden border bg-emerald-50/80 border-emerald-200 rounded-2xl shadow-glass">
            <div className="aspect-[21/9] w-full overflow-hidden border-b border-emerald-200/70">
              <img
                src="/multi-market.jpg"
                alt="Property markets across Australia, UK, Dubai, and Pakistan"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="p-5 space-y-4 sm:p-7">
              <h2 className="text-xl font-bold sm:text-2xl text-brand-ink">Want help with this?</h2>
              <p className="text-sm leading-relaxed sm:text-base text-slate-700">
                Our team can review your site against this checklist and tell you where to start. If you serve a
                specific market, see our pages for Australia, the UK, Dubai and Pakistan.
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3 text-xs font-semibold">
                <Link
                  to="/australia/real-estate-seo/"
                  className="px-3.5 py-2 rounded-lg bg-white text-brand-ink border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  Australia →
                </Link>
                <Link
                  to="/uk/estate-agent-seo/"
                  className="px-3.5 py-2 rounded-lg bg-white text-brand-ink border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  UK →
                </Link>
                <Link
                  to="/uae/real-estate-seo-dubai/"
                  className="px-3.5 py-2 rounded-lg bg-white text-brand-ink border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  Dubai →
                </Link>
                <Link
                  to="/pakistan/real-estate-seo/"
                  className="px-3.5 py-2 rounded-lg bg-white text-brand-ink border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  Pakistan →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        items={CHECKLIST_FAQS}
        ctaLabel="Get a Real Estate Growth Plan"
        ctaTo="#growth-review-form"
      />
      <LeadFormBand
        heading="Want help with this checklist?"
        copy="Share your website and target areas. We will review your visibility and suggest where to start."
        ctaLabel="Get a Real Estate Growth Plan"
        defaultIndustry="Real Estate"
      />
    </>
  );
}