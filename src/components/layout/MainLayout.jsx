import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function MainLayout({ children }) {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setShowStickyBar(window.scrollY > 420);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-ink">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />

      {/* Mobile Sticky CTA after first scroll (Document Rule 3.6) */}
      {showStickyBar && pathname !== '/contact/' && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 shadow-lg no-print">
          <Link
            to="/contact/"
            className="block w-full text-center py-2.5 rounded-full text-sm font-semibold text-white bg-brand-teal"
          >
            Book a Free Growth Review
          </Link>
        </div>
      )}
    </div>
  );
}