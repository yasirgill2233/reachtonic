import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe, BarChart3, MessageSquare } from 'lucide-react';
import { REACH_EASE } from '../common/MotionIcons';

const DEFAULT_HERO_BACKDROPS = [
  {
    id: 'digital-agency-growth',
    label: 'Digital Marketing & Growth Strategy',
    imageUrl: '/pexels-mikael-blomkvist-6476256.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_74%_36%,rgba(45,212,191,0.22),transparent_52%),radial-gradient(ellipse_at_88%_78%,rgba(59,130,246,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(94,234,212,0.24)',
    paneStrokeB: 'rgba(147,197,253,0.22)',
  },
  {
    id: 'meta-ads-campaigns',
    label: 'Meta Ads & Paid Acquisition',
    imageUrl: '/meta-ads.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_72%_34%,rgba(59,130,246,0.26),transparent_52%),radial-gradient(ellipse_at_86%_80%,rgba(16,185,129,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(147,197,253,0.26)',
    paneStrokeB: 'rgba(110,231,183,0.22)',
  },
  {
    id: 'web-design-development',
    label: 'Web Design & Development',
    imageUrl: '/pexels-pixabay-39559.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_74%_36%,rgba(45,212,191,0.25),transparent_52%),radial-gradient(ellipse_at_88%_78%,rgba(59,130,246,0.22),transparent_55%)]',
    paneStrokeA: 'rgba(94,234,212,0.26)',
    paneStrokeB: 'rgba(147,197,253,0.24)',
  },
  {
    id: 'branding-and-creative',
    label: 'Branding & Creative Direction',
    imageUrl: '/branding.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_75%_38%,rgba(245,158,11,0.20),transparent_52%),radial-gradient(ellipse_at_85%_80%,rgba(168,85,247,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(253,230,138,0.25)',
    paneStrokeB: 'rgba(216,180,254,0.24)',
  },
  {
    id: 'seo-local-authority',
    label: 'SEO Services & Suburb Visibility',
    imageUrl: '/seo.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_74%_36%,rgba(16,185,129,0.25),transparent_52%),radial-gradient(ellipse_at_88%_78%,rgba(45,212,191,0.22),transparent_55%)]',
    paneStrokeA: 'rgba(110,231,183,0.26)',
    paneStrokeB: 'rgba(94,234,212,0.22)',
  },
  {
    id: 'social-media-marketing',
    label: 'Social Media Marketing & Reach',
    imageUrl: '/social-media-marketing.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_72%_34%,rgba(59,130,246,0.24),transparent_52%),radial-gradient(ellipse_at_85%_80%,rgba(168,85,247,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(147,197,253,0.26)',
    paneStrokeB: 'rgba(216,180,254,0.22)',
  },
  {
    id: 'content-marketing-editorial',
    label: 'Content Marketing & Client Guides',
    imageUrl: '/content-creating.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_74%_36%,rgba(20,184,166,0.24),transparent_52%),radial-gradient(ellipse_at_84%_76%,rgba(99,102,241,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(94,234,212,0.24)',
    paneStrokeB: 'rgba(165,180,252,0.22)',
  },
  {
    id: 'real-estate-growth',
    label: 'Real Estate & Property Marketing',
    imageUrl: '/real-estate.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_70%_32%,rgba(16,185,129,0.24),transparent_52%),radial-gradient(ellipse_at_86%_80%,rgba(20,184,166,0.20),transparent_55%)]',
    paneStrokeA: 'rgba(110,231,183,0.26)',
    paneStrokeB: 'rgba(94,234,212,0.22)',
  },
  {
    id: 'boutique-law-firms',
    label: 'Boutique Law Firms & Advisory',
    imageUrl: '/boutique.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_76%_35%,rgba(99,102,241,0.22),transparent_52%),radial-gradient(ellipse_at_84%_78%,rgba(59,130,246,0.22),transparent_55%)]',
    paneStrokeA: 'rgba(165,180,252,0.24)',
    paneStrokeB: 'rgba(147,197,253,0.22)',
  },
  {
    id: 'multi-market-enquiries',
    label: 'Qualified Enquiries & Attribution',
    imageUrl: '/multi-market.jpg',
    gradient:
      'bg-[radial-gradient(ellipse_at_75%_37%,rgba(45,212,191,0.24),transparent_52%),radial-gradient(ellipse_at_85%_79%,rgba(245,158,11,0.18),transparent_55%)]',
    paneStrokeA: 'rgba(94,234,212,0.25)',
    paneStrokeB: 'rgba(253,230,138,0.22)',
  },
];

function HeroCta({ action, variant = 'primary' }) {
  if (!action || !action.label) return null;

  const className =
    variant === 'primary'
      ? 'w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full text-sm font-semibold text-[#050E16] bg-white/95 hover:bg-teal-200 transition-all shadow-lg shadow-black/20 backdrop-blur-md'
      : 'w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 backdrop-blur-md transition-colors';

  const body = (
    <>
      <span>{action.label}</span>
      <ArrowRight className="w-4 h-4 shrink-0" />
    </>
  );

  if (action.to) {
    return (
      <Link to={action.to} className={className}>
        {body}
      </Link>
    );
  }

  return (
    <a href={action.href || '#growth-review-form'} className={className}>
      {body}
    </a>
  );
}

export default function HeroSection({
  breadcrumb = [
    { label: 'Home', to: '/' },
  ],
  eyebrow = 'THE MARKET HAS SHIFTED, AND WE ARE BUILT FOR IT',
  iconKey = 'sparkles',
  title,
  highlight,
  description,
  primaryCta,
  secondaryCta,
  rightSlot,
  backdrops = DEFAULT_HERO_BACKDROPS,
  intervalMs = 12000,
}) {
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [backdrops]);

  useEffect(() => {
    if (!backdrops || backdrops.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % backdrops.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [backdrops, intervalMs]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setShift({ x, y });
  };

  const currentBackdrop = backdrops[activeSlide] || DEFAULT_HERO_BACKDROPS[0];

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex items-center overflow-hidden min-h-[calc(100dvh-81px)] lg:h-[calc(100vh-81px)] lg:min-h-[580px] bg-[#050E16] text-white py-10 sm:py-12 lg:py-12 border-b border-white/10"
    >
      {/* Auto-Cycling Multi-Scene / Multi-Image Backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentBackdrop.id || activeSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {currentBackdrop.imageUrl && (
              <img
                src={currentBackdrop.imageUrl}
                alt={currentBackdrop.label || 'Hero scene'}
                className="object-cover w-full h-full opacity-35"
              />
            )}
            <div className={`absolute inset-0 ${currentBackdrop.gradient}`} />
          </motion.div>
        </AnimatePresence>

        <div
          style={{ transform: `translate3d(${shift.x * 0.35}px, ${shift.y * 0.35}px, 0)` }}
          className="absolute inset-0 opacity-20 transition-transform duration-300 ease-out [background-image:linear-gradient(to_right,rgba(148,163,184,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.14)_1px,transparent_1px)] [background-size:52px_52px]"
        />

        <svg
          viewBox="0 0 900 520"
          fill="none"
          style={{ transform: `translate3d(${shift.x * 0.65}px, ${shift.y * 0.65}px, 0)` }}
          className="hidden lg:block absolute right-0 bottom-0 w-[60%] h-full opacity-45 transition-transform duration-300 ease-out"
          preserveAspectRatio="xMaxYMax slice"
        >
          <rect
            x="300"
            y={activeSlide === 1 ? '50' : '70'}
            width="110"
            height="450"
            rx="6"
            fill="rgba(255,255,255,0.03)"
            stroke={currentBackdrop.paneStrokeA}
            className="transition-all duration-700"
          />
          <rect
            x="430"
            y={activeSlide === 2 ? '20' : '30'}
            width="135"
            height="490"
            rx="6"
            fill="rgba(255,255,255,0.03)"
            stroke={currentBackdrop.paneStrokeB}
            className="transition-all duration-700"
          />
          <rect
            x="585"
            y={activeSlide === 0 ? '110' : '85'}
            width="120"
            height="410"
            rx="6"
            fill="rgba(255,255,255,0.03)"
            stroke={currentBackdrop.paneStrokeA}
            className="transition-all duration-700"
          />
          <rect
            x="725"
            y="55"
            width="130"
            height="465"
            rx="6"
            fill="rgba(255,255,255,0.03)"
            stroke={currentBackdrop.paneStrokeB}
            className="transition-all duration-700"
          />
          <path
            d="M220 410 Q460 330 860 155"
            stroke="rgba(94,234,212,0.35)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-[#050E16]/90 via-[#050E16]/80 to-[#050E16]/95 lg:bg-gradient-to-r lg:from-[#050E16]/95 lg:via-[#050E16]/75 lg:to-transparent" />
      </div>

      {/* Vertically Centered Main Content */}
      <div className="relative grid items-center w-full grid-cols-1 gap-8 px-4 mx-auto my-auto lg:gap-12 max-w-7xl sm:px-6 lg:px-8 lg:grid-cols-12">
        {/* Left Editorial Column (Mobile-first clean layout) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: REACH_EASE }}
          className="w-full space-y-4 sm:space-y-5 lg:col-span-7"
        >
          {breadcrumb.length > 0 && (
            <div className="text-xs text-slate-400">
              {breadcrumb.map((item, idx) => (
                <React.Fragment key={`${item.label}-${idx}`}>
                  {idx > 0 && ' / '}
                  {item.to ? (
                    <Link to={item.to} className="hover:text-teal-300">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-slate-200">{item.label}</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="inline-flex items-center max-w-full gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-teal-300 text-[11px] sm:text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <span className="truncate">{eyebrow}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] lg:leading-[1.08] tracking-tight">
            {title}{' '}
            {highlight && <span className="text-teal-300">{highlight}</span>}
          </h1>

          {description && (
            <p className="max-w-xl text-sm leading-relaxed sm:text-lg text-slate-200/90">
              {description}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <HeroCta action={primaryCta} variant="primary" />
              <HeroCta action={secondaryCta} variant="secondary" />
            </div>
          )}

          {/* {backdrops.length > 1 && (
            <div className="flex items-center gap-2 pt-2 sm:pt-3">
              {backdrops.map((b, idx) => (
                <button
                  key={b.id || idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show scene ${idx + 1}: ${b.label || ''}`}
                  className={`h-1.5 rounded-full transition-all ${
                    activeSlide === idx ? 'w-7 bg-teal-300' : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          )} */}
        </motion.div>

        {/* Right Frosted Transparent Glass Panel — Hidden on mobile, visible on lg+ */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: REACH_EASE }}
          className="hidden lg:block lg:col-span-5"
        >
          {rightSlot ? (
            <div className="bg-white/[0.05] backdrop-blur-xl border border-white/15 rounded-2xl p-6 shadow-2xl shadow-black/20">
              {rightSlot}
            </div>
          ) : (
            <div className="rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/20 overflow-hidden">
              <div className="px-4 py-3 bg-white/[0.04] border-b border-white/10 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-300/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
                  <span className="ml-2 font-medium text-slate-200/90">reachtonic · client growth view</span>
                </div>
                <span className="text-[11px] text-teal-300 font-semibold">Monthly Review</span>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-300/75">
                      Tracked Enquiries & Search Reach
                    </div>
                    <div className="text-lg font-bold text-white mt-0.5">
                      Organic + Paid + Direct Web
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-200 bg-teal-400/15 px-2.5 py-1 rounded-full border border-teal-300/25">
                    <BarChart3 className="w-3.5 h-3.5" /> Source-Verified
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <svg viewBox="0 0 360 95" className="w-full h-24 overflow-visible">
                    <defs>
                      <linearGradient id="glassCurveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="78" x2="360" y2="78" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
                    <line x1="0" y1="45" x2="360" y2="45" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
                    <path
                      d="M 8 76 C 75 72, 115 62, 165 48 C 215 34, 265 24, 352 10 L 352 84 L 8 84 Z"
                      fill="url(#glassCurveFill)"
                    />
                    <motion.path
                      d="M 8 76 C 75 72, 115 62, 165 48 C 215 34, 265 24, 352 10"
                      fill="none"
                      stroke="#5EEAD4"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: REACH_EASE }}
                    />
                    <circle cx="352" cy="10" r="4" fill="#5EEAD4" />
                  </svg>
                  <div className="flex justify-between text-[11px] text-slate-300/75 mt-1">
                    <span>Audit & Setup</span>
                    <span>Pages & Local SEO</span>
                    <span>Qualified Enquiries</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                    <Globe className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Local & Suburb Pages</div>
                      <div className="text-slate-300/75 text-[11px] mt-0.5">Property & practice intent</div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5">
                    <MessageSquare className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Lead Attribution</div>
                      <div className="text-slate-300/75 text-[11px] mt-0.5">Forms, calls & WhatsApp</div>
                    </div>
                  </div>
                </div>

                <div className="pt-1 flex items-center gap-2 text-[11px] text-slate-200/85">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span>Plain-English monthly summary with clear next steps</span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}