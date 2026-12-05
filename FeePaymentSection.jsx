import merchantQrImg from './merchant-qr.png';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  ShieldCheck,
  Download,
  CheckCircle2,
  Printer,
  MessageCircle,
  AlertCircle,
  Receipt,
  ArrowLeft,
  KeyRound,
  FileCheck2,
  RotateCcw,
} from 'lucide-react';
import {
  FEE_PROGRAM_OPTIONS,
  PRIMARY_PHONE,
  SBI_UPI_ID,
  SECONDARY_PHONE,
  WHATSAPP_BASE_URL,
} from './academyData';

// Configurable 4-digit Academy Approval Code (change anytime, e.g., daily or weekly).
// After matching the parent's UTR against your SBI merchant credit alert, reply with
// this code on WhatsApp so the parent can unlock their Official Verified Receipt.
const ACADEMY_APPROVAL_CODE = '4491';

const STORAGE_KEY = 'starling_fee_payment_v1';

const FEE_PURPOSES = [
  'Monthly Tuition Fee',
  'Quarterly / Term Fee',
  'Abacus / Vedic Maths Level Fee',
  'Spoken English / C2C Batch Fee',
  'Admission & Study Material Kit',
];

const DEFAULT_FORM = {
  studentName: '',
  classProgram: FEE_PROGRAM_OPTIONS[0],
  purpose: FEE_PURPOSES[0],
  amount: '',
  utrId: '',
  parentContact: '',
};

function loadSavedFeeSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Ignore storage read errors in private browsing
  }
  return null;
}

export default function FeePaymentSection() {
  const saved = loadSavedFeeSession();

  const [step, setStep] = useState(saved?.step === 2 ? 2 : 1);
  const [refId, setRefId] = useState(saved?.refId || '');
  const [feeForm, setFeeForm] = useState({
    ...DEFAULT_FORM,
    ...(saved?.formData || {}),
  });
  const [whatsappUrl, setWhatsappUrl] = useState(saved?.whatsappUrl || '');
  const [approvalCode, setApprovalCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [formError, setFormError] = useState('');
  // 'official' | 'provisional' | null
  const [receiptMode, setReceiptMode] = useState(saved?.receiptMode || null);
  const [receiptDate, setReceiptDate] = useState(saved?.receiptDate || '');

  // Persist entered details in localStorage across WhatsApp app/tab switches
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          step,
          refId,
          formData: feeForm,
          whatsappUrl,
          receiptMode,
          receiptDate,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [step, refId, feeForm, whatsappUrl, receiptMode, receiptDate]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFeeForm((prev) => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const buildWhatsAppProofUrl = (currentRefId) => {
    const lines = [
      'Hello Starling Education Academy, please verify my UPI fee payment and share the 4-digit receipt approval code:',
      `Payment Reference ID: ${currentRefId}`,
      `Student Name: ${feeForm.studentName.trim()}`,
      `Class / Program: ${feeForm.classProgram}`,
      `Fee Month / Purpose: ${feeForm.purpose}`,
      `Amount Paid: ₹${feeForm.amount.trim()}`,
      `UPI / UTR ID: ${feeForm.utrId.trim()}`,
      `Parent Name & WhatsApp: ${feeForm.parentContact.trim()}`,
    ];
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSendProofOnWhatsApp = (e) => {
    e.preventDefault();
    if (
      !feeForm.studentName.trim() ||
      !feeForm.purpose.trim() ||
      !feeForm.amount.trim() ||
      !feeForm.utrId.trim() ||
      !feeForm.parentContact.trim()
    ) {
      setFormError(
        'Please complete Student Full Name, Fee Month / Purpose, Amount Paid (₹), UPI Transaction / UTR ID, and Parent Name & WhatsApp Number.'
      );
      return;
    }

    setFormError('');
    const nextRefId = refId || `SEA-REF-${Math.floor(1000 + Math.random() * 9000)}`;
    const nextWhatsappUrl = buildWhatsAppProofUrl(nextRefId);
    const todayStr =
      receiptDate ||
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

    setRefId(nextRefId);
    setWhatsappUrl(nextWhatsappUrl);
    setReceiptDate(todayStr);
    setStep(2);

    window.open(nextWhatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleUnlockOfficialReceipt = (e) => {
    e.preventDefault();
    if (approvalCode.trim() !== ACADEMY_APPROVAL_CODE) {
      setCodeError(
        'Invalid 4-digit approval code. Please enter the code sent by Starling Education Academy on WhatsApp.'
      );
      return;
    }
    setCodeError('');
    if (!receiptDate) {
      setReceiptDate(
        new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      );
    }
    setReceiptMode('official');
  };

  const handleGenerateProvisionalSlip = () => {
    setCodeError('');
    if (!receiptDate) {
      setReceiptDate(
        new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      );
    }
    setReceiptMode('provisional');
  };

  const handleResetPayment = () => {
    setStep(1);
    setRefId('');
    setFeeForm(DEFAULT_FORM);
    setWhatsappUrl('');
    setApprovalCode('');
    setCodeError('');
    setFormError('');
    setReceiptMode(null);
    setReceiptDate('');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="fee-payment" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Security Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/35 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#10B981] mb-3">
            <Lock className="h-3.5 w-3.5" />
            256-Bit HTTPS Encrypted • Official SBI Merchant QR
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC] mb-2.5">
            Online Fee Payment &amp; WhatsApp Receipt Verification
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Scan our official SBI Merchant QR, send your UTR details directly on WhatsApp, and unlock your verified Official Fee Receipt or download an instant Provisional Slip.
          </p>
        </motion.div>

        {/* 2-Step Progress Stepper */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <div
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
              step === 1
                ? 'bg-sky-500/15 border-[#38BDF8]/60 text-[#F8FAFC]'
                : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono-num text-xs font-bold ${
                step === 1
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-[#10B981] text-[#060913]'
              }`}
            >
              {step === 1 ? '01' : '✓'}
            </span>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-[#94A3B8]">
                Step 1 of 2
              </span>
              <span className="text-xs sm:text-sm font-semibold">
                Scan SBI QR Code &amp; Enter Fee Details
              </span>
            </div>
          </div>

          <div
            className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
              step === 2
                ? 'bg-sky-500/15 border-[#38BDF8]/60 text-[#F8FAFC]'
                : 'bg-slate-900/70 border-slate-800 text-[#94A3B8]'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono-num text-xs font-bold ${
                step === 2
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-800 text-[#94A3B8]'
              }`}
            >
              {step === 2 ? '02' : <Lock className="h-3.5 w-3.5" />}
            </span>
            <div className="text-left">
              <span className="block text-[10px] uppercase tracking-wider text-[#94A3B8]">
                Step 2 of 2 {step === 1 ? '• Send Proof First' : ''}
              </span>
              <span className="text-xs sm:text-sm font-semibold">
                Unlock Official Receipt (or Provisional Slip)
              </span>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="fee-step-1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              {/* Left Card: Scan & Pay via Official SBI Merchant QR */}
              <div className="lg:col-span-5 bento-glass rounded-3xl p-6 sm:p-7 text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs font-semibold text-[#38BDF8] mb-4">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Scan &amp; Pay via SBI Merchant QR</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mb-1">
                  Starling Education Academy
                </h3>
                <p className="font-mono-num text-xs text-[#94A3B8] mb-4">
                  UPI ID: <span className="text-[#F8FAFC]">{SBI_UPI_ID}</span>
                </p>

                <div className="mx-auto max-w-[260px] rounded-2xl bg-white p-4 shadow-[0_0_40px_rgba(56,189,248,0.18)] mb-4">
                  <img
                    src={merchantQrImg}
                    alt="Official SBI Merchant QR Code for Starling Education Academy"
                    className="w-full h-full aspect-square object-contain"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                  {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                    <span
                      key={app}
                      className="rounded-lg bg-[#0B1120] border border-slate-800 px-3 py-1 text-xs font-semibold text-[#F8FAFC]"
                    >
                      {app}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                  Receive-only official SBI Merchant QR for{' '}
                  <strong className="text-[#F8FAFC]">Starling Education Academy</strong>. Save your 12-digit UTR ID after paying.
                </p>

                <a
                  href={merchantQrImg}
                  download="Starling-Education-Academy-SBI-QR.png"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-4 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors"
                >
                  <Download className="h-4 w-4 text-[#38BDF8]" />
                  <span>Download QR Code</span>
                </a>
              </div>

              {/* Right Card: Fee Details Form -> WhatsApp Verification */}
              <div className="lg:col-span-7 bento-glass rounded-3xl p-6 sm:p-7">
                <div className="mb-5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    Enter Fee Payment Details
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                    After scanning &amp; paying via UPI, send your payment proof on WhatsApp ({PRIMARY_PHONE.display}) to unlock your receipt.
                  </p>
                </div>

                <form onSubmit={handleSendProofOnWhatsApp} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fee-student-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Student Full Name *
                      </label>
                      <input
                        id="fee-student-name"
                        name="studentName"
                        type="text"
                        required
                        value={feeForm.studentName}
                        onChange={handleFormChange}
                        placeholder="e.g., Aarav Patel"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fee-class-program"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Class / Program *
                      </label>
                      <select
                        id="fee-class-program"
                        name="classProgram"
                        value={feeForm.classProgram}
                        onChange={handleFormChange}
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC]"
                      >
                        {FEE_PROGRAM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fee-purpose"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Fee Month / Purpose *
                      </label>
                      <input
                        id="fee-purpose"
                        name="purpose"
                        type="text"
                        list="fee-purpose-suggestions"
                        required
                        value={feeForm.purpose}
                        onChange={handleFormChange}
                        placeholder="e.g., Monthly Tuition Fee — December"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                      <datalist id="fee-purpose-suggestions">
                        {FEE_PURPOSES.map((p) => (
                          <option key={p} value={p} />
                        ))}
                      </datalist>
                    </div>

                    <div>
                      <label
                        htmlFor="fee-amount"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Amount Paid (₹) *
                      </label>
                      <input
                        id="fee-amount"
                        name="amount"
                        type="number"
                        min="1"
                        required
                        value={feeForm.amount}
                        onChange={handleFormChange}
                        placeholder="e.g., 2500"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 font-mono-num text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fee-utr"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        UPI Transaction / UTR ID *
                      </label>
                      <input
                        id="fee-utr"
                        name="utrId"
                        type="text"
                        required
                        value={feeForm.utrId}
                        onChange={handleFormChange}
                        placeholder="e.g., 433918274610"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 font-mono-num text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fee-parent"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Parent Name &amp; WhatsApp Number *
                      </label>
                      <input
                        id="fee-parent"
                        name="parentContact"
                        type="text"
                        required
                        value={feeForm.parentContact}
                        onChange={handleFormChange}
                        placeholder="e.g., Hetalben Patel (+91 98765 43210)"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/40 p-3 text-xs sm:text-sm text-rose-200">
                      <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#10B981] hover:bg-emerald-400 px-6 py-3.5 text-sm sm:text-base font-bold text-[#060913] shadow-[0_0_26px_rgba(16,185,129,0.4)] transition-all cursor-pointer"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>1. Send Payment Proof on WhatsApp →</span>
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="fee-step-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bento-glass rounded-3xl p-6 sm:p-8 space-y-6"
            >
              {/* Saved Payment Reference Summary Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-[#10B981]/40 px-3 py-0.5 text-xs font-semibold text-[#10B981]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Proof Prepared • {refId}
                    </span>
                    <span className="font-mono-num text-xs text-[#38BDF8]">
                      ₹{feeForm.amount} • UTR: {feeForm.utrId}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    Unlock Your Official Receipt (or Download Provisional Slip)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
                    Saved for <strong className="text-[#F8FAFC]">{feeForm.studentName}</strong> ({feeForm.classProgram}) — persists automatically while you switch to WhatsApp.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 border border-[#10B981]/50 hover:bg-emerald-500/25 px-3.5 py-2 text-xs font-semibold text-[#10B981]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Open WhatsApp Again</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>Edit Details / QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetPayment}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-slate-600 px-3 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>New Payment</span>
                  </button>
                </div>
              </div>

              {/* Two-Option Completion Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Option 1: Official Verified Receipt Unlock */}
                <form
                  onSubmit={handleUnlockOfficialReceipt}
                  className="lg:col-span-7 rounded-2xl bg-[#0B1120]/95 border border-sky-500/35 p-5 sm:p-6 flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <KeyRound className="h-4 w-4 text-[#38BDF8]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                        Option 1 • Academy Confirmed
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#F8FAFC] mb-1">
                      Official Verified Receipt Unlock
                    </h4>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                      Once Starling Education Academy verifies your SBI credit alert and replies on WhatsApp with the 4-digit code, enter it below to unlock your verified receipt.
                    </p>

                    <label
                      htmlFor="academy-approval-code"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      Enter 4-Digit Academy Approval Code
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="academy-approval-code"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={approvalCode}
                        onChange={(e) => {
                          setApprovalCode(e.target.value.replace(/\D/g, '').slice(0, 4));
                          setCodeError('');
                        }}
                        placeholder="4-digit code"
                        className="sm:w-44 rounded-xl bg-[#060913] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 font-mono-num text-base text-[#F8FAFC] text-center tracking-[0.35em] placeholder:tracking-normal placeholder:text-sm placeholder:text-slate-600"
                      />

                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45)] hover:brightness-110 transition-all cursor-pointer"
                      >
                        <Receipt className="h-4 w-4" />
                        <span>Generate Official Receipt</span>
                      </button>
                    </div>

                    {codeError && (
                      <div className="mt-3 flex items-start gap-2 text-xs text-rose-300">
                        <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{codeError}</span>
                      </div>
                    )}
                  </div>
                </form>

                {/* Option 2: Instant Provisional Acknowledgment Slip */}
                <div className="lg:col-span-5 rounded-2xl bg-[#0B1120]/85 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <FileCheck2 className="h-4 w-4 text-[#F59E0B]" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                        Option 2 • No Waiting
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#F8FAFC] mb-1">
                      Instant Provisional Acknowledgment Slip
                    </h4>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                      Need a copy right away? Generate a{' '}
                      <strong className="text-[#F8FAFC]">
                        Provisional Fee Submission Slip (Subject to SBI Bank Verification)
                      </strong>{' '}
                      immediately.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateProvisionalSlip}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500/15 border border-amber-400/50 hover:bg-amber-500/25 px-4 py-3 text-sm font-semibold text-[#F59E0B] transition-colors cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Download / Print Provisional Slip</span>
                  </button>
                </div>
              </div>

              {/* Rendered Official Fee Receipt OR Provisional Slip */}
              {receiptMode && (
                <motion.div
                  id="printable-fee-receipt"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl bg-[#060913] p-5 sm:p-6 border ${
                    receiptMode === 'official'
                      ? 'border-emerald-500/55 shadow-[0_0_32px_rgba(16,185,129,0.2)]'
                      : 'border-amber-400/50 shadow-[0_0_28px_rgba(245,158,11,0.14)]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                    <div className="flex items-start gap-2.5">
                      {receiptMode === 'official' ? (
                        <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
                      ) : (
                        <FileCheck2 className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC]">
                          {receiptMode === 'official'
                            ? 'Starling Education Academy Official Fee Receipt'
                            : 'Provisional Fee Submission Slip'}
                        </h4>
                        <p
                          className={`text-xs font-semibold ${
                            receiptMode === 'official' ? 'text-[#10B981]' : 'text-[#F59E0B]'
                          }`}
                        >
                          {receiptMode === 'official'
                            ? 'Verified via WhatsApp & SBI Merchant Record'
                            : 'Subject to SBI Bank Verification'}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-mono-num">
                      <span className="block text-xs font-bold text-[#38BDF8]">{refId}</span>
                      <span className="block text-[11px] text-[#94A3B8]">{receiptDate}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 py-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        Student Full Name
                      </span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {feeForm.studentName}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        Class / Program
                      </span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {feeForm.classProgram}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        Fee Month / Purpose
                      </span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {feeForm.purpose}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        Amount Paid
                      </span>
                      <span className="font-mono-num font-bold text-[#10B981]">
                        ₹{feeForm.amount}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        UPI Transaction / UTR ID
                      </span>
                      <span className="font-mono-num font-semibold text-[#F8FAFC]">
                        {feeForm.utrId}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">
                        Parent Name &amp; WhatsApp
                      </span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {feeForm.parentContact}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-[11px] text-[#94A3B8]">
                      SF-001/002, Sanskruti S-Square, Visnagar • {PRIMARY_PHONE.display} • {SECONDARY_PHONE.display}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:brightness-110 cursor-pointer shrink-0"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>Print / Save as PDF</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
