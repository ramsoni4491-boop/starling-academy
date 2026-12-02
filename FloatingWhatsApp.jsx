import { MessageCircle } from 'lucide-react';
import { WHATSAPP_BASE_URL } from './academyData';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_BASE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Starling Education Academy (+91 99045 41491)"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#10B981] hover:bg-emerald-400 px-4 py-3 text-sm font-bold text-[#060913] shadow-[0_0_28px_rgba(16,185,129,0.5)] hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

