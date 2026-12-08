import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import SampleReportMockup from '../components/sections/SampleReportMockup';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import { ColoredIconBadge, ReachReveal, ReachAmbientRings, REACH_EASE } from '../components/common/MotionIcons';
import HeroSection from '../components/sections/HeroSection';

const CASE_FAQS = [
  {
    question: 'Can I speak to a client?',
    answer: 'Where a client agrees, we can arrange a reference.',
  },
  {
    question: 'What results do you report?',
    answer: 'Enquiries, their source, visibility for priority searches and changes made, with data sources stated.',
  },
  {
    question: 'Do you publish client names?',
    answer: 'Only with written approval.',
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <SEOHead
        title="Case Studies | ReachTonic Digital Marketing Results"
        description="See how ReachTonic plans, delivers and measures digital marketing for real estate and law firms. Real client work, with sources for every result."
        path="/case-studies/"
        faqs={CASE_FAQS}
      />

      <HeroSection
  breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Case Studies' }]}
  eyebrow="Verified Proof Standards"
  iconKey="trust"
  title="Work We Can"
  highlight="Stand Behind"
  description="Every case study shows the client, the problem, what we did, the timeframe and the measured result with its source. If we cannot verify a number, it is not published."
  primaryCta={{ label: 'Book a Free Growth Review', href: '#growth-review-form' }}
  secondaryCta={{ label: 'See Our Services', to: '/services/' }}
/>

      <section className="py-20 bg-brand-surface">
        <div className="px-4 mx-auto space-y-12 max-w-7xl sm:px-6 lg:px-8">
          <ReachReveal className="p-8 space-y-3 bg-white border rounded-2xl border-slate-200/80 shadow-glass">
            <h2 className="text-2xl font-bold text-brand-ink">Selected client work</h2>
            <p className="text-sm leading-relaxed sm:text-base text-slate-600">
              Approved client case studies are published here with written consent, scope, timeframe and sourced metrics.
              We do not publish placeholder studies or invented figures.
            </p>
          </ReachReveal>

          <ReachReveal delay={0.08} className="p-8 space-y-4 bg-white border rounded-2xl border-slate-200/80 shadow-glass">
            <h2 className="text-2xl font-bold text-brand-ink">Inside a case study</h2>
            <p className="text-sm text-slate-600">
              Challenge · Approach · What we did · Results with sources and dates · Client quote (approved only) · Next
              steps.
            </p>
            <div className="pt-2">
              <Link to="/contact/" className="text-sm font-semibold text-teal-600 hover:underline">
                Book a Free Growth Review →
              </Link>
            </div>
          </ReachReveal>

          <div className="grid items-center grid-cols-1 gap-10 lg:grid-cols-12">
            <ReachReveal className="space-y-4 lg:col-span-6">
              <h2 className="text-3xl font-bold text-brand-ink">How we measure results</h2>
              <p className="text-sm leading-relaxed sm:text-base text-slate-600">
                Every report covers enquiries, sources, changes made and next priorities. Targets are agreed at the start
                and reviewed monthly.
              </p>
            </ReachReveal>
            <ReachReveal delay={0.1} className="lg:col-span-6">
              <SampleReportMockup title="Standard Reporting Format" />
            </ReachReveal>
          </div>
        </div>
      </section>

      <FAQAccordion items={CASE_FAQS} />
      <LeadFormBand />
    </>
  );
}