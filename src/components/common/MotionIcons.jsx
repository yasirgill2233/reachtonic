import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MousePointerClick,
  Share2,
  Globe,
  FileText,
  Palette,
  Building2,
  Scale,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

export const REACH_EASE = [0.22, 1, 0.36, 1];

export const COLOR_THEMES = {
  teal: {
    badgeBg: 'bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-md shadow-teal-500/25',
    softBg: 'bg-teal-50 text-teal-600 border-teal-200/80',
    pill: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
    accentText: 'text-teal-600',
    topBorder: 'border-t-teal-500',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(13,148,136,0.22)]',
  },
  blue: {
    badgeBg: 'bg-gradient-to-br from-blue-600 to-indigo-500 text-white shadow-md shadow-blue-600/25',
    softBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
    pill: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    accentText: 'text-blue-600',
    topBorder: 'border-t-blue-600',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(37,99,235,0.22)]',
  },
  amber: {
    badgeBg: 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25',
    softBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    accentText: 'text-amber-600',
    topBorder: 'border-t-amber-500',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(245,158,11,0.22)]',
  },
  violet: {
    badgeBg: 'bg-gradient-to-br from-violet-600 to-purple-500 text-white shadow-md shadow-violet-600/25',
    softBg: 'bg-violet-50 text-violet-600 border-violet-200/80',
    pill: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
    accentText: 'text-violet-600',
    topBorder: 'border-t-violet-600',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(124,58,237,0.22)]',
  },
  emerald: {
    badgeBg: 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25',
    softBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    accentText: 'text-emerald-600',
    topBorder: 'border-t-emerald-500',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(16,185,129,0.22)]',
  },
  rose: {
    badgeBg: 'bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-md shadow-rose-500/25',
    softBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
    pill: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    accentText: 'text-rose-600',
    topBorder: 'border-t-rose-500',
    glow: 'hover:shadow-[0_18px_40px_-12px_rgba(244,63,94,0.22)]',
  },
};

export const SERVICE_ICON_MAP = {
  seo: { Icon: Search, theme: 'teal' },
  'meta-ads-ppc': { Icon: MousePointerClick, theme: 'amber' },
  'social-media-marketing': { Icon: Share2, theme: 'rose' },
  'web-design-development': { Icon: Globe, theme: 'blue' },
  'content-marketing': { Icon: FileText, theme: 'emerald' },
  'branding-creative': { Icon: Palette, theme: 'violet' },
  'real-estate': { Icon: Building2, theme: 'emerald' },
  'law-firms': { Icon: Scale, theme: 'blue' },
  growth: { Icon: TrendingUp, theme: 'teal' },
  trust: { Icon: ShieldCheck, theme: 'violet' },
  sparkles: { Icon: Sparkles, theme: 'amber' },
  check: { Icon: CheckCircle2, theme: 'emerald' },
};

export function ColoredIconBadge({ name = 'seo', size = 'md', animated = true }) {
  const entry = SERVICE_ICON_MAP[name] || SERVICE_ICON_MAP.seo;
  const palette = COLOR_THEMES[entry.theme] || COLOR_THEMES.teal;
  const Icon = entry.Icon;

  const dims =
    size === 'lg'
      ? 'w-14 h-14 rounded-2xl'
      : size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : 'w-12 h-12 rounded-xl';

  const iconDims = size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  if (!animated) {
    return (
      <div className={`${dims} ${palette.badgeBg} flex items-center justify-center shrink-0`}>
        <Icon className={iconDims} />
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: -4 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: REACH_EASE }}
      className={`${dims} ${palette.badgeBg} flex items-center justify-center shrink-0`}
    >
      <Icon className={iconDims} />
    </motion.div>
  );
}

export function ReachReveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: REACH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ReachCard({ children, theme = 'teal', delay = 0, className = '' }) {
  const palette = COLOR_THEMES[theme] || COLOR_THEMES.teal;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: REACH_EASE }}
      whileHover={{ y: -5, transition: { duration: 0.2, ease: REACH_EASE } }}
      className={`${palette.glow} transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function ReachAmbientRings({ offset = { x: 0, y: 0 } }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.22, 0.36, 0.22] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-teal-400/25 bg-gradient-to-tr from-teal-500/10 via-blue-500/5 to-transparent"
      />
      <motion.div
        animate={{ scale: [1.03, 0.98, 1.03], opacity: [0.3, 0.48, 0.3] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: `translate3d(${offset.x * 0.65}px, ${offset.y * 0.65}px, 0)` }}
        className="absolute -right-8 top-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-cyan-300/30"
      />
      <div className="absolute rounded-full -left-24 -top-24 w-80 h-80 bg-blue-600/15 blur-3xl" />
      <div className="absolute rounded-full right-1/3 -bottom-24 w-72 h-72 bg-teal-400/15 blur-3xl" />
    </div>
  );
}