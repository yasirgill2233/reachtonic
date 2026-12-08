import React from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import { NAVIGATION, SITE_CONFIG } from '../../data/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-brand-ink text-slate-300 border-t border-slate-800 no-print">
      {/* Top CTA Strip */}
      <div className="border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready for more reach?
            </h2>
            <p className="text-slate-400 mt-1 text-sm sm:text-base">
              Book a free growth review. No obligation, plain-English priorities.
            </p>
          </div>
          <Link
            to="/contact/"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold text-brand-ink bg-brand-mint hover:bg-brand-teal hover:text-white transition-all"
          >
            Book a Free Growth Review
          </Link>
        </div>
      </div>

      {/* Main Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <BrandLogo darkText={false} />
          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            More Reach. Better Results. A full-service digital marketing and creative agency built for real estate agencies and boutique law firms.
          </p>
          <div className="text-xs text-slate-400 space-y-1 pt-2">
            {SITE_CONFIG.email && (
              <div>
                Email:{' '}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-mint hover:underline">
                  {SITE_CONFIG.email}
                </a>
              </div>
            )}
            {SITE_CONFIG.phone && <div>Phone / WhatsApp: {SITE_CONFIG.phone}</div>}
            {SITE_CONFIG.address && <div>Office: {SITE_CONFIG.address}</div>}
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Services</h3>
          <ul className="space-y-2.5 text-sm">
            {NAVIGATION.services.slice(1).map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-brand-mint transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries & Markets */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Industries & Markets</h3>
          <ul className="space-y-2.5 text-sm">
            {NAVIGATION.industries.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="hover:text-brand-mint transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-slate-800 text-xs text-slate-400">
              Australia • New Zealand • UK • USA • UAE • Pakistan
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Company</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about/" className="hover:text-brand-mint transition-colors">About</Link></li>
            {SITE_CONFIG.features.showCaseStudies && (
              <li><Link to="/case-studies/" className="hover:text-brand-mint transition-colors">Case Studies</Link></li>
            )}
            <li><Link to="/blog/" className="hover:text-brand-mint transition-colors">Insights</Link></li>
            <li><Link to="/contact/" className="hover:text-brand-mint transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© 2026 ReachTonic. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <Link to="/contact/" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/contact/" className="hover:text-slate-300">Terms</Link>
            <Link to="/contact/" className="hover:text-slate-300">Cookie Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}