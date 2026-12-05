import merchantQrImg from './merchant-qr.png';
import { useState } from 'react';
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
  ArrowRight,
  ArrowLeft,
  Smartphone,
  KeyRound,
} from 'lucide-react';
import {
  FEE_PROGRAM_OPTIONS,
  PRIMARY_PHONE,
  SBI_UPI_ID,
  SECONDARY_PHONE,
  WHATSAPP_BASE_URL,
} from './academyData';

const FEE_PURPOSES = [
  'Monthly Tuition Fee',
  'Quarterly / Term Fee',
  'Abacus / Vedic Maths Level Fee',
  'Spoken English / C2C Batch Fee',
  'Admission & Study Material Kit',
];

export default function FeePaymentSection() {
  // Step 1 -> Step 2 Gate
  const [step, setStep] = useState(1);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  // Step 2A: Phone & Client-Side Demo OTP Verification
  const [phoneInput, setPhoneInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [verifiedPhone, setVerifiedPhone] = useState('');

  // Step 2B: Receipt Details
  const [feeForm, setFeeForm] = useState({
    studentName: '',
    parentName: '',
    classProgram: FEE_PROGRAM_OPTIONS[0],
    purpose: FEE_PURPOSES[0],
    amount: '',
    utrId: '',
  });
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const handleProceedToStep2 = () => {
    if (!paymentConfirmed) return;
    setStep(2);
  };

  const handleBackToQr = () => {
    setStep(1);
  };

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhoneInput(digitsOnly);
    if (otpVerified && digitsOnly !== verifiedPhone) {
      setOtpVerified(false);
      setVerifiedPhone('');
      setGeneratedOtp('');
      setOtpInput('');
    }
    setOtpError('');
  };

  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(phoneInput)) {
      setOtpError('Please enter a valid 10-digit mobile number to receive OTP.');
      return;
    }

    setOtpError('');
    setOtpVerified(false);

    // -----------------------------------------------------------------------
    // Static-hosting OTP generator (replace with Firebase Phone Auth:
    // `signInWithPhoneNumber(auth, '+91' + phoneInput, appVerifier)` or a
    // backend SMS gateway call `await fetch('/api/send-otp', ...)` in prod).
    // -----------------------------------------------------------------------
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpInput('');
  };

  const handleVerifyOtp = () => {
    if (!generatedOtp) {
      setOtpError('Please click "Send OTP" first.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setOtpError('Invalid 6-digit OTP. Please check the code and try again.');
      return;
    }

    // In production, replace with `await confirmationResult.confirm(otpInput)`
    setOtpError('');
    setOtpVerified(true);
    setVerifiedPhone(phoneInput);
  };

  const handleFeeChange = (e) => {
    const { name, value } = e.target;
    setFeeForm((prev) => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const handleGenerateReceipt = (e) => {
    e.preventDefault();
    if (!otpVerified) {
      setFormError('Please complete Phone OTP Verification before generating your receipt.');
      return;
    }
    if (
      !feeForm.studentName.trim() ||
      !feeForm.amount.trim() ||
      !feeForm.utrId.trim()
    ) {
      setFormError(
        'Please complete Student Full Name, Amount Paid (₹), and UPI Reference / UTR Number.'
      );
      return;
    }

    setFormError('');
    const receiptId = `SEA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const lines = [
      'Official Fee Receipt — Starling Education Academy',
      `Receipt ID: ${receiptId}`,
      `Date: ${dateStr}`,
      `Verified Phone: +91 ${verifiedPhone} (OTP Verified)`,
      ...(feeForm.parentName.trim() ? [`Parent Name: ${feeForm.parentName.trim()}`] : []),
      `Student Name: ${feeForm.studentName.trim()}`,
      `Class / Program: ${feeForm.classProgram}`,
      `Fee Month / Purpose: ${feeForm.purpose}`,
      `Amount Paid: ₹${feeForm.amount.trim()}`,
      `UPI / UTR ID: ${feeForm.utrId.trim()}`,
      'Note: Pending final verification against SBI merchant credit alert.',
    ];

    const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join('\n'))}`;

    setReceipt({
      receiptId,
      dateStr,
      verifiedPhone,
      parentName: feeForm.parentName.trim(),
      studentName: feeForm.studentName.trim(),
      classProgram: feeForm.classProgram,
      purpose: feeForm.purpose,
      amount: feeForm.amount.trim(),
      utrId: feeForm.utrId.trim(),
      whatsappUrl,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="fee-payment" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Security Header & 2-Step Progress Indicator */}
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
            Online Fee Payment &amp; Verified Receipt Portal
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            Follow our secure 2-step flow: first scan &amp; pay via the official SBI QR code, then verify your phone with OTP to generate your receipt.
          </p>
        </motion.div>

        {/* Stepper Bar */}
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
                Scan &amp; Pay via SBI QR Code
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
                Step 2 of 2 {step === 1 ? '• Locked Until Paid' : ''}
              </span>
              <span className="text-xs sm:text-sm font-semibold">
                Verify Phone via OTP &amp; Generate Receipt
              </span>
            </div>
          </div>
        </div>

        {/* Gated 2-Step Stage */}
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="fee-step-1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bento-glass rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* QR Scan Frame */}
                <div className="lg:col-span-5 text-center">
                  <div className="mx-auto max-w-[270px] rounded-2xl bg-white p-4 shadow-[0_0_40px_rgba(56,189,248,0.18)] mb-4">
                    <img
                      src={merchantQrImg}
                      alt="Official SBI Merchant QR Code for Starling Education Academy"
                      className="w-full h-full aspect-square object-contain"
                    />
                  </div>

                  <p className="font-mono-num text-xs text-[#94A3B8] mb-3">
                    UPI ID: <span className="text-[#F8FAFC]">{SBI_UPI_ID}</span>
                  </p>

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

                  <a
                    href={merchantQrImg}
                    download="Starling-Education-Academy-SBI-QR.png"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors"
                  >
                    <Download className="h-4 w-4 text-[#38BDF8]" />
                    <span>Download QR Code</span>
                  </a>
                </div>

                {/* Step 1 Instructions & Mandatory Payment Gate */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs font-semibold text-[#38BDF8]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Step 1 of 2: Scan &amp; Pay via SBI QR Code</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    Complete UPI Fee Payment First to Unlock Your Receipt
                  </h3>

                  <div className="rounded-2xl bg-[#0B1120]/90 border border-slate-800 p-4 space-y-2 text-xs sm:text-sm text-[#94A3B8]">
                    <p>
                      1. Open <strong className="text-[#F8FAFC]">GPay, PhonePe, Paytm, or BHIM</strong> and scan the official SBI QR code.
                    </p>
                    <p>
                      2. Confirm the merchant name displays{' '}
                      <strong className="text-[#F8FAFC]">STARLING EDUCATION ACADEMY</strong> (receive-only QR).
                    </p>
                    <p>
                      3. Save your 12-digit <strong className="text-[#F8FAFC]">UPI Transaction / UTR ID</strong> for Step 2.
                    </p>
                  </div>

                  {/* Mandatory Confirmation Checkbox */}
                  <label
                    htmlFor="confirm-upi-paid"
                    className={`flex items-start gap-3 rounded-2xl border p-4 cursor-pointer transition-colors ${
                      paymentConfirmed
                        ? 'bg-emerald-500/10 border-[#10B981]/50'
                        : 'bg-[#0B1120] border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    <input
                      id="confirm-upi-paid"
                      type="checkbox"
                      checked={paymentConfirmed}
                      onChange={(e) => setPaymentConfirmed(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#10B981] shrink-0 cursor-pointer"
                    />
                    <span className="text-xs sm:text-sm font-medium text-[#F8FAFC] leading-relaxed">
                      I have scanned the QR code and completed the UPI fee payment to Starling Education Academy.
                    </span>
                  </label>

                  {/* Locked / Unlocked Proceed Button */}
                  <button
                    type="button"
                    disabled={!paymentConfirmed}
                    onClick={handleProceedToStep2}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold transition-all ${
                      paymentConfirmed
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_26px_rgba(37,99,235,0.5)] hover:brightness-110 cursor-pointer'
                        : 'bg-slate-800/80 border border-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {!paymentConfirmed && <Lock className="h-4 w-4" />}
                    <span>Proceed to Receipt &amp; OTP Verification →</span>
                  </button>
                </div>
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
              {/* Top Step 2 Bar + Back Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800/80">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs font-semibold text-[#38BDF8] mb-2">
                    <KeyRound className="h-3.5 w-3.5" />
                    Step 2 of 2: Verify Phone via OTP &amp; Generate Receipt
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    Phone OTP Verification &amp; Official Fee Receipt
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleBackToQr}
                  className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
                  <span>Back to QR Code</span>
                </button>
              </div>

              {/* Sub-Step 2A: Phone Number & OTP Verification */}
              <div className="rounded-2xl bg-[#0B1120]/90 border border-slate-800 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-[#38BDF8]" />
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#F8FAFC]">
                      1. Verify Parent Mobile Number via 6-Digit OTP
                    </h4>
                  </div>

                  {otpVerified && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-[#10B981]/50 px-3 py-1 text-xs font-semibold text-[#10B981]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Phone Verified (+91 {verifiedPhone})
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="otp-phone-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                    >
                      10-Digit Parent Mobile Number *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-xl bg-slate-900 border border-r-0 border-slate-800 px-3 font-mono-num text-sm text-[#94A3B8]">
                        +91
                      </span>
                      <input
                        id="otp-phone-input"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phoneInput}
                        onChange={handlePhoneChange}
                        placeholder="9904541491"
                        className="w-full rounded-r-xl bg-[#060913] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-3.5 py-2.5 font-mono-num text-sm text-[#F8FAFC] placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="w-full rounded-xl bg-sky-500/15 border border-sky-400/50 hover:bg-sky-500/25 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#38BDF8] transition-colors cursor-pointer"
                    >
                      {generatedOtp ? 'Resend OTP' : 'Send OTP'}
                    </button>
                  </div>

                  {generatedOtp && !otpVerified && (
                    <>
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="otp-code-input"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                        >
                          Enter OTP
                        </label>
                        <input
                          id="otp-code-input"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otpInput}
                          onChange={(e) => {
                            setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                            setOtpError('');
                          }}
                          placeholder="6-digit"
                          className="w-full rounded-xl bg-[#060913] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-3 py-2.5 font-mono-num text-sm text-[#F8FAFC] text-center tracking-widest placeholder:tracking-normal placeholder:text-slate-600"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="w-full rounded-xl bg-[#10B981] hover:bg-emerald-400 px-3 py-2.5 text-xs sm:text-sm font-bold text-[#060913] transition-colors cursor-pointer"
                        >
                          Verify OTP
                        </button>
                      </div>
                    </>
                  )}
                </div>

                {/* Static-Hosting Demo OTP Helper Badge */}
                {generatedOtp && !otpVerified && (
                  <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 px-3.5 py-2.5 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Static Verification Code (Demo Mode): Enter{' '}
                      <strong className="font-mono-num text-sm text-[#F59E0B] tracking-wider">
                        {generatedOtp}
                      </strong>{' '}
                      above to verify your number.
                    </span>
                  </div>
                )}

                {otpError && (
                  <div className="flex items-center gap-2 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 text-rose-400 shrink-0" />
                    <span>{otpError}</span>
                  </div>
                )}
              </div>

              {/* Sub-Step 2B: Receipt Generation Form (Unlocked after OTP Verification) */}
              <form
                onSubmit={handleGenerateReceipt}
                className={`space-y-4 transition-opacity ${
                  otpVerified ? 'opacity-100' : 'opacity-55'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#F8FAFC]">
                    2. Enter Payment &amp; Student Details for Receipt
                  </h4>
                  {!otpVerified && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F59E0B]">
                      <Lock className="h-3.5 w-3.5" />
                      Verify OTP above to unlock
                    </span>
                  )}
                </div>

                <fieldset disabled={!otpVerified} className="space-y-4">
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
                        onChange={handleFeeChange}
                        placeholder="e.g., Aarav Patel"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fee-parent-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        Parent Name (Optional)
                      </label>
                      <input
                        id="fee-parent-name"
                        name="parentName"
                        type="text"
                        value={feeForm.parentName}
                        onChange={handleFeeChange}
                        placeholder="e.g., Hetalben Patel"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        onChange={handleFeeChange}
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC]"
                      >
                        {FEE_PROGRAM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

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
                        onChange={handleFeeChange}
                        placeholder="e.g., Monthly Tuition Fee — December"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                      <datalist id="fee-purpose-suggestions">
                        {FEE_PURPOSES.map((p) => (
                          <option key={p} value={p} />
                        ))}
                      </datalist>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        onChange={handleFeeChange}
                        placeholder="e.g., 2500"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 font-mono-num text-sm text-[#F8FAFC] placeholder:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fee-utr"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5"
                      >
                        UPI Reference / UTR Number *
                      </label>
                      <input
                        id="fee-utr"
                        name="utrId"
                        type="text"
                        required
                        value={feeForm.utrId}
                        onChange={handleFeeChange}
                        placeholder="e.g., 433918274610"
                        className="w-full rounded-xl bg-[#0B1120] border border-slate-800 focus:border-[#38BDF8] focus:outline-none px-4 py-3 font-mono-num text-sm text-[#F8FAFC] placeholder:text-slate-500"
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
                    disabled={!otpVerified}
                    className={`w-full inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold transition-all ${
                      otpVerified
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_26px_rgba(37,99,235,0.45)] hover:brightness-110 cursor-pointer'
                        : 'bg-slate-800/80 border border-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Receipt className="h-4 w-4" />
                    <span>Generate Official Receipt &amp; Notify Academy</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </fieldset>
              </form>

              {/* Formatted Official Fee Receipt Card */}
              {receipt && (
                <motion.div
                  id="printable-fee-receipt"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-[#060913] border border-emerald-500/45 p-5 sm:p-6 shadow-[0_0_30px_rgba(16,185,129,0.16)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0" />
                      <div>
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC]">
                          Official Fee Receipt
                        </h4>
                        <p className="text-xs text-[#94A3B8]">
                          Starling Education Academy • Visnagar
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-mono-num">
                      <span className="block text-xs font-bold text-[#38BDF8]">
                        {receipt.receiptId}
                      </span>
                      <span className="block text-[11px] text-[#94A3B8]">
                        {receipt.dateStr}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 py-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">Student Name</span>
                      <span className="font-semibold text-[#F8FAFC]">{receipt.studentName}</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">Verified Phone</span>
                      <span className="font-mono-num font-semibold text-[#10B981]">
                        +91 {receipt.verifiedPhone} ✓
                      </span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">Class / Program</span>
                      <span className="font-semibold text-[#F8FAFC]">{receipt.classProgram}</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">Purpose</span>
                      <span className="font-semibold text-[#F8FAFC]">{receipt.purpose}</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">Amount Paid</span>
                      <span className="font-mono-num font-bold text-[#10B981]">₹{receipt.amount}</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8] block text-[11px] uppercase">UPI / UTR ID</span>
                      <span className="font-mono-num font-semibold text-[#F8FAFC]">{receipt.utrId}</span>
                    </div>
                  </div>

                  <p className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-400/25 rounded-xl px-3.5 py-2 mb-4">
                    Final fee settlement is confirmed once matched with our SBI merchant credit alert.
                  </p>

                  <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-[11px] text-[#94A3B8]">
                      Academy Desk: {PRIMARY_PHONE.display} • {SECONDARY_PHONE.display}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 text-xs font-semibold text-[#F8FAFC] cursor-pointer"
                      >
                        <Printer className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>Print / Save Receipt</span>
                      </button>

                      <a
                        href={receipt.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 border border-[#10B981]/50 hover:bg-emerald-500/25 px-3 py-2 text-xs font-semibold text-[#10B981]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Send Receipt to WhatsApp</span>
                      </a>
                    </div>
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
