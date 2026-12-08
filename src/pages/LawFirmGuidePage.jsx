import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import { ReachReveal } from '../components/common/MotionIcons';
import HeroSection from '../components/sections/HeroSection';

const GUIDE_SECTIONS = [
  {
    heading: 'Why legal SEO is different',
    body: 'Clients make high-stakes decisions and look for signs of expertise and trust. Search engines also apply higher standards to advice that affects people’s lives. Advertising rules limit what you can say.',
    image: '/boutique.jpg',
  },
  {
    heading: 'Build one strong page per practice area',
    body: 'Each page should explain who you help, how the process works, what clients should prepare and how to contact you. Avoid copying text between pages or cities. Add FAQs and a named lawyer.',
    image: '/content-creating.jpg',
  },
  {
    heading: 'Local search and your Google Business Profile',
    body: 'Claim your profile for each real office, use accurate categories, keep details consistent and respond to reviews professionally. Do not create profiles for locations where you have no office.',
    image: '/seo.jpg',
  },
  {
    heading: 'Experience, expertise and trust',
    body: 'Publish content written or reviewed by a lawyer, show author details and credentials, cite sources and update pages when law or practice changes.',
  },
  {
    heading: 'Ethical review requests',
    body: 'Ask satisfied clients for feedback in line with professional rules and never offer incentives. Respond without disclosing client information.',
  },
  {
    heading: 'Compliance checklist',
    body: 'Check advertising rules for your jurisdiction, avoid guarantees and comparative claims, and have a lawyer approve final copy.',
    isCallout: true,
  },
  {
    heading: 'Measure enquiries, not just traffic',
    body: 'Track calls and forms by page and source, and review monthly which practice areas produce suitable enquiries.',
  },
];

const GUIDE_FAQS = [
  {
    question: 'What is law firm SEO?',
    answer:
      'Law firm SEO is the practice of making a firm’s website easy to find in search results for clients looking for legal help, using practice-area pages, local search, content and technical optimisation.',
  },
  {
    question: 'How long does it take?',
    answer:
      'It varies with competition, starting position and activity. Most firms need several months of consistent work, and no one can guarantee rankings.',
  },
  {
    question: 'Do reviews matter for law firms?',
    answer:
      'Yes. Reviews influence how prospects judge a firm and can influence local search visibility. Collect them ethically and respond professionally.',
  },
];

const LAW_GUIDE_BACKDROPS = [
  {
    id: 'law-firm-guide-hero',
    label: 'Boutique Law Firm Advisory & Practice',
    imageUrl: '/boutique.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_60%_75%,rgba(59,130,246,0.24),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(99,102,241,0.22),transparent_58%)]',
    paneStrokeA: 'rgba(147,197,253,0.25)',
    paneStrokeB: 'rgba(165,180,252,0.22)',
  },
  {
    id: 'legal-search-visibility',
    label: 'Practice-Area Search & Authority',
    imageUrl: '/seo.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_60%_75%,rgba(45,212,191,0.22),transparent_55%),radial-gradient(ellipse_at_85%_95%,rgba(59,130,246,0.22),transparent_58%)]',
    paneStrokeA: 'rgba(94,234,212,0.25)',
    paneStrokeB: 'rgba(147,197,253,0.22)',
  },
];

export default function LawFirmGuidePage() {
  return (
    <>
      <SEOHead
        title="Law Firm SEO Guide: Get Found by the Right Clients"
        description="A plain-English law firm SEO guide: practice-area pages, local search, E-E-A-T and compliance. Learn what to do first."
        path="/blog/law-firm-seo-guide/"
        faqs={GUIDE_FAQS}
      />

      <HeroSection
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog/' },
          { label: 'Guide' },
        ]}
        eyebrow="Resource · Law Firm SEO Guide"
        iconKey="law-firms"
        title="The Law Firm"
        highlight="SEO Guide"
        description="Boutique law firms win work through reputation. Search is where many clients check that reputation—learn what to do first, and what to avoid."
        primaryCta={{ label: 'Book a Law Firm Consultation', href: '#growth-review-form' }}
        secondaryCta={{ label: 'Explore Law Firms Hub', to: '/industries/law-firms/' }}
        backdrops={LAW_GUIDE_BACKDROPS}
      />

      <section className="py-12 sm:py-16 bg-brand-surface">
        <div className="max-w-4xl px-4 mx-auto space-y-6 sm:px-6 lg:px-8">
          {GUIDE_SECTIONS.map((sec, idx) => (
            <ReachReveal
              key={sec.heading}
              delay={idx * 0.05}
              className={`rounded-2xl p-5 sm:p-8 border shadow-glass ${
                sec.isCallout
                  ? 'bg-blue-50/80 border-blue-200'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2.5 flex-1">
                  <span className="inline-block font-display text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/80">
                    0{idx + 1}
                  </span>
                  <h2 className="flex items-start gap-2 text-xl font-bold sm:text-2xl text-brand-ink">
                    {sec.isCallout && (
                      <ShieldCheck className="w-5 h-5 mt-0.5 text-blue-600 shrink-0" />
                    )}
                    <span>{sec.heading}</span>
                  </h2>
                  <p className="text-sm leading-relaxed sm:text-base text-slate-600">
                    {sec.body}
                  </p>
                </div>

                {sec.image && (
                  <div className="w-full h-32 overflow-hidden border rounded-xl sm:w-36 sm:h-24 border-slate-200/80 shrink-0">
                    <img
                      src={sec.image}
                      alt={sec.heading}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
              </div>
            </ReachReveal>
          ))}

          <div className="flex flex-col justify-between gap-4 p-5 bg-white border sm:p-6 sm:flex-row sm:items-center rounded-2xl border-slate-200/80 shadow-glass">
            <div className="text-sm font-medium text-slate-700">
              Explore sector & service pages:
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-semibold text-teal-600 sm:gap-4">
              <Link to="/industries/law-firms/" className="hover:underline">
                Law Firms Hub →
              </Link>
              <Link to="/services/seo/" className="hover:underline">
                SEO Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion
        items={GUIDE_FAQS}
        ctaLabel="Book a Law Firm Consultation"
        ctaTo="#growth-review-form"
      />
      <LeadFormBand
        heading="Want to review your firm’s search visibility?"
        copy="Share your practice areas and target locations. We will outline clear next steps."
        ctaLabel="Book a Law Firm Consultation"
        defaultIndustry="Law Firm"
      />
    </>
  );
}