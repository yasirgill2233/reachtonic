import React from 'react';
import { FileCheck2, Search, MessageSquareCheck, ArrowUpRight } from 'lucide-react';

export default function SampleReportMockup({ title = 'Monthly Report Structure' }) {
  const blocks = [
    {
      icon: MessageSquareCheck,
      label: '1. Enquiries Received',
      detail: 'Calls, forms, and WhatsApp enquiries grouped by source page—without invented figures.',
    },
    {
      icon: Search,
      label: '2. Where They Came From',
      detail: 'Organic search, paid search, local map listings, or referral paths traced cleanly.',
    },
    {
      icon: FileCheck2,
      label: '3. What We Changed',
      detail: 'Technical fixes shipped, pages published or updated, and search terms refined.',
    },
    {
      icon: ArrowUpRight,
      label: '4. What We Will Do Next',
      detail: 'Prioritised actions for the upcoming month based on real enquiry evidence.',
    },
  ];

  return (
    <div className="bg-brand-surface border border-slate-200/90 rounded-2xl p-6 shadow-glass">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-tint text-brand-teal mb-1">
            Sample format
          </span>
          <h3 className="text-lg font-bold text-brand-ink">{title}</h3>
        </div>
        <span className="text-xs text-slate-400">Illustrative layout only</span>
      </div>

      <div className="mt-5 space-y-3.5">
        {blocks.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.label} className="bg-white rounded-xl p-4 border border-slate-100 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-brand-tint flex items-center justify-center text-brand-teal shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm text-brand-ink">{b.label}</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{b.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}