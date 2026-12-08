import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ heading = 'Frequently asked questions', items = [], ctaLabel, ctaTo = '/contact/' }) {
  const [openIndex, setOpenIndex] = useState(0); // First item open per document rule

  if (!items || items.length === 0) return null;

  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-brand-ink mb-10">{heading}</h2>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-display font-semibold text-base sm:text-lg text-brand-ink hover:text-brand-teal transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-brand-teal transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {ctaLabel && (
          <div className="mt-8">
            <a
              href={ctaTo}
              className="inline-flex items-center font-semibold text-sm text-brand-teal hover:text-brand-blue transition-colors"
            >
              {ctaLabel} →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}