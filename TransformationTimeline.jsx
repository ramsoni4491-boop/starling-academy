import { motion } from 'framer-motion';
import { Compass, FileSpreadsheet, TrendingUp } from 'lucide-react';
import { TRANSFORMATION_STEPS } from './academyData';

const STEP_ICONS = [Compass, FileSpreadsheet, TrendingUp];

export default function TransformationTimeline() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
            3-Step Student Transformation
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
            From Hesitation to Measurable Mastery.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            A clear, structured onboarding and weekly growth loop engineered for lasting academic and cognitive confidence.
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated Glowing Progress Line (Desktop Horizontal) */}
          <div className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-slate-800 overflow-hidden rounded-full">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#10B981] shadow-[0_0_16px_#38BDF8]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TRANSFORMATION_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative bento-glass rounded-3xl p-6 sm:p-7 flex flex-col items-start text-left"
                >
                  <div className="flex items-center justify-between w-full mb-5">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB]/25 to-[#38BDF8]/20 border border-sky-400/40 text-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.25)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-num text-2xl font-bold text-slate-700">
                      {item.step}
                    </span>
                  </div>

                  <span className="rounded-full bg-amber-500/10 border border-amber-400/30 px-3 py-1 text-[11px] font-semibold text-[#F59E0B] mb-3">
                    {item.badge}
                  </span>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

