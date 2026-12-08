import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import LeadFormBand from '../components/sections/LeadFormBand';
import {
  ColoredIconBadge,
  ReachReveal,
  ReachCard,
  ReachAmbientRings,
  REACH_EASE,
} from '../components/common/MotionIcons';
import { NAVIGATION } from '../data/siteConfig';
import HeroSection from '../components/sections/HeroSection';

const PRINCIPLES = [
  { title: 'Specialise', theme: 'teal', desc: 'We learn two sectors deeply before we try to serve everyone.' },
  { title: 'Be honest', theme: 'amber', desc: 'No guaranteed rankings, no invented numbers.' },
  { title: 'Build to last', theme: 'blue', desc: 'Sites and campaigns you own and understand.' },
  { title: 'Report plainly', theme: 'violet', desc: 'Enquiries, sources and next steps.' },
];

const ABOUT_FAQS = [
  { question: 'Where is ReachTonic based?', answer: 'ReachTonic serves clients across Australia, New Zealand, the United Kingdom, the United States, the UAE and Pakistan, with verified office details published once confirmed.' },
  { question: 'Who will I work with?', answer: 'You will have a named lead and a small team across strategy, creative and delivery.' },
  { question: 'Do you work with businesses outside real estate and law?', answer: 'Our focus is real estate agencies and boutique law firms. We take on other service businesses where our approach fits.' },
];

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About ReachTonic | Digital Marketing & Creative Agency"
        description="ReachTonic is a full-service digital marketing and creative agency focused on real estate and boutique law firms. Meet the team and see how we work."
        path="/about/"
        faqs={ABOUT_FAQS}
      />

      <HeroSection
  breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About' }]}
  eyebrow="More Reach for Businesses That Deserve It"
  iconKey="growth"
  title="About"
  highlight="ReachTonic"
  description="We help ambitious real estate agencies and boutique law firms be found, chosen and trusted across Australia, New Zealand, the UK, the USA, the UAE and Pakistan."
  primaryCta={{ label: 'Book a Free Growth Review', href: '#growth-review-form' }}
  secondaryCta={{ label: 'Explore Our Services', to: '/services/' }}
/>

      <section className="py-20 bg-white">
        <div className="grid items-center grid-cols-1 gap-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
          <ReachReveal className="space-y-4 lg:col-span-7">
            <h2 className="text-3xl font-bold sm:text-4xl text-brand-ink">Marketing should be easy to understand</h2>
            <p className="text-base leading-relaxed text-slate-600">
              Too many businesses buy marketing they cannot read. We built ReachTonic around plain-English plans, one
              accountable team and reporting that connects work to enquiries.
            </p>
          </ReachReveal>
          <ReachReveal delay={0.1} className="lg:col-span-5">
            <blockquote className="p-6 text-base font-semibold border-l-4 border-teal-600 rounded-2xl bg-teal-50/80 text-brand-ink font-display">
              “State what we do and how we measure it—plain English, clear priorities and no invented numbers.”
            </blockquote>
          </ReachReveal>
        </div>
      </section>

      <section className="py-20 border-t bg-brand-surface border-slate-200/70">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold sm:text-4xl text-brand-ink">How we work</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <ReachCard key={p.title} theme={p.theme} delay={i * 0.06} className="p-6 bg-white border rounded-2xl border-slate-200/80">
                <span className="inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-brand-ink">{p.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{p.desc}</p>
              </ReachCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="grid grid-cols-1 gap-12 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold sm:text-3xl text-brand-ink">Search, ads, web, content, social and creative</h2>
            <p className="text-sm text-slate-600">Six services that work as one plan.</p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {NAVIGATION.services.slice(1).map((s) => (
                <Link key={s.path} to={s.path} className="p-3.5 rounded-xl bg-brand-surface border border-slate-200/80 text-sm font-semibold text-brand-ink hover:border-teal-500 transition-colors">
                  {s.label}
                </Link>
              ))}
            </div>
            <Link to="/services/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 pt-2">
              View services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold sm:text-3xl text-brand-ink">Working across six markets</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Australia, New Zealand, United Kingdom, United States, UAE, Pakistan. We tailor strategy to local search
              behaviour and rules.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {['Australia', 'New Zealand', 'United Kingdom', 'United States', 'UAE', 'Pakistan'].map((m) => (
                <span key={m} className="px-4 py-2 text-xs font-semibold text-teal-800 border border-teal-200 rounded-full bg-teal-50">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion items={ABOUT_FAQS} />
      <LeadFormBand heading="Let’s talk about your growth" copy="Tell us where you are and where you want to be. We will review your marketing and reply with clear next steps." />
    </>
  );
}