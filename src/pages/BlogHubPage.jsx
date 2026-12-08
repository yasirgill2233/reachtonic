import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, CheckCircle2, X, BookOpen } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import FAQAccordion from '../components/sections/FAQAccordion';
import { ColoredIconBadge, ReachCard } from '../components/common/MotionIcons';
import HeroSection from '../components/sections/HeroSection';

const GUIDES = [
  {
    title: 'Real Estate SEO Checklist: 25 steps for agents',
    path: '/blog/real-estate-seo-checklist/',
    category: 'Real Estate',
    iconKey: 'real-estate',
    theme: 'emerald',
    readTime: '7 min read',
    summary:
      'A practical 25-step checklist across foundations, Google Business Profile, suburb pages, page quality and enquiry tracking.',
  },
  {
    title: 'The Law Firm SEO Guide',
    path: '/blog/law-firm-seo-guide/',
    category: 'Law Firms',
    iconKey: 'law-firms',
    theme: 'blue',
    readTime: '8 min read',
    summary:
      'How boutique firms structure practice-area pages, local listings, E-E-A-T and compliance review.',
  },
];

const CATEGORIES = ['All', 'Real Estate', 'Law Firms', 'SEO', 'Web'];

const BLOG_FAQS = [
  {
    question: 'Who writes the guides?',
    answer:
      'Guides are written and reviewed around practical search and sector workflows, with named authors and reviewers added once confirmed.',
  },
  {
    question: 'How often do you publish?',
    answer:
      'We publish when we have a thorough, practical guide ready rather than posting filler.',
  },
  {
    question: 'Can I request a topic?',
    answer:
      'Yes. Use the contact form or growth review form and mention the topic you would like covered.',
  },
];

export default function BlogHubPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filtered = GUIDES.filter((g) => {
    const matchesCat = activeCategory === 'All' || g.category === activeCategory;
    const matchesQuery =
      !query.trim() ||
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.summary.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('All');
  };

  return (
    <>
      <SEOHead
        title="Digital Marketing Insights | ReachTonic Blog"
        description="Practical guides on SEO, paid search, websites and content for real estate agencies and boutique law firms from the ReachTonic team."
        path="/blog/"
        faqs={BLOG_FAQS}
      />

      <HeroSection
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
        eyebrow="Practical Marketing for Property & Legal"
        iconKey="content-marketing"
        title="Insights &"
        highlight="Guides"
        description="Guides for agencies, agents and boutique law firms. Written to be used, not just read."
        primaryCta={{ label: 'Read Real Estate Checklist', to: '/blog/real-estate-seo-checklist/' }}
        secondaryCta={{ label: 'Read Law Firm Guide', to: '/blog/law-firm-seo-guide/' }}
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-brand-surface">
        <div className="px-4 mx-auto space-y-12 sm:space-y-16 max-w-7xl sm:px-6 lg:px-8">
          {/* Featured "Start Here" Guides */}
          <div>
            <div className="mb-6">
              <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
                Featured Playbooks
              </span>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl text-brand-ink">Start here</h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2">
              {GUIDES.map((g, idx) => (
                <ReachCard
                  key={g.path}
                  theme={g.theme}
                  delay={idx * 0.08}
                  className="flex flex-col justify-between p-5 space-y-5 bg-white border sm:p-7 rounded-2xl border-slate-200/80 shadow-glass"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                      <ColoredIconBadge name={g.iconKey} size="md" />
                      <span className="px-3 py-1 text-xs font-semibold text-teal-700 rounded-full bg-teal-50">
                        {g.category} · {g.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug sm:text-xl text-brand-ink">
                      <Link to={g.path} className="transition-colors hover:text-teal-700">
                        {g.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{g.summary}</p>
                  </div>

                  <div className="pt-1">
                    <Link
                      to={g.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-blue-600 transition-colors"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </ReachCard>
              ))}
            </div>
          </div>

          {/* Filterable Latest Articles */}
          <div>
            <div className="flex flex-col gap-4 pb-5 mb-6 border-b border-slate-200/70 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="text-[11px] font-bold tracking-wider uppercase text-blue-700">
                  Browse Library
                </span>
                <h2 className="mt-1 text-2xl font-bold text-brand-ink">Latest guides</h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {/* Search Input */}
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 -translate-y-1/2 pointer-events-none text-slate-400 left-3.5 top-1/2 absolute" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search guides..."
                    aria-label="Search guides"
                    className="w-full py-2.5 pl-10 pr-9 text-base transition-colors bg-white border rounded-full border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="p-1 -translate-y-1/2 rounded-full text-slate-400 hover:text-slate-600 right-2.5 top-1/2 absolute"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Category Filter Pills (Mobile horizontal scroll) */}
                <div className="flex items-center gap-2 pb-1 overflow-x-auto sm:pb-0 no-scrollbar">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setActiveCategory(c)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                        activeCategory === c
                          ? 'bg-teal-600 text-white shadow-sm'
                          : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-500'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="space-y-3.5">
                {filtered.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex flex-col justify-between gap-4 p-5 transition-all bg-white border group rounded-2xl border-slate-200/80 sm:flex-row sm:items-center hover:border-teal-500 hover:shadow-sm"
                  >
                    <div className="max-w-2xl space-y-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-teal-600">
                        <span>{item.category}</span>
                        <span>·</span>
                        <span className="font-medium text-slate-500">{item.readTime}</span>
                      </div>
                      <div className="text-base font-bold transition-colors font-display sm:text-lg text-brand-ink group-hover:text-teal-700">
                        {item.title}
                      </div>
                      <p className="text-xs leading-relaxed sm:text-sm text-slate-600 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-teal-700 shrink-0">
                      <span>Read article</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 space-y-3 text-center bg-white border rounded-2xl border-slate-200/80">
                <div className="flex items-center justify-center mx-auto rounded-full w-11 h-11 bg-slate-100 text-slate-500">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-brand-ink">No matching guides yet</h3>
                <p className="max-w-md mx-auto text-xs sm:text-sm text-slate-500">
                  We haven&apos;t published a guide under this filter yet. Try clearing your filters or request a topic via our contact page.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 text-xs font-semibold text-teal-700 transition-colors border border-teal-200 rounded-full bg-teal-50/70 hover:bg-teal-100"
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 bg-white border-t sm:py-16 border-slate-100">
        <div className="max-w-3xl px-4 mx-auto space-y-4 text-center sm:px-6 lg:px-8">
          <span className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
            Occasional Dispatch
          </span>
          <h2 className="text-2xl font-bold sm:text-3xl text-brand-ink">Get new guides by email</h2>
          <p className="max-w-md mx-auto text-sm leading-relaxed text-slate-600">
            One email when we publish something worth reading. No spam, no weekly filler.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-teal-700 border border-teal-200 rounded-2xl bg-teal-50/80">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed. We will email you when new guides are published.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="flex flex-col max-w-md gap-3 pt-2 mx-auto sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-grow px-4 py-3 text-base transition-colors border rounded-xl border-slate-200 sm:text-sm text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 text-sm font-semibold text-white transition-all shadow-sm sm:w-auto rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <FAQAccordion items={BLOG_FAQS} />
    </>
  );
}