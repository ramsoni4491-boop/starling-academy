import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  XCircle,
  Sparkles,
  Clock,
  BookOpenCheck,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { ADVANTAGE_COMPARISON, STUDY_LOOP_TASKS } from './academyData';

export default function AdvantageBento() {
  const [mode, setMode] = useState('starling');
  const [checkedTasks, setCheckedTasks] = useState({
    read: true,
    drill: true,
    sign: false,
  });

  const comparison = ADVANTAGE_COMPARISON[mode];
  const completedCount = Object.values(checkedTasks).filter(Boolean).length;

  const toggleTask = (id) => {
    setCheckedTasks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="starling-lab" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
            <Sparkles className="h-3.5 w-3.5" />
            The Starling Advantage
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
            Built Like a Modern Cognitive &amp; Academic Lab.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Ordinary tuition centers rush through syllabus chapters. We engineer deep conceptual clarity, daily study discipline, and measurable speed skills.
          </p>
        </motion.div>

        {/* Asymmetric 4-Card Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Large Card 1: Concept-First Academics with Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bento-glass rounded-3xl p-5 sm:p-7 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  Concept-First Academics
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Toggle to compare ordinary cramming with the Starling Lab system.
                </p>
              </div>

              {/* Comparison Toggle */}
              <div className="inline-flex rounded-xl bg-[#060913] border border-slate-800 p-1 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setMode('rote')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    mode === 'rote'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Rote Memorization
                </button>
                <button
                  type="button"
                  onClick={() => setMode('starling')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    mode === 'starling'
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_16px_rgba(56,189,248,0.4)]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  Starling Concept Mastery
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120]/90 border border-slate-800/90 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    mode === 'starling' ? 'text-[#38BDF8]' : 'text-rose-400'
                  }`}
                >
                  {comparison.badge}
                </span>
                <span className="font-mono-num text-xs text-[#94A3B8]">
                  Science â€¢ Maths â€¢ English â€¢ SST
                </span>
              </div>

              <div className="space-y-3">
                {comparison.points.map((item) => (
                  <div
                    key={item.subject}
                    className={`flex items-start gap-3 rounded-xl p-3 border transition-colors ${
                      mode === 'starling'
                        ? 'bg-sky-500/5 border-sky-500/20'
                        : 'bg-rose-500/5 border-rose-500/20'
                    }`}
                  >
                    {mode === 'starling' ? (
                      <Check className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[#F8FAFC]">{item.subject}</p>
                      <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 2: 45-Minute Daily Home Study System */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 bento-glass rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-400/35 text-[#F59E0B]">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 font-mono-num text-xs font-semibold text-[#10B981]">
                  {completedCount}/3 Done Today
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                45-Minute Daily Home Study System
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 mb-5">
                Tap items below to preview our daily reading &amp; worksheet habit with parent-teacher sign-off accountability.
              </p>

              <div className="space-y-2.5">
                {STUDY_LOOP_TASKS.map((task) => {
                  const isChecked = checkedTasks[task.id];
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`w-full flex items-start gap-3 rounded-xl p-3 text-left border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-500/10 border-emerald-500/35'
                          : 'bg-[#0B1120]/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isChecked
                            ? 'bg-[#10B981] border-[#10B981] text-[#060913]'
                            : 'border-slate-600 bg-transparent'
                        }`}
                      >
                        {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              isChecked ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
                            }`}
                          >
                            {task.title}
                          </span>
                          <span className="font-mono-num text-[11px] text-[#F59E0B] shrink-0">
                            {task.time}
                          </span>
                        </div>
                        <p className="text-xs text-[#94A3B8] mt-0.5">{task.note}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-[#94A3B8]">
              Consistency beats last-minute exam marathons.
            </p>
          </motion.div>

          {/* Card 3: Dual-Board Mastery */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-6 bento-glass rounded-3xl p-5 sm:p-7 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/35 text-[#38BDF8]">
                <BookOpenCheck className="h-5 w-5" />
              </div>
              <div className="flex gap-2">
                <span className="rounded-lg bg-slate-800/90 border border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#F8FAFC]">
                  CBSE (NCERT)
                </span>
                <span className="rounded-lg bg-slate-800/90 border border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#38BDF8]">
                  GSEB English Medium
                </span>
              </div>
            </div>

            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Dual-Board Mastery (Nursery to Class 10)
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 leading-relaxed">
              Dedicated CBSE &amp; GSEB English-medium alignment up to Class 10 with regular diagnostic testing, chapter-wise feedback cards, and small-batch mentor attention.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {[
                { label: 'Diagnostic Tests', value: 'Weekly' },
                { label: 'Batch Focus', value: 'Small Group' },
                { label: 'Board Scope', value: 'Up to Cl. 10' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl bg-[#0B1120]/90 border border-slate-800 p-3 text-center"
                >
                  <div className="font-mono-num text-sm font-bold text-[#38BDF8]">
                    {metric.value}
                  </div>
                  <div className="text-[11px] text-[#94A3B8] mt-0.5">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Future-Ready Skills */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="lg:col-span-6 bento-glass rounded-3xl p-5 sm:p-7 transition-colors"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-[#10B981]">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-[#F59E0B]">
                <ShieldCheck className="h-3.5 w-3.5" /> All Under One Roof
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
              Future-Ready Skills
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-2 leading-relaxed">
              Marks matterâ€”but speed, focus, and communication build lifelong leaders. We combine STEM thinking, cognitive brain training, Abacus &amp; Vedic Maths, and real-world Spoken English under one roof.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'STEM Concept Thinking',
                'Abacus Speed',
                'Vedic Shortcuts',
                'Memory & Focus',
                'Public Speaking & C2C',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[#0B1120] border border-slate-800 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

