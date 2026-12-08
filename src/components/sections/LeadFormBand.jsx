import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const COUNTRIES = [
  'Australia',
  'New Zealand',
  'United Kingdom',
  'United States',
  'UAE',
  'Pakistan',
  'Other',
];

export default function LeadFormBand({
  heading = 'Ready for more reach and better results?',
  copy = 'Tell us about your business and where enquiries come from today. We will review your site and search visibility and reply with a short list of priorities.',
  ctaLabel = 'Send my review request',
  defaultCountry = '',
  defaultIndustry = '',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    website: '',
    industry: defaultIndustry || '',
    country: defaultCountry || '',
    goal: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultCountry) {
      setForm((prev) => ({ ...prev, country: defaultCountry }));
    }
    if (defaultIndustry) {
      setForm((prev) => ({ ...prev, industry: defaultIndustry }));
    }
  }, [defaultCountry, defaultIndustry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="growth-review-form" className="py-20 bg-reach-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-mint">
            Free Growth Review
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">{heading}</h2>
          <p className="text-slate-300 text-base leading-relaxed">{copy}</p>
          <p className="text-xs text-slate-400 pt-2">
            No obligation. Plain-English priorities tailored to your market and sector.
          </p>
        </div>

        <div className="lg:col-span-7 bg-white text-brand-ink rounded-2xl p-6 sm:p-8 shadow-2xl">
          {submitted ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-brand-tint text-brand-teal flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-brand-ink">Review request received</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Thank you, {form.name || 'there'}. We will review{' '}
                <span className="font-semibold text-brand-ink">{form.website || 'your website'}</span> and reply within{' '}
                <span className="font-semibold text-brand-teal">{SITE_CONFIG.responseTime}</span> with a short list of
                priorities and next steps.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', website: '', industry: defaultIndustry, country: defaultCountry, goal: '' });
                }}
                className="text-sm font-semibold text-brand-teal hover:underline"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Work email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Website *
                </label>
                <input
                  type="url"
                  name="website"
                  required
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Industry *
                </label>
                <select
                  name="industry"
                  required
                  value={form.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-teal"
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
                  name="country"
                  required
                  value={form.country}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-teal"
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  What would you like to improve? *
                </label>
                <input
                  type="text"
                  name="goal"
                  required
                  value={form.goal}
                  onChange={handleChange}
                  placeholder="e.g. Organic enquiries, local SEO, new website"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-brand-teal hover:bg-brand-blue transition-all shadow-sm"
                >
                  {ctaLabel}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}