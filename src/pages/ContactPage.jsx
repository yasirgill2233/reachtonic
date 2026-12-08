import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Phone, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import { SITE_CONFIG } from '../data/siteConfig';
import HeroSection from '../components/sections/HeroSection';

const SERVICE_OPTIONS = [
  'SEO Services',
  'Meta Ads & PPC',
  'Web Design & Development',
  'Social Media Marketing',
  'Content Marketing',
  'Branding & Creative',
];

const CONTACT_FAQS = [
  {
    question: 'Is the growth review really free?',
    answer: 'Yes. It is a no-obligation conversation and a short written summary of priorities.',
  },
  {
    question: 'How quickly will you reply?',
    answer: `We aim to reply within ${SITE_CONFIG.responseTime} with next steps.`,
  },
  {
    question: 'Do you work with clients outside my country?',
    answer:
      'Yes. We work with clients in Australia, New Zealand, the UK, the USA, the UAE and Pakistan, using remote calls and shared reporting.',
  },
];

const EXPECT_STEPS = [
  {
    step: '01',
    title: 'Website & Market Audit',
    desc: 'We read your request and review your current site, search reach, and competitors.',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200/80',
  },
  {
    step: '02',
    title: '30-Minute Strategy Call',
    desc: 'We walk through quick wins, bottlenecks, and realistic timelines together.',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  {
    step: '03',
    title: 'Written Priority Roadmap',
    desc: 'You receive a concise summary of next steps—completely free, with zero obligation.',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    industry: '',
    country: '',
    services: [],
    goal: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (srv) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(srv)
        ? prev.services.filter((item) => item !== srv)
        : [...prev.services, srv],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      website: '',
      industry: '',
      country: '',
      services: [],
      goal: '',
      consent: false,
    });
    setSubmitted(false);
  };

  return (
    <>
      <SEOHead
        title="Contact ReachTonic | Book a Free Growth Review"
        description="Contact ReachTonic to book a free growth review. Tell us about your business and we will reply with clear next steps and priorities."
        path="/contact/"
        faqs={CONTACT_FAQS}
      />

      <HeroSection
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Free Growth Review · No Obligation"
        iconKey="sparkles"
        title="Book Your Free"
        highlight="Growth Review"
        description="Tell us about your business. We will review your website and search visibility and reply with a short list of priorities."
        primaryCta={{ label: 'Fill Review Form Below', href: '#contact-form' }}
        secondaryCta={{ label: 'Explore Services', to: '/services/' }}
      />

      <section
        id="contact-form"
        className="py-12 sm:py-16 lg:py-20 bg-brand-surface scroll-mt-20"
      >
        <div className="grid items-start grid-cols-1 gap-8 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:gap-12 lg:grid-cols-12">
          {/* Form Column */}
          <div className="p-5 bg-white border sm:p-8 lg:p-10 lg:col-span-7 rounded-2xl border-slate-200/80 shadow-glass">
            {submitted ? (
              <div className="py-8 space-y-5 sm:py-12">
                <div className="flex items-center justify-center text-teal-600 border border-teal-200 w-14 h-14 rounded-2xl bg-teal-50">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold sm:text-3xl text-brand-ink">
                    Request submitted
                  </h2>
                  <p className="max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
                    Thank you{form.name ? `, ${form.name}` : ''}. Our team is reviewing your details and will reply within{' '}
                    <span className="font-semibold text-teal-700">{SITE_CONFIG.responseTime}</span> with clear next steps.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide uppercase transition-colors border rounded-full text-brand-ink border-slate-200 hover:bg-slate-50"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="pb-5 mb-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold sm:text-2xl text-brand-ink">
                    Tell us about your business
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed sm:text-sm text-slate-500">
                    Share a few details below so we can tailor your audit before we speak.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Phone or WhatsApp <span className="font-normal text-slate-400">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+61 400 000 000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Website URL *
                      </label>
                      <input
                        type="url"
                        required
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        placeholder="https://yourwebsite.com"
                        className="w-full px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Industry *
                      </label>
                      <select
                        required
                        value={form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                        className="w-full px-4 py-3 text-base transition-colors bg-white border rounded-xl border-slate-200 sm:text-sm text-brand-ink focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      >
                        <option value="">Select industry</option>
                        <option value="Real Estate">Real Estate</option>
                        <option value="Law Firm">Law Firm</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Country *
                      </label>
                      <select
                        required
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="w-full px-4 py-3 text-base transition-colors bg-white border rounded-xl border-slate-200 sm:text-sm text-brand-ink focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                      >
                        <option value="">Select country</option>
                        <option value="Australia">Australia</option>
                        <option value="New Zealand">New Zealand</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="UAE">UAE</option>
                        <option value="Pakistan">Pakistan</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-semibold tracking-wider uppercase text-slate-600">
                        Service Interest
                      </label>
                      <span className="text-[11px] text-slate-400">Select all that apply</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((srv) => {
                        const active = form.services.includes(srv);
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => toggleService(srv)}
                            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all ${
                              active
                                ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                                : 'bg-brand-surface text-slate-700 border-slate-200 hover:border-teal-500 hover:bg-white'
                            }`}
                          >
                            {srv}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      What would you like to improve? *
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Tell us about your current enquiries, target suburbs or practice areas, and growth goals..."
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                    />
                  </div>

                  <label className="flex items-start gap-3 p-3 text-xs leading-relaxed border cursor-pointer rounded-xl bg-slate-50/70 border-slate-200/70 text-slate-600">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="w-4 h-4 mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-600 shrink-0"
                    />
                    <span>
                      I agree to ReachTonic reviewing my enquiry in line with the{' '}
                      <Link to="/contact/" className="font-medium text-teal-700 underline hover:text-teal-800">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center w-full gap-2 px-7 py-3.5 text-sm font-semibold text-white transition-all rounded-full shadow-md sm:w-auto bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500"
                    >
                      <span>Send my review request</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <span className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 sm:justify-start">
                      <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                      <span>100% free · No sales pressure</span>
                    </span>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6 lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-5 space-y-5 bg-white border sm:p-7 rounded-2xl border-slate-200/80 shadow-glass">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
                  Simple 3-Step Process
                </span>
                <h2 className="mt-1 text-xl font-bold text-brand-ink">What to expect</h2>
              </div>

              <ol className="space-y-4">
                {EXPECT_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3.5">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 text-xs font-bold border rounded-xl shrink-0 mt-0.5 ${item.badgeClass}`}
                    >
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-brand-ink">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="p-5 space-y-4 bg-white border sm:p-7 rounded-2xl border-slate-200/80 shadow-glass">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
                  Direct Channels
                </span>
                <h2 className="mt-1 text-xl font-bold text-brand-ink">Other ways to reach us</h2>
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                {SITE_CONFIG.email && (
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-3 p-3 transition-colors border rounded-xl border-slate-100 bg-slate-50/60 hover:bg-brand-tint/40 hover:border-teal-200"
                  >
                    <Mail className="w-4 h-4 mt-0.5 text-teal-600 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                        Email
                      </div>
                      <div className="font-medium break-all text-brand-ink">{SITE_CONFIG.email}</div>
                    </div>
                  </a>
                )}

                {SITE_CONFIG.phone && (
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                    className="flex items-start gap-3 p-3 transition-colors border rounded-xl border-slate-100 bg-slate-50/60 hover:bg-brand-tint/40 hover:border-blue-200"
                  >
                    <Phone className="w-4 h-4 mt-0.5 text-blue-600 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                        Phone / WhatsApp
                      </div>
                      <div className="font-medium text-brand-ink">{SITE_CONFIG.phone}</div>
                    </div>
                  </a>
                )}

                {SITE_CONFIG.address && (
                  <div className="flex items-start gap-3 p-3 border rounded-xl border-slate-100 bg-slate-50/60">
                    <MapPin className="w-4 h-4 mt-0.5 text-amber-600 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                        Office
                      </div>
                      <div className="font-medium text-brand-ink">{SITE_CONFIG.address}</div>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 p-3 border rounded-xl border-slate-100 bg-slate-50/60">
                  <Clock className="w-4 h-4 mt-0.5 text-violet-600 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold tracking-wider uppercase text-slate-400">
                      Typical Response Time
                    </div>
                    <div className="font-medium text-brand-ink">{SITE_CONFIG.responseTime}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQAccordion heading="Before you send" items={CONTACT_FAQS} />
    </>
  );
}