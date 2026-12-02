import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronDown, Quote, HelpCircle } from 'lucide-react';
import { TESTIMONIALS, FAQS } from './academyData';

export default function TestimonialsAndFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F59E0B] mb-3">
            Parent &amp; Student Stories
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
            Trusted by Visnagar Parents &amp; Learners.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Real stories of stronger board fundamentals, faster mental math, and confident English communication.
          </p>
        </motion.div>

        {/* 3 Dark Glass Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bento-glass rounded-3xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-slate-700" />
                </div>

                <p className="text-sm text-[#F8FAFC]/90 leading-relaxed mb-5">
                  â€œ{item.quote}â€
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <span className="inline-block rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-[#10B981] mb-2.5">
                  {item.outcome}
                </span>
                <p className="font-display text-sm font-bold text-[#F8FAFC]">{item.name}</p>
                <p className="text-xs text-[#94A3B8]">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="text-center mb-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-3">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Everything Parents &amp; Students Ask
            </h3>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bento-glass rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#F8FAFC]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#38BDF8] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-slate-800/70 mt-1 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

