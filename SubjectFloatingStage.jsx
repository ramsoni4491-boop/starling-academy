import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom,
  Compass,
  Globe2,
  MessageSquare,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { SUBJECT_LAB_TABS } from './academyData';

const SUBJECT_ICONS = {
  science: Atom,
  maths: Compass,
  social: Globe2,
  english: MessageSquare,
};

function ScienceScene({ onReact }) {
  const [flaskBurst, setFlaskBurst] = useState(0);
  const [atomPulse, setAtomPulse] = useState(0);

  const bubbles = [
    { cx: 64, r: 4, color: '#38BDF8', delay: 0, dur: 2.2 },
    { cx: 76, r: 5.5, color: '#10B981', delay: 0.4, dur: 2.5 },
    { cx: 56, r: 3.5, color: '#F59E0B', delay: 0.8, dur: 2.0 },
    { cx: 70, r: 4.5, color: '#A78BFA', delay: 1.2, dur: 2.6 },
    { cx: 62, r: 3, color: '#38BDF8', delay: 1.5, dur: 1.9 },
  ];

  const sparks = [
    { x: 46, y: 36, color: '#38BDF8', delay: 0.1 },
    { x: 86, y: 28, color: '#F59E0B', delay: 0.5 },
    { x: 66, y: 18, color: '#10B981', delay: 0.9 },
    { x: 96, y: 44, color: '#A78BFA', delay: 1.3 },
  ];

  return (
    <div className="relative h-full w-full flex items-center justify-between gap-2 px-3 sm:px-5">
      {/* Left: Animated Chemical Reaction Flask */}
      <motion.button
        type="button"
        aria-label="Interact with chemical reaction flask"
        onClick={(e) => {
          e.stopPropagation();
          setFlaskBurst((c) => c + 1);
          onReact('Catalyst Activated! Glowing reaction & vapor surge');
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        animate={flaskBurst > 0 ? { rotate: [0, -5, 5, -2, 0] } : {}}
        transition={{ duration: 0.45 }}
        className="relative flex-1 h-full flex items-center justify-center cursor-pointer focus:outline-none group"
      >
        <svg viewBox="0 0 140 160" className="w-32 h-36 sm:w-36 sm:h-40 overflow-visible">
          <defs>
            <linearGradient id="flaskLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8">
                <animate
                  attributeName="stop-color"
                  values="#38BDF8;#10B981;#A78BFA;#F59E0B;#38BDF8"
                  dur="5s"
                  repeatCount="indefinite"
                />
              </stop>
              <stop offset="100%" stopColor="#2563EB">
                <animate
                  attributeName="stop-color"
                  values="#2563EB;#8B5CF6;#059669;#2563EB"
                  dur="5s"
                  repeatCount="indefinite"
                />
              </stop>
            </linearGradient>
            <clipPath id="flaskClip">
              <path d="M54 34 L54 64 L26 126 Q22 136 33 138 L107 138 Q118 136 114 126 L86 64 L86 34 Z" />
            </clipPath>
          </defs>

          {/* Ambient glow behind flask */}
          <motion.circle
            cx="70"
            cy="104"
            r={flaskBurst > 0 ? 44 : 38}
            fill="url(#flaskLiquid)"
            opacity="0.18"
            animate={{ scale: [1, 1.12, 1], opacity: [0.16, 0.28, 0.16] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />

          {/* Liquid + Color-Shift Wave inside Flask */}
          <g clipPath="url(#flaskClip)">
            <motion.path
              d="M15 92 Q42 84 70 92 T125 92 L125 145 L15 145 Z"
              fill="url(#flaskLiquid)"
              opacity="0.78"
              animate={{
                d: [
                  'M15 92 Q42 83 70 92 T125 92 L125 145 L15 145 Z',
                  'M15 92 Q42 100 70 92 T125 92 L125 145 L15 145 Z',
                  'M15 92 Q42 83 70 92 T125 92 L125 145 L15 145 Z',
                ],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M15 98 Q45 106 70 98 T125 98 L125 145 L15 145 Z"
              fill="#38BDF8"
              opacity="0.35"
              animate={{
                d: [
                  'M15 98 Q45 105 70 98 T125 98 L125 145 L15 145 Z',
                  'M15 98 Q45 90 70 98 T125 98 L125 145 L15 145 Z',
                  'M15 98 Q45 105 70 98 T125 98 L125 145 L15 145 Z',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>

          {/* Rising Glowing Bubbles */}
          {bubbles.map((b, idx) => (
            <motion.circle
              key={`${idx}-${flaskBurst}`}
              cx={b.cx}
              cy={124}
              r={b.r}
              fill={b.color}
              animate={{
                cy: [124, 54, 24],
                opacity: [0, 0.95, 0],
                scale: [0.7, 1.15, 0.5],
              }}
              transition={{
                duration: b.dur,
                delay: b.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Floating Spark Particles */}
          {sparks.map((s, idx) => (
            <motion.circle
              key={`spark-${idx}-${flaskBurst}`}
              cx={s.x}
              cy={s.y}
              r="2.5"
              fill={s.color}
              animate={{
                y: [0, -14, 0],
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1.5, 0.8],
              }}
              transition={{ duration: 1.8, delay: s.delay, repeat: Infinity }}
            />
          ))}

          {/* Flask Glass Outline */}
          <path
            d="M50 32 L90 32 M54 32 L54 64 L26 126 Q22 136 33 138 L107 138 Q118 136 114 126 L86 64 L86 32"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="40" y1="114" x2="54" y2="114" stroke="#E0F2FE" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="35" y1="124" x2="48" y2="124" stroke="#E0F2FE" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>

        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/90 border border-sky-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-[#38BDF8] whitespace-nowrap">
          Lab Reaction
        </span>
      </motion.button>

      {/* Right: Orbiting Atom + Molecular / Optics Diagram */}
      <motion.button
        type="button"
        aria-label="Interact with orbiting atom diagram"
        onClick={(e) => {
          e.stopPropagation();
          setAtomPulse((c) => c + 1);
          onReact('Atomic Orbitals & Optics Wave Locked!');
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        className="relative flex-1 h-full flex flex-col items-center justify-center cursor-pointer focus:outline-none"
      >
        <svg viewBox="0 0 140 140" className="w-32 h-32 sm:w-36 sm:h-36 overflow-visible">
          {/* Optics Sine Wave at bottom */}
          <motion.path
            d="M12 122 Q32 108 52 122 T92 122 T128 122"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [0, -24] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />

          {/* Orbiting Ellipses & Electrons anchored cleanly around (70, 62) */}
          <g transform="translate(70, 62)">
            <ellipse
              cx="0"
              cy="0"
              rx="46"
              ry="17"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="46"
              ry="17"
              transform="rotate(60)"
              fill="none"
              stroke="#A78BFA"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            <ellipse
              cx="0"
              cy="0"
              rx="46"
              ry="17"
              transform="rotate(-60)"
              fill="none"
              stroke="#F59E0B"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />

            {/* Animated Orbiting Electrons (rotate around local 0,0) */}
            <motion.g
              style={{ transformOrigin: '0px 0px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: atomPulse % 2 === 1 ? 2.2 : 4.2, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="46" cy="0" r="4.2" fill="#38BDF8" />
            </motion.g>
            <g transform="rotate(60)">
              <motion.g
                style={{ transformOrigin: '0px 0px' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="-46" cy="0" r="4" fill="#A78BFA" />
              </motion.g>
            </g>
            <g transform="rotate(-60)">
              <motion.g
                style={{ transformOrigin: '0px 0px' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="46" cy="0" r="4" fill="#F59E0B" />
              </motion.g>
            </g>

            {/* Glowing Nucleus */}
            <motion.circle
              cx="0"
              cy="0"
              r="10"
              fill="#38BDF8"
              style={{ transformOrigin: '0px 0px' }}
              animate={{ scale: [1, 1.22, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <circle cx="-3" cy="-3" r="3" fill="#F8FAFC" opacity="0.8" />
          </g>
        </svg>

        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-slate-900/90 border border-violet-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300 whitespace-nowrap">
          Atom &amp; Waves
        </span>
      </motion.button>
    </div>
  );
}

function MathsScene({ onReact }) {
  const [activeToken, setActiveToken] = useState(null);

  const mathTokens = [
    { id: 'pi', label: 'Ï€', x: '7%', y: '10%', color: 'text-[#38BDF8] border-sky-400/45 bg-sky-500/15', note: 'Ï€ â‰ˆ 3.14159 â€¢ Circle Geometry' },
    { id: 'sigma', label: 'Î£', x: '80%', y: '10%', color: 'text-[#F59E0B] border-amber-400/45 bg-amber-500/15', note: 'Î£ Summation & Series Patterns' },
    { id: 'sqrt', label: 'âˆš', x: '7%', y: '70%', color: 'text-[#10B981] border-emerald-400/45 bg-emerald-500/15', note: 'âˆš Square Roots in 3 Seconds' },
    { id: 'ops', label: 'Ã— Ã·', x: '74%', y: '70%', color: 'text-violet-300 border-violet-400/45 bg-violet-500/15', note: 'Vedic Ã— Ã· Speed Multiplication' },
  ];

  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden">
      {/* Coordinate Grid + Parabola / Sine Curve SVG */}
      <svg viewBox="0 0 320 200" className="w-full h-full">
        {/* Coordinate Axes */}
        <line x1="24" y1="100" x2="296" y2="100" stroke="#334155" strokeWidth="1.2" />
        <line x1="160" y1="16" x2="160" y2="184" stroke="#334155" strokeWidth="1.2" />

        {/* Animated Sine Wave */}
        <motion.path
          d="M 28 100 Q 61 36 94 100 T 160 100 T 226 100 T 292 100"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />

        {/* Animated Parabola Curve */}
        <motion.path
          d="M 88 32 Q 160 180 232 32"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeDasharray="5 4"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />

        {/* Centered Rotating Geometric Polygon + Triangle (outer static translate prevents 0,0 clipping) */}
        <g transform="translate(160, 100)">
          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            <polygon
              points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23"
              fill="rgba(56, 189, 248, 0.08)"
              stroke="#38BDF8"
              strokeOpacity="0.6"
              strokeWidth="1.8"
            />
          </motion.g>

          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          >
            <polygon
              points="0,-28 26,20 -26,20"
              fill="rgba(245, 158, 11, 0.14)"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="4" fill="#F8FAFC" />
          </motion.g>
        </g>
      </svg>

      {/* Center Interactive Geometry Trigger */}
      <motion.button
        type="button"
        aria-label="Interact with geometry curves"
        onClick={(e) => {
          e.stopPropagation();
          setActiveToken('geo');
          onReact('Parabola + Polygon Geometry Synced!');
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute h-20 w-20 rounded-full bg-transparent cursor-pointer focus:outline-none"
      />

      {/* Floating Tappable Math Symbols */}
      {mathTokens.map((token, idx) => {
        const isPicked = activeToken === token.id;
        return (
          <motion.button
            key={token.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveToken(token.id);
              onReact(token.note);
            }}
            style={{ left: token.x, top: token.y }}
            animate={{
              y: [0, idx % 2 === 0 ? -5 : 5, 0],
              scale: isPicked ? 1.16 : 1,
            }}
            whileHover={{ scale: 1.14 }}
            whileTap={{ scale: 0.88 }}
            transition={{
              y: { duration: 2.8 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' },
              scale: { type: 'spring', stiffness: 360, damping: 16 },
            }}
            className={`absolute rounded-xl border px-3 py-1.5 font-mono-num text-sm sm:text-base font-bold backdrop-blur-md shadow-lg cursor-pointer ${token.color} ${
              isPicked ? 'ring-2 ring-white/60' : ''
            }`}
          >
            {token.label}
          </motion.button>
        );
      })}
    </div>
  );
}

function SocialScienceScene({ onReact }) {
  const [activePin, setActivePin] = useState('visnagar');

  const pins = [
    { id: 'visnagar', label: 'Visnagar Lab', x: '10%', y: '14%', note: 'Local Geography & Map Skills' },
    { id: 'civics', label: 'Civics & Law', x: '62%', y: '14%', note: 'Indian Constitution & Governance' },
    { id: 'history', label: '1857â€“1947', x: '62%', y: '72%', note: 'Visual History Timeline Mapping' },
  ];

  return (
    <div className="relative h-full w-full flex items-center justify-center overflow-hidden px-3">
      {/* Stylized Globe + Timeline Arc SVG */}
      <svg viewBox="0 0 320 200" className="w-full h-full">
        {/* Timeline Arc */}
        <motion.path
          d="M 52 164 Q 168 128 286 158"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="1.8"
          strokeDasharray="5 5"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />

        {/* Stylized Glowing Globe */}
        <g transform="translate(154, 94)">
          <circle
            cx="0"
            cy="0"
            r="54"
            fill="rgba(37, 99, 235, 0.12)"
            stroke="#38BDF8"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
          <ellipse cx="0" cy="0" rx="27" ry="54" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.3" />
          <ellipse cx="0" cy="0" rx="54" ry="19" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.3" />
          <line x1="-54" y1="0" x2="54" y2="0" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1.2" />
          {/* Stylized landmass curve */}
          <motion.path
            d="M -25 -17 Q -8 -29 10 -13 T 25 8 Q 10 25 -15 13 Z"
            fill="rgba(16, 185, 129, 0.25)"
            stroke="#10B981"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            style={{ transformOrigin: '0px 0px' }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </g>

        {/* Rotating Compass Rose in Bottom-Left (outer static translate prevents 0,0 clipping) */}
        <g transform="translate(44, 150)">
          <circle cx="0" cy="0" r="19" fill="rgba(15, 23, 42, 0.92)" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1.5" />
          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            animate={{ rotate: [0, 25, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="0,-13 4,0 0,3 -4,0" fill="#F59E0B" />
            <polygon points="0,13 4,0 0,-3 -4,0" fill="#94A3B8" />
          </motion.g>
        </g>
      </svg>

      {/* Interactive Location / Timeline Pins */}
      {pins.map((pin, idx) => {
        const isActive = activePin === pin.id;
        return (
          <motion.button
            key={pin.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePin(pin.id);
              onReact(pin.note);
            }}
            style={{ left: pin.x, top: pin.y }}
            animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            className={`absolute inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md cursor-pointer transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-violet-500/25 border-violet-300 text-white shadow-[0_0_18px_rgba(167,139,250,0.45)]'
                : 'bg-slate-900/85 border-slate-700 text-[#94A3B8] hover:text-white'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${isActive ? 'bg-[#F59E0B]' : 'bg-[#38BDF8]'}`} />
            <span>{pin.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

function EnglishScene({ onReact }) {
  const [waveBoost, setWaveBoost] = useState(0);
  const [activeNode, setActiveNode] = useState('verb');

  const bars = [18, 34, 48, 28, 52, 38, 22, 42, 26];
  const nodes = [
    { id: 'subj', label: 'Subject', color: 'border-sky-400/50 text-[#38BDF8]', note: 'Clear Subject & Noun Framing' },
    { id: 'verb', label: 'Action Verb', color: 'border-emerald-400/50 text-[#10B981]', note: 'Active Grammar in Real Speech' },
    { id: 'obj', label: 'Impact', color: 'border-amber-400/50 text-[#F59E0B]', note: 'Confident Stage & Interview Delivery' },
  ];

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-3.5 sm:p-5 overflow-hidden">
      {/* Top Floating Speech Bubbles & Typography Quote */}
      <div className="flex items-center justify-between gap-2">
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReact('â€œFluency First!â€ â€” Hesitation-Free Speaking');
          }}
          animate={{ y: [0, -5, 0] }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="relative rounded-2xl rounded-bl-sm bg-emerald-500/15 border border-emerald-400/45 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.2)] cursor-pointer whitespace-nowrap"
        >
          <span className="font-display text-sm text-[#10B981] mr-0.5">â€œ</span>
          Speak Clearly
          <span className="font-display text-sm text-[#10B981] ml-0.5">â€</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReact('Campus-to-Corporate Debates & GD Mastery!');
          }}
          animate={{ y: [0, 5, 0] }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-2xl rounded-br-sm bg-sky-500/15 border border-sky-400/45 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-sky-200 cursor-pointer whitespace-nowrap"
        >
          Grammar in Action
        </motion.button>
      </div>

      {/* Middle Sentence Structure Connectors */}
      <div className="relative flex items-center justify-between gap-1.5 sm:gap-2 my-2">
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-emerald-400/40 pointer-events-none" />
        {nodes.map((node) => {
          const picked = activeNode === node.id;
          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveNode(node.id);
                onReact(node.note);
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              className={`relative z-10 rounded-xl bg-[#060913]/95 border px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold cursor-pointer transition-all whitespace-nowrap ${
                node.color
              } ${picked ? 'ring-2 ring-emerald-400/40 scale-105' : ''}`}
            >
              {node.label}
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Fluency Sound Wave Bars */}
      <motion.button
        type="button"
        aria-label="Bounce English fluency sound wave"
        onClick={(e) => {
          e.stopPropagation();
          setWaveBoost((c) => c + 1);
          onReact('Voice Modulation & Pronunciation Boosted!');
        }}
        whileTap={{ scale: 0.96 }}
        className="mx-auto flex items-end justify-center gap-1.5 h-14 px-4 sm:px-5 py-2 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-400/50 cursor-pointer"
      >
        {bars.map((height, idx) => (
          <motion.span
            key={`${idx}-${waveBoost}`}
            animate={{
              height: [
                `${Math.max(10, height * 0.45)}px`,
                `${height}px`,
                `${Math.max(12, height * 0.5)}px`,
              ],
            }}
            transition={{
              duration: 0.9 + (idx % 3) * 0.25,
              delay: idx * 0.08,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`w-1.5 sm:w-2 rounded-full ${
              idx % 2 === 0
                ? 'bg-gradient-to-t from-[#10B981] to-[#38BDF8]'
                : 'bg-gradient-to-t from-[#2563EB] to-[#10B981]'
            }`}
          />
        ))}
        <span className="ml-2 text-[10px] font-mono-num uppercase tracking-wider text-[#94A3B8] self-center whitespace-nowrap">
          Fluency Wave
        </span>
      </motion.button>
    </div>
  );
}

export default function SubjectFloatingStage({ activeSubject, onSelectSubject }) {
  const [replayKey, setReplayKey] = useState(0);
  const [reaction, setReaction] = useState({ subjectId: '', text: '' });

  const currentSubject =
    SUBJECT_LAB_TABS.find((s) => s.id === activeSubject) || SUBJECT_LAB_TABS[0];

  const activeReactionText =
    reaction.subjectId === currentSubject.id ? reaction.text : '';

  const handleReact = (text) => {
    setReaction({ subjectId: currentSubject.id, text });
  };

  const handleReplay = (e) => {
    e.stopPropagation();
    setReplayKey((prev) => prev + 1);
    setReaction({ subjectId: currentSubject.id, text: 'Replaying animated lab scene...' });
  };

  return (
    <div>
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] animate-pulse shrink-0" />
          <span className="font-mono-num text-[11px] sm:text-xs uppercase tracking-wider text-[#94A3B8] whitespace-nowrap">
            Starling Lab Matrix
          </span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-400/50 px-2.5 py-1 text-[11px] font-semibold text-[#38BDF8] transition-colors cursor-pointer shrink-0"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay Animation</span>
        </button>
      </div>

      {/* 4 Interactive Subject Tabs */}
      <div
        role="tablist"
        aria-label="Interactive Subject Visuals"
        className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-4"
      >
        {SUBJECT_LAB_TABS.map((subj) => {
          const Icon = SUBJECT_ICONS[subj.id];
          const isActive = subj.id === currentSubject.id;
          return (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={(e) => {
                e.stopPropagation();
                setReaction({ subjectId: subj.id, text: '' });
                onSelectSubject(subj.id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-xl border px-1.5 py-2.5 text-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-800/90 border-sky-400/60 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                  : 'bg-[#0B1120]/70 border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
              }`}
            >
              <Icon className={`h-4 w-4 sm:h-5 sm:w-5 mb-1 ${subj.accent}`} />
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#F8FAFC] leading-tight">
                {subj.label}
              </span>
              {isActive && (
                <motion.span
                  layoutId="activeSubjectUnderline"
                  className="absolute bottom-0 inset-x-3 h-0.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#F59E0B]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Floating Graphics Stage (Fixed Height â€” Zero Layout Shift) */}
      <div className="relative h-[220px] sm:h-[240px] w-full rounded-2xl bg-[#0B1120]/95 border border-slate-800/90 overflow-hidden mb-3.5">
        {/* Ambient Subject Gradient + Subtle Grid */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${currentSubject.glowBg} opacity-70 transition-colors duration-500 pointer-events-none`}
        />
        <div className="absolute inset-0 bg-lab-grid opacity-45 pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSubject.id}-${replayKey}`}
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="relative h-full w-full"
          >
            {currentSubject.id === 'science' && (
              <ScienceScene onReact={handleReact} />
            )}
            {currentSubject.id === 'maths' && (
              <MathsScene onReact={handleReact} />
            )}
            {currentSubject.id === 'social' && (
              <SocialScienceScene onReact={handleReact} />
            )}
            {currentSubject.id === 'english' && (
              <EnglishScene onReact={handleReact} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Live Reaction / Subject Tagline Bar (Wraps cleanly with zero truncation) */}
      <div className="rounded-xl bg-[#0B1120]/90 border border-slate-800/90 px-3.5 py-2.5 mb-3.5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${currentSubject.badgeClass}`}
          >
            {currentSubject.label} Mode
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#10B981]">
            <CheckCircle2 className="h-3.5 w-3.5" /> CBSE &amp; GSEB
          </span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-[#F8FAFC] leading-snug">
          {activeReactionText || currentSubject.tagline}
        </p>
        <p className="text-[11px] text-[#94A3B8] mt-0.5 leading-snug">
          {currentSubject.defaultHint}
        </p>
      </div>

      {/* Bottom Speed & Skill Track Strip */}
      <div className="flex items-center justify-between rounded-xl bg-[#0B1120]/75 border border-slate-800/80 px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#F8FAFC]">
            Abacus &amp; Vedic Speed Tracks
          </p>
          <p className="text-[11px] text-[#94A3B8]">
            + Brain Development &amp; Spoken English (C2C)
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-mono-num font-semibold text-[#F59E0B] shrink-0 ml-2">
          <TrendingUp className="h-3.5 w-3.5" /> 3x Speed
        </span>
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#94A3B8] pt-3">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span>Switch subjects or tap stage graphics</span>
        </span>
        <span className="font-mono-num text-[#F8FAFC]">Visnagar</span>
      </div>
    </div>
  );
}

