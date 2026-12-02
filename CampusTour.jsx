import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMPUS_TOUR_PHOTOS } from './academyData';

export default function CampusTour() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % CAMPUS_TOUR_PHOTOS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + CAMPUS_TOUR_PHOTOS.length) % CAMPUS_TOUR_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? CAMPUS_TOUR_PHOTOS[selectedIndex] : null;

  return (
    <section id="campus-tour" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10"
        >
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
            Campus Tour
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Step inside our modern learning spaces at Sanskruti S-Square, Visnagar.
          </p>
        </motion.div>

        {/* Clean 3x3 Dark Bento Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPUS_TOUR_PHOTOS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              onClick={() => setSelectedIndex(idx)}
              className="group flex flex-col w-full overflow-hidden rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(56,189,248,0.16)] text-left transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060913]">
                <img
                  src={item.src}
                  alt={`${item.title} â€” ${item.subtitle}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/85 border border-slate-700/80 text-[#38BDF8] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="font-display text-base font-bold text-[#F8FAFC] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Dark Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#060913]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-[#0B1120] border border-slate-800 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/90 border border-slate-700 text-[#F8FAFC] hover:border-sky-400 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-[#060913]">
                <img
                  src={activePhoto.src}
                  alt={`${activePhoto.title} â€” ${activePhoto.subtitle}`}
                  className="h-full w-full object-contain"
                />

                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + CAMPUS_TOUR_PHOTOS.length) % CAMPUS_TOUR_PHOTOS.length
                    )
                  }
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/85 border border-slate-700 text-[#F8FAFC] hover:border-sky-400 cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % CAMPUS_TOUR_PHOTOS.length)
                  }
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/85 border border-slate-700 text-[#F8FAFC] hover:border-sky-400 cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-6 py-4 border-t border-slate-800">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8]">{activePhoto.subtitle}</p>
                </div>
                <span className="font-mono-num text-xs text-[#38BDF8] shrink-0">
                  {selectedIndex + 1} / {CAMPUS_TOUR_PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

