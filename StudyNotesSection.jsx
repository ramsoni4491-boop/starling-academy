import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  BookOpen,
  Sparkles,
  Eye,
  X,
  ArrowRight,
  GraduationCap,
  MessageCircle,
} from 'lucide-react';
import studyNotes from 'virtual:study-notes';
import {
  STUDY_NOTE_STANDARDS,
  STUDY_NOTE_SUBJECTS,
  WHATSAPP_BASE_URL,
} from './academyData';

const SUBJECT_BADGE_STYLES = {
  Science: 'bg-sky-500/15 border-sky-400/35 text-[#38BDF8]',
  Mathematics: 'bg-amber-500/15 border-amber-400/35 text-[#F59E0B]',
  'English Grammar': 'bg-emerald-500/15 border-emerald-400/35 text-[#10B981]',
  'Social Science': 'bg-violet-500/15 border-violet-400/35 text-violet-300',
  'Abacus & Vedic Maths': 'bg-amber-500/15 border-amber-400/35 text-amber-300',
};

const WORKSHEET_ENQUIRY_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  'Hello Starling Education Academy, I saw the worksheet glimpse on your website and would like to know more about your classes and study material.'
)}`;

export default function StudyNotesSection() {
  const [activeStandard, setActiveStandard] = useState('All Standards');
  const [activeSubject, setActiveSubject] = useState('All Subjects');
  const [previewNote, setPreviewNote] = useState(null);

  const notesList = useMemo(
    () => (Array.isArray(studyNotes) ? studyNotes : []),
    []
  );

  const availableSubjects = useMemo(() => {
    const present = new Set(notesList.map((n) => n.subject));
    return STUDY_NOTE_SUBJECTS.filter(
      (subj) => subj === 'All Subjects' || present.has(subj)
    );
  }, [notesList]);

  const filteredNotes = notesList.filter((note) => {
    const matchesStandard =
      activeStandard === 'All Standards' || note.standard === activeStandard;
    const matchesSubject =
      activeSubject === 'All Subjects' || note.subject === activeSubject;
    return matchesStandard && matchesSubject;
  });

  useEffect(() => {
    if (!previewNote) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewNote(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewNote]);

  return (
    <section id="study-notes" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Parent-Focused Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              Academy Worksheet Glimpse • Free Sample PDFs
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
              Inside Our Classroom: Worksheet Glimpse
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Take a look at the structured, concept-first sample worksheets our students solve. Even more comprehensive, chapter-wise printed &amp; digital worksheets—tailored to CBSE &amp; GSEB board patterns—are provided regularly during classroom sessions.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl bg-slate-900/80 border border-slate-800 px-3.5 py-2 text-xs font-mono-num text-[#94A3B8] shrink-0">
            <GraduationCap className="h-4 w-4 text-[#38BDF8]" />
            <span>
              Showing <strong className="text-[#F8FAFC]">{filteredNotes.length}</strong> of{' '}
              <strong className="text-[#F8FAFC]">{notesList.length}</strong> Samples
            </span>
          </div>
        </motion.div>

        {/* Enrolled Student Advantage Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="bento-glass rounded-2xl p-5 sm:p-6 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-sky-500/30"
        >
          <div className="flex items-start gap-3.5 max-w-3xl">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/35 text-[#F59E0B]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm sm:text-base font-bold text-[#F8FAFC]">
                Enrolled Student Advantage
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mt-1">
                These samples are just a glimpse—regular students receive weekly chapter-wise practice sheets, visual mindmaps, HOTS (Higher Order Thinking Skills) questions, and personalized doubt-clearing worksheets during sessions.
              </p>
            </div>
          </div>

          <a
            href={WORKSHEET_ENQUIRY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] hover:brightness-110 transition-all shrink-0"
          >
            <span>Enquire for Full Batch &amp; Worksheets</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Standard Filter Pills + Subject Pills */}
        <div className="space-y-3 mb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by Standard">
            {STUDY_NOTE_STANDARDS.map((std) => {
              const isActive = activeStandard === std;
              return (
                <button
                  key={std}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStandard(std)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_20px_rgba(37,99,235,0.45)]'
                      : 'bg-slate-900/75 border border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                  }`}
                >
                  {std}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8] mr-1">
              Subject:
            </span>
            {availableSubjects.map((subject) => {
              const isActive = activeSubject === subject;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => setActiveSubject(subject)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/20 border border-amber-400/50 text-[#F59E0B]'
                      : 'bg-[#0B1120] border border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                  }`}
                >
                  {subject}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Worksheet Glimpse Cards */}
        {filteredNotes.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredNotes.map((note) => {
                const badgeStyle =
                  SUBJECT_BADGE_STYLES[note.subject] ||
                  'bg-sky-500/15 border-sky-400/35 text-[#38BDF8]';

                return (
                  <motion.div
                    layout
                    key={note.id}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="bento-glass rounded-3xl p-5 flex flex-col justify-between transition-colors group"
                  >
                    <div>
                      {/* Mini Worksheet Page Preview Frame */}
                      <div
                        onClick={() => setPreviewNote(note)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setPreviewNote(note);
                          }
                        }}
                        aria-label={`Preview ${note.title}`}
                        className="relative mb-4 rounded-2xl bg-slate-950/90 border border-slate-800 p-2.5 cursor-pointer overflow-hidden"
                      >
                        <div className="relative rounded-xl bg-white text-slate-900 p-3.5 shadow-md overflow-hidden min-h-[146px] flex flex-col justify-between">
                          {/* Subtle Sample Glimpse Watermark Badge */}
                          <span className="pointer-events-none absolute top-2 right-2 rounded-full bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-700">
                            Sample Glimpse
                          </span>

                          {/* Authentic Mini Starling Worksheet Header */}
                          <div className="border-b border-slate-200 pb-2 pr-20">
                            <div className="flex items-center gap-1.5">
                              <span className="inline-block h-2 w-2 rounded-full bg-[#2563EB]" />
                              <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-800">
                                Starling Education Academy
                              </span>
                            </div>
                            <p className="text-[10px] font-bold text-[#2563EB] mt-0.5 truncate">
                              {note.previewHeading}
                            </p>
                          </div>

                          {/* Structured Worksheet Excerpt Lines */}
                          <div className="space-y-1.5 my-2">
                            {(note.previewLines || []).map((line, i) => (
                              <div key={i} className="flex items-start gap-1.5 text-[10px] leading-tight text-slate-700">
                                <span className="mt-1 h-1 w-1 rounded-full bg-slate-400 shrink-0" />
                                <span className="line-clamp-1 font-medium">{line}</span>
                              </div>
                            ))}
                          </div>

                          {/* Mini Sheet Footer */}
                          <div className="border-t border-slate-200 pt-1.5 flex items-center justify-between text-[8px] font-semibold text-slate-500">
                            <span>SF-001/002, Sanskruti S-Square, Visnagar</span>
                            <span className="text-[#2563EB]">Tap to Preview</span>
                          </div>
                        </div>
                      </div>

                      {/* Badges Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#F59E0B]">
                            {note.classTag}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                          >
                            {note.subject}
                          </span>
                        </div>
                        <span className="font-mono-num text-[11px] text-[#94A3B8]">
                          {note.sizeLabel}
                        </span>
                      </div>

                      {/* Card Title & Skill Note */}
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC] leading-snug mb-1.5">
                        {note.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                        {note.skillNote}
                      </p>
                    </div>

                    {/* Two Clean Actions: Preview Sample + Download Sample PDF */}
                    <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPreviewNote(note)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/70 px-3 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                        <span>Preview Sample</span>
                      </button>

                      <a
                        href={note.url}
                        download={note.filename}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-3 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(37,99,235,0.4)] hover:brightness-110 transition-all"
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" />
                        <span>Download Sample PDF</span>
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="bento-glass rounded-3xl p-8 text-center">
            <p className="text-sm text-[#94A3B8] mb-3">
              No worksheets match <strong className="text-[#F8FAFC]">{activeStandard}</strong> +{' '}
              <strong className="text-[#F8FAFC]">{activeSubject}</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveStandard('All Standards');
                setActiveSubject('All Subjects');
              }}
              className="rounded-xl bg-sky-500/15 border border-sky-400/40 px-4 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-sky-500/25 cursor-pointer"
            >
              Show All Sample Worksheets
            </button>
          </div>
        )}
      </div>

      {/* Worksheet Glimpse PDF Preview Modal */}
      <AnimatePresence>
        {previewNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewNote(null)}
            className="fixed inset-0 z-50 bg-[#060913]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[88vh] max-h-[820px] rounded-3xl bg-[#0B1120] border border-slate-800 overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-800 shrink-0">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-full bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#F59E0B]">
                      {previewNote.classTag}
                    </span>
                    <span className="rounded-full bg-sky-500/15 border border-sky-400/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#38BDF8]">
                      {previewNote.subject}
                    </span>
                    <span className="text-[11px] font-mono-num text-[#94A3B8]">
                      Sample Glimpse
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-lg font-bold text-[#F8FAFC] truncate">
                    {previewNote.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label="Close worksheet preview"
                  onClick={() => setPreviewNote(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-slate-700 text-[#F8FAFC] hover:border-sky-400 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="flex-1 bg-slate-950 overflow-hidden">
                <iframe
                  title={`Worksheet Preview — ${previewNote.title}`}
                  src={`${previewNote.url}#toolbar=0&navpanes=0`}
                  className="w-full h-full border-0 bg-white"
                />
              </div>

              {/* Modal Footer CTA */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-t border-slate-800 bg-[#0B1120] shrink-0">
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  Want full chapter-wise worksheets?{' '}
                  <strong className="text-[#F8FAFC]">
                    Join our upcoming batch at Visnagar.
                  </strong>
                </p>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={previewNote.url}
                    download={previewNote.filename}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>Download Sample PDF</span>
                  </a>

                  <a
                    href={WORKSHEET_ENQUIRY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981] hover:bg-emerald-400 px-3.5 py-2 text-xs font-bold text-[#060913] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
