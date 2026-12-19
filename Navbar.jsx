import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Phone, MessageCircle, Lock, Download, Share } from 'lucide-react';
import {
  NAV_LINKS,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  WHATSAPP_BASE_URL,
} from './academyData';
import DualLogoLockup from './DualLogoLockup';

function detectIosSafariEligible() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIosDevice =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  return isIosDevice && !isStandalone;
}

export default function Navbar({ onBookDemo }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] = useState(null);
  const [isIosEligible] = useState(() => detectIosSafariEligible());
  const [showIosTip, setShowIosTip] = useState(false);
  const [installDismissed, setInstallDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem('starling_pwa_dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    const handleAppInstalled = () => {
      setInstallPromptEvent(null);
      setShowIosTip(false);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallApp = async () => {
    if (installPromptEvent) {
      installPromptEvent.prompt();
      try {
        const choice = await installPromptEvent.userChoice;
        if (choice?.outcome === 'accepted') {
          setInstallPromptEvent(null);
        }
      } catch {
        // Ignore userChoice cancellation errors
      }
      return;
    }
    if (isIosEligible) {
      setShowIosTip((prev) => !prev);
    }
  };

  const handleDismissInstall = () => {
    setInstallDismissed(true);
    setShowIosTip(false);
    try {
      window.sessionStorage.setItem('starling_pwa_dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const showInstallBtn = (Boolean(installPromptEvent) || isIosEligible) && !installDismissed;

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-2.5 sm:px-5 pt-2.5 sm:pt-3.5 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-[1390px] rounded-2xl transition-all duration-300 pointer-events-auto ${
          scrolled
            ? 'bg-[#0B1120]/90 backdrop-blur-xl border border-slate-800/90 shadow-[0_12px_40px_-10px_rgba(2,6,23,0.9)]'
            : 'bg-slate-900/65 backdrop-blur-xl border border-slate-800/75'
        }`}
      >
        {/* Slim Header Quick-Call & WhatsApp Strip (Desktop/Tablet) */}
        <div className="hidden sm:flex items-center justify-between gap-4 px-5 py-1.5 border-b border-slate-800/70 text-[11px] text-[#94A3B8]">
          <span className="truncate">
            Visnagar • SF-001/002, Sanskruti S-Square, Mehsana Cross Road
          </span>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={PRIMARY_PHONE.href}
              className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC] hover:text-[#38BDF8] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#38BDF8]" />
              <span>{PRIMARY_PHONE.display}</span>
            </a>
            <span aria-hidden="true" className="text-slate-700">|</span>
            <a
              href={SECONDARY_PHONE.href}
              className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC] hover:text-[#38BDF8] transition-colors"
            >
              <Phone className="h-3 w-3 text-[#F59E0B]" />
              <span>{SECONDARY_PHONE.display}</span>
            </a>
            <span aria-hidden="true" className="text-slate-700">|</span>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#10B981] hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
            {showInstallBtn && (
              <>
                <span aria-hidden="true" className="text-slate-700">|</span>
                <div className="inline-flex items-center rounded-full bg-sky-500/15 border border-sky-400/40 pl-2.5 pr-1 py-0.5 gap-1">
                  <button
                    type="button"
                    onClick={handleInstallApp}
                    className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                  >
                    <Download className="h-3 w-3" />
                    <span>Install Starling App</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Dismiss install app prompt"
                    onClick={handleDismissInstall}
                    className="rounded-full p-0.5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-2.5 w-2.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2.5 px-3.5 sm:px-5 py-2.5">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <DualLogoLockup
              imgHeightClass="h-9 sm:h-10"
              gapClass="gap-2 sm:gap-2.5"
              showDivider
            />
            <div className="hidden sm:block lg:hidden xl:block shrink-0">
              <span className="block font-display text-[13px] font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap">
                Starling Education Academy
              </span>
              <span className="block text-[10px] font-medium text-[#94A3B8] tracking-wide whitespace-nowrap">
                Visnagar • Since 2016
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="inline-flex items-center gap-1.5 px-2 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium text-[#94A3B8] hover:text-[#F8FAFC] rounded-lg hover:bg-slate-800/60 transition-colors whitespace-nowrap"
              >
                {link.hasLock && (
                  <Lock className="h-3 w-3 text-[#10B981] shrink-0" />
                )}
                <span>{link.label}</span>
                {link.badge && (
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#10B981]">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBookDemo}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-3.5 py-2 text-xs xl:text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] hover:shadow-[0_0_32px_rgba(56,189,248,0.65)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl bg-slate-800/80 border border-slate-700/80 text-[#F8FAFC] hover:border-sky-400/50 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="lg:hidden overflow-hidden border-t border-slate-800/80"
            >
              <div className="flex flex-col gap-1 p-4 max-h-[75vh] overflow-y-auto">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-slate-800/70 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      {link.hasLock && (
                        <Lock className="h-3.5 w-3.5 text-[#10B981]" />
                      )}
                      <span>{link.label}</span>
                    </span>
                    {link.badge && (
                      <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                        {link.badge}
                      </span>
                    )}
                  </a>
                ))}

                <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-col gap-2">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={PRIMARY_PHONE.href}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 px-2.5 py-2.5 text-xs font-semibold text-[#F8FAFC]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                      <span className="truncate">{PRIMARY_PHONE.display}</span>
                    </a>
                    <a
                      href={SECONDARY_PHONE.href}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800/80 border border-slate-700/80 px-2.5 py-2.5 text-xs font-semibold text-[#F8FAFC]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F59E0B] shrink-0" />
                      <span className="truncate">{SECONDARY_PHONE.display}</span>
                    </a>
                  </div>

                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-[#10B981]/50 px-4 py-2.5 text-sm font-semibold text-[#10B981]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp ({PRIMARY_PHONE.display})</span>
                  </a>

                  {showInstallBtn && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 rounded-xl bg-sky-500/15 border border-sky-400/40 px-3 py-2">
                        <button
                          type="button"
                          onClick={handleInstallApp}
                          className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#38BDF8] cursor-pointer"
                        >
                          <Download className="h-4 w-4" />
                          <span>Install Starling App</span>
                        </button>
                        <button
                          type="button"
                          aria-label="Dismiss install app prompt"
                          onClick={handleDismissInstall}
                          className="p-1 text-slate-400 hover:text-white cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      {showIosTip && (
                        <div className="rounded-xl bg-[#060913]/95 border border-sky-400/40 p-3 text-xs text-[#F8FAFC] flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            <Share className="h-4 w-4 text-[#38BDF8] shrink-0 mt-0.5" />
                            <p className="leading-relaxed">
                              <strong className="text-[#38BDF8]">iPhone / iPad:</strong> Tap{' '}
                              <strong>Share → Add to Home Screen</strong> in Safari to install the Starling Academy app.
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label="Close iOS install tip"
                            onClick={() => setShowIosTip(false)}
                            className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onBookDemo();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] cursor-pointer"
                  >
                    <span>Book Free Demo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* iOS Safari Add-to-Home-Screen Tip Banner (Desktop/Tablet header bar) */}
        <AnimatePresence>
          {showIosTip && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="hidden sm:block overflow-hidden border-t border-slate-800/80 bg-[#060913]/90 rounded-b-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-5 py-2 text-xs text-[#F8FAFC]">
                <div className="flex items-center gap-2">
                  <Share className="h-3.5 w-3.5 text-[#38BDF8] shrink-0" />
                  <span>
                    <strong className="text-[#38BDF8]">iPhone / iPad:</strong> Tap{' '}
                    <strong>Share → Add to Home Screen</strong> in Safari to install the Starling Academy app.
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close iOS install tip"
                  onClick={() => setShowIosTip(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
