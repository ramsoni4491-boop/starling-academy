import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Zap,
  Timer,
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SPEED_CHALLENGE_QUESTIONS } from './academyData';

export default function SpeedChallenge({ onBookSpeedDemo }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const currentQuestion = SPEED_CHALLENGE_QUESTIONS[currentIdx];

  useEffect(() => {
    if (!timerActive || finished) return undefined;
    const interval = setInterval(() => {
      setElapsedMs((prev) => prev + 100);
    }, 100);
    return () => clearInterval(interval);
  }, [timerActive, finished]);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38BDF8', '#2563EB', '#F59E0B', '#10B981'],
      });
    } catch {
      // Ignore confetti errors in restricted environments
    }
  };

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null || finished) return;
    if (!timerActive) setTimerActive(true);

    setSelectedOption(optionIndex);
    const isCorrect = optionIndex === currentQuestion.answerIndex;
    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(nextScore);

    if (currentIdx === SPEED_CHALLENGE_QUESTIONS.length - 1 && nextScore === 3) {
      setTimeout(() => triggerCelebration(), 220);
    }
  };

  const handleNext = () => {
    if (currentIdx < SPEED_CHALLENGE_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      setTimerActive(false);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setElapsedMs(0);
    setTimerActive(false);
  };

  const secondsDisplay = (elapsedMs / 1000).toFixed(1);

  return (
    <section id="speed-challenge" className="relative py-16 sm:py-24 scroll-mt-24">
      {/* Subtle radial amber/cyan spotlight */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="mx-auto max-w-3xl h-full bg-gradient-to-b from-blue-600/10 via-amber-500/5 to-transparent blur-3xl rounded-full" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="bento-glass rounded-3xl p-6 sm:p-10 shadow-[0_25px_70px_-20px_rgba(37,99,235,0.3)]"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-400/35 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F59E0B] mb-2.5">
                <Zap className="h-3.5 w-3.5" />
                Test Your Speed â€¢ Live Lab Widget
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                10-Second Vedic Maths &amp; Logic Mini-Challenge
              </h2>
              <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
                Answer 3 rapid-fire questionsâ€”see how Starlingâ€™s shortcuts turn tough math into instant mental wins.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
              <div className="rounded-xl bg-[#0B1120] border border-slate-800 px-3.5 py-2 text-center">
                <div className="flex items-center gap-1.5 font-mono-num text-sm font-bold text-[#38BDF8]">
                  <Timer className="h-4 w-4" />
                  <span>{secondsDisplay}s</span>
                </div>
                <span className="block text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Elapsed
                </span>
              </div>
              <div className="rounded-xl bg-[#0B1120] border border-slate-800 px-3.5 py-2 text-center">
                <div className="font-mono-num text-sm font-bold text-[#F59E0B]">
                  {score}/{SPEED_CHALLENGE_QUESTIONS.length}
                </div>
                <span className="block text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Score
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Body */}
          <div className="pt-6">
            <AnimatePresence mode="wait">
              {!finished ? (
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Progress Bar */}
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
                    <span className="font-semibold text-[#38BDF8]">
                      Question {currentIdx + 1} of {SPEED_CHALLENGE_QUESTIONS.length} â€¢ {currentQuestion.tag}
                    </span>
                    <span className="font-mono-num">
                      {Math.round(((currentIdx + (selectedOption !== null ? 1 : 0)) / SPEED_CHALLENGE_QUESTIONS.length) * 100)}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden mb-6">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] transition-all duration-300"
                      style={{
                        width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / SPEED_CHALLENGE_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Prompt */}
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[#F8FAFC] mb-5">
                    {currentQuestion.prompt}
                  </h3>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                    {currentQuestion.options.map((option, idx) => {
                      const isPicked = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.answerIndex;
                      const showResult = selectedOption !== null;

                      let btnStyle =
                        'bg-[#0B1120] border-slate-800 text-[#F8FAFC] hover:border-sky-400/60 hover:bg-slate-800/70';
                      if (showResult && isCorrect) {
                        btnStyle = 'bg-emerald-500/15 border-[#10B981] text-[#F8FAFC]';
                      } else if (showResult && isPicked && !isCorrect) {
                        btnStyle = 'bg-rose-500/15 border-rose-500 text-rose-200';
                      } else if (showResult) {
                        btnStyle = 'bg-[#0B1120]/60 border-slate-800/70 text-[#94A3B8] opacity-70';
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={selectedOption !== null}
                          onClick={() => handleSelectOption(idx)}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left font-mono-num text-base font-semibold transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {showResult && isCorrect && (
                            <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0" />
                          )}
                          {showResult && isPicked && !isCorrect && (
                            <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Instant Trick Explanation + Next Button */}
                  {selectedOption !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-sky-500/10 border border-sky-400/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="text-xs sm:text-sm text-[#F8FAFC]">
                        <span className="font-semibold text-[#38BDF8] block mb-0.5">
                          {selectedOption === currentQuestion.answerIndex
                            ? 'Spot On! Starling Shortcut:'
                            : 'Hereâ€™s the 3-Second Vedic Shortcut:'}
                        </span>
                        <span className="text-[#94A3B8]">{currentQuestion.trick}</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white shrink-0 cursor-pointer hover:brightness-110 transition-all"
                      >
                        <span>
                          {currentIdx < SPEED_CHALLENGE_QUESTIONS.length - 1
                            ? 'Next Question'
                            : 'See My Result'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-400/40 text-[#F59E0B] mb-4 shadow-[0_0_30px_rgba(245,158,11,0.25)]">
                    <Trophy className="h-8 w-8" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] mb-2">
                    {score === 3
                      ? 'Genius Speed! 3/3 Mastered!'
                      : score === 2
                      ? 'Great Reflexes! 2/3 Correct'
                      : `You Scored ${score}/3 â€” Imagine After 4 Weeks!`}
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-6">
                    Completed in <span className="font-mono-num font-bold text-[#38BDF8]">{secondsDisplay}s</span>.{' '}
                    {score === 3
                      ? 'Your mental agility is sharpâ€”take it to competition level with our Abacus & Vedic Maths lab.'
                      : 'With Starlingâ€™s Vedic & Abacus techniques, students solve problems like these in under 3 seconds without a pen.'}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={onBookSpeedDemo}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.5)] hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Unlock Full Speed Potential â€” Book Demo</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1120] border border-slate-700 hover:border-sky-400/60 px-5 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4 text-[#94A3B8]" />
                      <span>Retry Challenge</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

