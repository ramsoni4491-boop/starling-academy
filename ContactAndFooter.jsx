import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
  AtSign,
} from 'lucide-react';
import DualLogoLockup from './DualLogoLockup';
import {
  NAV_LINKS,
  PRIMARY_PHONE,
  PROGRAMS,
  SECONDARY_PHONE,
  WEB3FORMS_KEY,
  WHATSAPP_BASE_URL,
} from './academyData';

const BATCH_TIMINGS = [
  'Morning (8:00 AM â€“ 12:00 PM)',
  'Afternoon (2:00 PM â€“ 5:00 PM)',
  'Evening (5:00 PM â€“ 8:00 PM)',
  'Flexible / Need Guidance',
];

export default function ContactAndFooter({ selectedProgram, onProgramChange }) {
  const [formData, setFormData] = useState({
    name: '',
    classOrAge: '',
    phone: '',
    timing: BATCH_TIMINGS[2],
  });

  const [submitState, setSubmitState] = useState({
    loading: false,
    status: null, // 'success' | 'error' | null
    message: '',
    whatsappUrl: '',
  });

  const activeProgram = selectedProgram || PROGRAMS[0].title;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'program') {
      onProgramChange?.(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      'New Free Demo Booking â€” Starling Education Academy',
      `Name: ${formData.name.trim() || 'Not specified'}`,
      `Class / Age: ${formData.classOrAge.trim() || 'Not specified'}`,
      `Mobile: ${formData.phone.trim() || 'Not specified'}`,
      `Program: ${activeProgram}`,
      `Preferred Batch: ${formData.timing}`,
    ];
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.classOrAge.trim() ||
      !formData.phone.trim() ||
      !activeProgram.trim()
    ) {
      setSubmitState({
        loading: false,
        status: 'error',
        message: 'Please fill in Name, Class / Age Group, Mobile Number, and Program.',
        whatsappUrl: '',
      });
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();

    // Prioritize opening WhatsApp immediately with pre-filled demo booking details
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitState({
      loading: false,
      status: 'success',
      message:
        'Opening WhatsApp (+91 99045 41491) with your pre-filled Free Demo Booking details.',
      whatsappUrl,
    });

    // Silently send Web3Forms email backup in the background if configured
    if (WEB3FORMS_KEY && WEB3FORMS_KEY !== 'YOUR_WEB3FORMS_KEY') {
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Free Demo Booking â€” ${formData.name} (${activeProgram})`,
          from_name: 'Starling Education Academy Website',
          ...formData,
          program: activeProgram,
        }),
      }).catch(() => {
        // Silent background backup; WhatsApp booking already prioritized
      });
    }
  };

  const handleWhatsAppSend = () => {
    const whatsappUrl = buildWhatsAppUrl();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section id="contact" className="relative py-16 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-3">
              Visit Campus or Book Online
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
              Book Your Free Demo Class in Visnagar.
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Submit your inquiry for instant email alerts, send directly via WhatsApp, or visit us at Sanskruti S-Square.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Visit & Google Maps */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 bento-glass rounded-3xl p-5 sm:p-7 space-y-5"
            >
              {/* Address & Hours Card */}
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-800/80">
                  <DualLogoLockup
                    imgHeightClass="h-10 sm:h-11"
                    gapClass="gap-2.5 sm:gap-3"
                    showDivider
                  />
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/35 text-[#38BDF8]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Starling Education Academy
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed mt-0.5">
                      SF-001/002, Sanskruti S-Square, Mehsana Cross Road, Visnagar, Gujarat 384315
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-400/35 text-[#F59E0B]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                      Operating Hours
                    </p>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      Monâ€“Sat: 8:00 AM â€“ 8:00 PM
                    </p>
                  </div>
                </div>

                {/* Clickable Primary & Secondary Phone Numbers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PRIMARY_PHONE.href}
                    className="flex items-center gap-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-400/60 px-3.5 py-2.5 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#38BDF8] shrink-0" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Primary Number
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-[#F8FAFC]">
                        {PRIMARY_PHONE.display}
                      </span>
                    </div>
                  </a>

                  <a
                    href={SECONDARY_PHONE.href}
                    className="flex items-center gap-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-amber-400/60 px-3.5 py-2.5 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#F59E0B] shrink-0" />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Secondary Number
                      </span>
                      <span className="font-mono-num text-sm font-semibold text-[#F8FAFC]">
                        {SECONDARY_PHONE.display}
                      </span>
                    </div>
                  </a>
                </div>

                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-400 px-5 py-3.5 text-sm sm:text-base font-bold text-[#060913] shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Chat Directly on WhatsApp</span>
                </a>
              </div>

              {/* Embedded Interactive Google Maps Iframe */}
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B1120]">
                <iframe
                  title="Starling Education Academy â€” Sanskruti S-Square, Visnagar"
                  src="https://maps.google.com/maps?q=Sanskruti%20S-Square%2C%20Mehsana%20Cross%20Road%2C%20Visnagar%2C%20Gujarat&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-64 sm:h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Sanskruti+S-Square,+Mehsana+Cross+Road,+Visnagar,+Gujarat+384315"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-4 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors"
              >
                <Navigation className="h-4 w-4 text-[#38BDF8]" />
                <span>Get Directions in Google Maps</span>
              </a>
            </motion.div>

            {/* Right Column: Smart Dual-Delivery Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6 bento-glass rounded-3xl p-5 sm:p-7"
            >
              <div className="mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                  Smart Demo &amp; Counseling Form
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                  Submitting sends your demo booking directly to WhatsApp (+91 99045 41491) for instant slot confirmation.
                </p>
              </div>

              <form onSubmit={handleDemoSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                  >
                    Student / Parent Name *
                  </label>
                  <input
                    id="student-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Patel / Hetalben Patel"
                    className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="class-age"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Class or Age Group *
                    </label>
                    <input
                      id="class-age"
                      name="classOrAge"
                      type="text"
                      required
                      value={formData.classOrAge}
                      onChange={handleChange}
                      placeholder="e.g., Class 7 CBSE / Age 9"
                      className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="phone-number"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g., +91 99045 41491"
                      className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="program-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                  >
                    Program Interested In
                  </label>
                  <select
                    id="program-select"
                    name="program"
                    value={activeProgram}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] transition-colors"
                  >
                    {PROGRAMS.map((prog) => (
                      <option key={prog.id} value={prog.title}>
                        {prog.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="batch-timing"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                  >
                    Preferred Batch Timing
                  </label>
                  <select
                    id="batch-timing"
                    name="timing"
                    value={formData.timing}
                    onChange={handleChange}
                    className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] transition-colors"
                  >
                    {BATCH_TIMINGS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status Feedback */}
                {submitState.status && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                      submitState.status === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                        : 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                    }`}
                  >
                    {submitState.status === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <span className="block">{submitState.message}</span>
                      {submitState.whatsappUrl && (
                        <a
                          href={submitState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#10B981] underline underline-offset-2 hover:text-emerald-300"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Click here if WhatsApp didnâ€™t open automatically</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Dual Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitState.loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitState.loading ? 'Sending...' : 'Book Free Demo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-[#10B981]/50 hover:bg-emerald-500/25 px-5 py-3.5 text-sm font-semibold text-[#10B981] transition-all cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clean Dark Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060913] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
            <div className="space-y-3">
              <DualLogoLockup
                imgHeightClass="h-11"
                gapClass="gap-3"
                showDivider={false}
              />
              <div>
                <p className="font-display text-base font-bold text-[#F8FAFC]">
                  Starling Education Academy
                </p>
                <p className="text-xs text-[#38BDF8] mt-0.5">
                  CBSE &amp; GSEB Excellence (Nursery to Class 10) â€¢ Abacus &amp; Vedic Maths â€¢ Brain Development â€¢ Spoken English
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  SF-001/002, Sanskruti S-Square, Mehsana Cross Road, Visnagar, Gujarat 384315
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2">
                  <a
                    href={PRIMARY_PHONE.href}
                    className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold text-[#F8FAFC] hover:text-[#38BDF8] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>{PRIMARY_PHONE.display}</span>
                  </a>
                  <a
                    href={SECONDARY_PHONE.href}
                    className="inline-flex items-center gap-1.5 font-mono-num text-xs font-semibold text-[#F8FAFC] hover:text-[#F59E0B] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>{SECONDARY_PHONE.display}</span>
                  </a>
                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981] hover:text-emerald-300 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs sm:text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6 text-xs text-[#94A3B8]">
            <p>Â© 2026 Starling Education Academy, Visnagar. All rights reserved.</p>
            <div className="inline-flex items-center gap-1.5 text-[#38BDF8] font-medium">
              <AtSign className="h-3.5 w-3.5" />
              <span>ramsoni4491</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

