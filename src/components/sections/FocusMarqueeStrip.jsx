import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  Scale,
  MapPin,
  Landmark,
  Compass,
  Globe2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const CHIP_ICON_MAP = {
  'Real Estate': { Icon: Building2, iconColor: 'text-emerald-600' },
  'Boutique Law Firms': { Icon: Scale, iconColor: 'text-blue-600' },
  Australia: { Icon: MapPin, iconColor: 'text-teal-600' },
  'New Zealand': { Icon: Compass, iconColor: 'text-cyan-600' },
  'United Kingdom': { Icon: Landmark, iconColor: 'text-indigo-600' },
  'United States': { Icon: Globe2, iconColor: 'text-violet-600' },
  UAE: { Icon: Sparkles, iconColor: 'text-amber-600' },
  Pakistan: { Icon: TrendingUp, iconColor: 'text-rose-600' },
};

function FocusChipPill({ chip }) {
  const cleanStyle = chip.badge
    .split(' ')
    .filter((cls) => !cls.startsWith('border'))
    .join(' ');

  const { Icon, iconColor } = CHIP_ICON_MAP[chip.label] || {
    Icon: Sparkles,
    iconColor: 'text-teal-600',
  };

  const inner = (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-transform duration-200 hover:scale-105 ${
        chip.to ? cleanStyle : 'bg-slate-100 text-slate-500 font-medium'
      }`}
    >
      <Icon className={`w-3.5 h-3.5 shrink-0 ${chip.to ? iconColor : 'text-slate-400'}`} />
      <span>{chip.label}</span>
    </span>
  );

  if (chip.to) {
    return (
      <Link to={chip.to} className="shrink-0">
        {inner}
      </Link>
    );
  }

  return <span className="shrink-0">{inner}</span>;
}

export function FocusMarqueeStrip({ chips = FOCUS_CHIPS }) {
  const repeatedChips = [...chips, ...chips];

  return (
    <section className="py-6 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="relative flex justify-center overflow-hidden group">
          <motion.div
            className="flex items-center gap-3 w-max group-hover:[animation-play-state:paused]"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {repeatedChips.map((chip, idx) => (
              <FocusChipPill key={`${chip.label}-${idx}`} chip={chip} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}