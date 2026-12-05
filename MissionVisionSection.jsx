import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Lightbulb,
  Clock,
  Users,
  Layers,
  Award,
} from 'lucide-react';
import { MISSION_VISION_DATA } from './academyData';

const PILLAR_ICONS = {
  concept: Lightbulb,
  loop: Clock,
  mentorship: Users,
  holistic: Layers,
};

const PILLAR_ACCENTS = {
  concept: 'bg-sky-500/15 border-sky-400/35 text-[#38BDF8]',
  loop: 'bg-amber-500/15 border-amber-400/35 text-[#F59E0B]',
  mentorship: 'bg-emerald-500/15 border-emerald-400/35 text-[#10B981]',
  holistic: 'bg-violet-500/15 border-violet-400/35 text-violet-300',
};

export default function MissionVisionSection() {
  return (
    <section id="mission-vision" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F59E0B] mb-3">
            <Award className="h-3.5 w-3.5" />
            {MISSION_VISION_DATA.sinceBadge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-3">
            Mission, Vision &amp; Core Pillars
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Our educational philosophy blends board-exam rigor with modern cognitive training so every student in Visnagar learns with clarity and joy.
          </p>
        </motion.div>

        {/* Mission & Vision Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="bento-glass rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent" />
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/35 text-[#38BDF8]">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Purpose &amp; Standard
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  Our Mission
                </h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed">
              “{MISSION_VISION_DATA.mission}”
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="bento-glass rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#F59E0B]/60 to-transparent" />
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-400/35 text-[#F59E0B]">
                <Eye className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                  Future Readiness
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  Our Vision
                </h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed">
              “{MISSION_VISION_DATA.vision}”
            </p>
          </motion.div>
        </div>

        {/* 4 Core Pillars Dark Glass Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MISSION_VISION_DATA.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] || Lightbulb;
            const iconStyle = PILLAR_ACCENTS[pillar.id];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bento-glass rounded-2xl p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border mb-4 ${iconStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <span className="mt-4 pt-3 border-t border-slate-800/80 font-mono-num text-[11px] text-slate-500">
                  Pillar 0{idx + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
