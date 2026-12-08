import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { NAVIGATION, SITE_CONFIG } from '../../data/siteConfig';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState('services');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const visibleMarkets = NAVIGATION.markets.map((m) => ({
    ...m,
    links: m.links.filter((l) => SITE_CONFIG.features.showPhase3 || l.phase < 3),
  }));

  const toggleAccordion = (key) => {
    setMobileAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="flex items-center justify-between h-20 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <Link to="/" aria-label="ReachTonic Home" className="shrink-0">
            <BrandLogo darkText={true} />
          </Link>

          {/* Desktop Nav */}
          <nav className="items-center hidden text-sm font-medium lg:flex gap-7 text-brand-ink">
            {/* Services Dropdown */}
            <div
              className="relative py-6"
              onMouseEnter={() => setActiveMenu('services')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <Link to="/services/" className="inline-flex items-center gap-1 transition-colors hover:text-brand-teal">
                Services <ChevronDown className="w-4 h-4 opacity-70" />
              </Link>
              {activeMenu === 'services' && (
                <div className="absolute left-0 top-full w-[540px] bg-white rounded-2xl border border-slate-200/90 shadow-xl p-5 grid grid-cols-2 gap-2">
                  {NAVIGATION.services.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="p-3 transition-colors group rounded-xl hover:bg-brand-tint/60"
                    >
                      <div className="flex items-center justify-between font-semibold font-display text-brand-ink group-hover:text-brand-teal">
                        {item.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div
              className="relative py-6"
              onMouseEnter={() => setActiveMenu('industries')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button type="button" className="inline-flex items-center gap-1 transition-colors hover:text-brand-teal">
                Industries <ChevronDown className="w-4 h-4 opacity-70" />
              </button>
              {activeMenu === 'industries' && (
                <div className="absolute left-0 p-4 space-y-1 bg-white border shadow-xl top-full w-80 rounded-2xl border-slate-200/90">
                  {NAVIGATION.industries.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block p-3 transition-colors rounded-xl hover:bg-brand-tint/60"
                    >
                      <div className="font-semibold font-display text-brand-ink hover:text-brand-teal">
                        {item.label}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Markets Dropdown */}
            <div
              className="relative py-6"
              onMouseEnter={() => setActiveMenu('markets')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button type="button" className="inline-flex items-center gap-1 transition-colors hover:text-brand-teal">
                Markets <ChevronDown className="w-4 h-4 opacity-70" />
              </button>
              {activeMenu === 'markets' && (
                <div className="absolute -left-24 top-full w-[640px] bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 grid grid-cols-3 gap-5">
                  {visibleMarkets.map((group) => (
                    <div key={group.code}>
                      <div className="mb-2 text-xs font-bold tracking-wider uppercase text-brand-teal">
                        {group.country}
                      </div>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={link.path}>
                            <Link
                              to={link.path}
                              className="text-xs text-slate-600 hover:text-brand-ink hover:underline block py-0.5"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {SITE_CONFIG.features.showCaseStudies && (
              <Link to="/case-studies/" className="transition-colors hover:text-brand-teal">
                Case Studies
              </Link>
            )}

            <Link to="/about/" className="transition-colors hover:text-brand-teal">
              About
            </Link>
            <Link to="/blog/" className="transition-colors hover:text-brand-teal">
              Insights
            </Link>
            <Link to="/contact/" className="transition-colors hover:text-brand-teal">
              Contact
            </Link>
          </nav>

          {/* Right CTA & Mobile Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/contact/"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-teal hover:bg-brand-blue transition-all shadow-sm"
            >
              Book a Free Growth Review
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold transition-colors border rounded-full lg:hidden text-brand-ink border-slate-200 bg-slate-50/80 hover:bg-slate-100"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
            >
              <span className="text-xs tracking-wide uppercase">{mobileOpen ? 'Close' : 'Menu'}</span>
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Modern Slide-Over Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden no-print">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#050E16]/55 backdrop-blur-sm"
            />

            {/* Slide-In Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 bottom-0 right-0 flex flex-col w-full max-w-sm bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between h-20 px-5 border-b border-slate-100 shrink-0">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label="ReachTonic Home">
                  <BrandLogo darkText={true} />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2.5 rounded-full text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Accordion Content */}
              <div className="flex-1 px-5 py-5 space-y-3 overflow-y-auto">
                {/* Services Accordion */}
                <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('services')}
                    className="flex items-center justify-between w-full px-4 py-3.5 text-left"
                  >
                    <div>
                      <span className="text-sm font-bold font-display text-brand-ink">Services</span>
                      <span className="block text-[11px] text-slate-500">Growth, SEO, Paid & Web</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileAccordion === 'services' ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileAccordion === 'services' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden bg-white border-t border-slate-200/70"
                      >
                        <div className="p-2.5 space-y-1">
                          {NAVIGATION.services.map((s) => (
                            <Link
                              key={s.path}
                              to={s.path}
                              className="flex items-start justify-between gap-2 p-2.5 rounded-xl hover:bg-brand-tint/60 transition-colors group"
                            >
                              <div>
                                <div className="text-sm font-semibold text-brand-ink group-hover:text-brand-teal">
                                  {s.label}
                                </div>
                                {s.desc && (
                                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{s.desc}</p>
                                )}
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-teal shrink-0 mt-0.5" />
                            </Link>
                          ))}
                          <Link
                            to="/services/"
                            className="block px-3 py-2 mt-1 text-xs font-semibold text-center rounded-xl text-brand-teal bg-brand-tint/50 hover:bg-brand-tint"
                          >
                            View All Services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Industries Accordion */}
                <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('industries')}
                    className="flex items-center justify-between w-full px-4 py-3.5 text-left"
                  >
                    <div>
                      <span className="text-sm font-bold font-display text-brand-ink">Industries</span>
                      <span className="block text-[11px] text-slate-500">Sectors we specialize in</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileAccordion === 'industries' ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileAccordion === 'industries' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden bg-white border-t border-slate-200/70"
                      >
                        <div className="p-2.5 space-y-1">
                          {NAVIGATION.industries.map((ind) => (
                            <Link
                              key={ind.path}
                              to={ind.path}
                              className="flex items-start justify-between gap-2 p-2.5 rounded-xl hover:bg-brand-tint/60 transition-colors group"
                            >
                              <div>
                                <div className="text-sm font-semibold text-brand-ink group-hover:text-brand-teal">
                                  {ind.label}
                                </div>
                                {ind.desc && (
                                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{ind.desc}</p>
                                )}
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-teal shrink-0 mt-0.5" />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Markets Accordion */}
                <div className="overflow-hidden border rounded-2xl border-slate-200/80 bg-slate-50/50">
                  <button
                    type="button"
                    onClick={() => toggleAccordion('markets')}
                    className="flex items-center justify-between w-full px-4 py-3.5 text-left"
                  >
                    <div>
                      <span className="text-sm font-bold font-display text-brand-ink">Markets</span>
                      <span className="block text-[11px] text-slate-500">Cities & regions we serve</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                        mobileAccordion === 'markets' ? 'rotate-180 text-brand-teal' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileAccordion === 'markets' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden bg-white border-t border-slate-200/70"
                      >
                        <div className="p-3.5 space-y-3.5">
                          {visibleMarkets.map((m) => (
                            <div key={m.code}>
                              <div className="mb-1.5 text-[11px] font-bold tracking-wider uppercase text-brand-teal">
                                {m.country}
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {m.links.map((l) => (
                                  <Link
                                    key={l.path}
                                    to={l.path}
                                    className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-brand-tint hover:text-brand-ink rounded-lg transition-colors"
                                  >
                                    {l.label}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Quick Direct Links */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {SITE_CONFIG.features.showCaseStudies && (
                    <Link
                      to="/case-studies/"
                      className="flex items-center justify-between px-3.5 py-3 text-sm font-semibold border rounded-xl text-brand-ink border-slate-200/80 hover:border-brand-teal/40 hover:bg-brand-tint/40 transition-colors"
                    >
                      <span>Case Studies</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  )}
                  <Link
                    to="/about/"
                    className="flex items-center justify-between px-3.5 py-3 text-sm font-semibold border rounded-xl text-brand-ink border-slate-200/80 hover:border-brand-teal/40 hover:bg-brand-tint/40 transition-colors"
                  >
                    <span>About</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                  <Link
                    to="/blog/"
                    className="flex items-center justify-between px-3.5 py-3 text-sm font-semibold border rounded-xl text-brand-ink border-slate-200/80 hover:border-brand-teal/40 hover:bg-brand-tint/40 transition-colors"
                  >
                    <span>Insights</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                  <Link
                    to="/contact/"
                    className="flex items-center justify-between px-3.5 py-3 text-sm font-semibold border rounded-xl text-brand-ink border-slate-200/80 hover:border-brand-teal/40 hover:bg-brand-tint/40 transition-colors"
                  >
                    <span>Contact</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>
                </div>
              </div>

              {/* Sticky Bottom CTA Footer */}
              <div className="p-4 border-t bg-slate-50/90 border-slate-200/80 shrink-0">
                <Link
                  to="/contact/"
                  className="flex items-center justify-center w-full gap-2 py-3.5 text-sm font-semibold text-white rounded-full bg-brand-teal hover:bg-brand-blue transition-colors shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book a Free Growth Review</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}