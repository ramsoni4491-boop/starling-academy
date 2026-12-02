import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Zap, ArrowRight, Phone } from 'lucide-react';
import {
  HERO_STATS,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  SUBJECT_LAB_TABS,
} from './academyData';
import SubjectFloatingStage from './SubjectFloatingStage';

const STAT_DOT_COLORS = {
  sky: 'bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]',
  amber: 'bg-[#F59E0B] shadow-[0_0_10px_#F59E0B]',
  emerald: 'bg-[#10B981] shadow-[0_0_10px_#10B981]',
};

export default function HeroSection({ onBookDemo, onScrollToChallenge }) {
  const cardRef = useRef(null);
  const [activeSubject, setActiveSubject] = useState('science');

  // Spring-driven 3D tilt parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Animated Dark Lab Grid + Ambient Blue/Amber Glows */}
      <div className="absolute inset-0 bg-lab-grid opacity-70 pointer-events-none" />
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ opacity: [0.22, 0.4, 0.22], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-32 -right-24 h-[380px] w-[380px] rounded-full bg-amber-500/15 blur-[120px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-left"
          >
            {/* Glowing Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/35 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.18)] mb-5">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B] animate-pulse" />
              <span>Admissions Open â€¢ CBSE &amp; GSEB English Medium â€¢ Visnagar</span>
            </div>

            {/* Bold H1 Headline */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.1] text-[#F8FAFC] mb-5">
              Where Sharp Concepts Meet{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-blue-400 to-[#F59E0B] bg-clip-text text-transparent">
                Unstoppable Confidence.
              </span>
            </h1>

            {/* Subtitle / Brand Track Strip */}
            <p className="text-xs sm:text-sm font-medium text-[#38BDF8] tracking-wide mb-3">
              CBSE &amp; GSEB Excellence (Nursery to Class 10) â€¢ Abacus &amp; Vedic Maths â€¢ Brain Development â€¢ Spoken English &amp; Campus-to-Corporate
            </p>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-6">
              From foundational school mastery (Nursery to Class 10) to lightning-fast Abacus, Vedic Maths, Brain Development, and Spoken Englishâ€”engineered for real results.
            </p>

            {/* Quick Subject Pills synced to Floating Stage */}
            <div className="flex flex-wrap items-center gap-2 mb-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mr-1">
                Explore Lab:
              </span>
              {SUBJECT_LAB_TABS.map((subj) => {
                const isActive = activeSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => setActiveSubject(subj.id)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-sky-500/20 border-[#38BDF8] text-[#F8FAFC] shadow-[0_0_16px_rgba(56,189,248,0.3)]'
                        : 'bg-slate-900/75 border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                    }`}
                  >
                    {subj.label}
                  </button>
                );
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.5)] hover:shadow-[0_0_40px_rgba(56,189,248,0.7)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Book a Free Demo Class</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onScrollToChallenge}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/90 hover:border-sky-400/60 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#F8FAFC] hover:bg-slate-800/80 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Zap className="h-4 w-4 text-[#F59E0B]" />
                <span>Try 10-Second Brain Challenge</span>
              </button>
            </div>

            {/* 3 Bento Stat Pills */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-5">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900/75 backdrop-blur-xl border border-slate-800/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F8FAFC]"
                >
                  <span className={`h-2 w-2 rounded-full ${STAT_DOT_COLORS[stat.accent]}`} />
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Quick-Action Direct Call Links */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#94A3B8]">
              <span className="font-semibold uppercase tracking-wider text-[11px]">
                Quick Call:
              </span>
              <a
                href={PRIMARY_PHONE.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 border border-slate-800 hover:border-sky-400/60 px-2.5 py-1.5 font-mono-num font-semibold text-[#F8FAFC] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{PRIMARY_PHONE.display}</span>
              </a>
              <a
                href={SECONDARY_PHONE.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 border border-slate-800 hover:border-amber-400/60 px-2.5 py-1.5 font-mono-num font-semibold text-[#F8FAFC] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>{SECONDARY_PHONE.display}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Subject-Driven 3D-Tilt Bento Stage */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative rounded-3xl bg-slate-900/75 backdrop-blur-xl border border-slate-800/90 hover:border-blue-500/50 p-4 sm:p-6 shadow-[0_25px_70px_-15px_rgba(37,99,235,0.28)] transition-colors select-none"
            >
              {/* Subtle top glow border line */}
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent" />

              <SubjectFloatingStage
                activeSubject={activeSubject}
                onSelectSubject={setActiveSubject}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

