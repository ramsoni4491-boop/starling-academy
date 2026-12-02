import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Calculator,
  Zap,
  Brain,
  Mic,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { PROGRAM_CATEGORIES, PROGRAMS } from './academyData';

const PROGRAM_ICONS = {
  'school-tuition': GraduationCap,
  abacus: Calculator,
  'vedic-maths': Zap,
  'brain-dev': Brain,
  'spoken-english': Mic,
};

const ACCENT_STYLES = {
  sky: {
    iconBox: 'bg-sky-500/15 border-sky-400/35 text-[#38BDF8]',
    badge: 'bg-sky-500/10 border-sky-400/30 text-[#38BDF8]',
    check: 'text-[#38BDF8]',
  },
  amber: {
    iconBox: 'bg-amber-500/15 border-amber-400/35 text-[#F59E0B]',
    badge: 'bg-amber-500/10 border-amber-400/30 text-[#F59E0B]',
    check: 'text-[#F59E0B]',
  },
  emerald: {
    iconBox: 'bg-emerald-500/15 border-emerald-400/35 text-[#10B981]',
    badge: 'bg-emerald-500/10 border-emerald-400/30 text-[#10B981]',
    check: 'text-[#10B981]',
  },
};

export default function ProgramExplorer({ onSelectProgram }) {
  const [activeCategory, setActiveCategory] = useState('All Tracks');

  const filteredPrograms =
    activeCategory === 'All Tracks'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
              <Layers className="h-3.5 w-3.5" />
              Interactive Program Explorer
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
              Choose Your Academic or Cognitive Track.
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Filter by learning goal and select any track to pre-fill your free demo inquiry below.
            </p>
          </div>
        </motion.div>

        {/* Filterable Pill Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROGRAM_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_22px_rgba(37,99,235,0.45)]'
                    : 'bg-slate-900/75 border border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Program Cards Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredPrograms.map((program) => {
              const Icon = PROGRAM_ICONS[program.id] || GraduationCap;
              const style = ACCENT_STYLES[program.accent];

              return (
                <motion.div
                  layout
                  key={program.id}
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="bento-glass rounded-3xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${style.iconBox}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}
                      >
                        {program.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] leading-snug mb-2">
                      {program.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-5">
                      {program.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {program.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8FAFC]/90">
                          <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${style.check}`} />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.title)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] border border-slate-700/90 hover:border-sky-400/70 hover:bg-sky-500/10 px-4 py-3 text-sm font-semibold text-[#F8FAFC] transition-all cursor-pointer"
                  >
                    <span>Select This Track</span>
                    <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

