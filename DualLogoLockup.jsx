import logoImg from './logo.png';
import logo2Img from './logo2.png';

export default function DualLogoLockup({
  imgHeightClass = 'h-9 sm:h-11',
  gapClass = 'gap-2.5 sm:gap-3',
  showDivider = true,
  className = '',
}) {
  return (
    <div className={`flex items-center ${gapClass} shrink-0 ${className}`}>
      <img
        src={logoImg}
        alt="Starling Education Academy Crest Logo"
        className={`${imgHeightClass} w-auto object-contain rounded-lg bg-white/95 p-0.5 shrink-0 shadow-[0_0_16px_rgba(56,189,248,0.22)]`}
      />
      {showDivider && (
        <span
          aria-hidden="true"
          className="h-7 w-px bg-slate-700/80 shrink-0"
        />
      )}
      <img
        src={logo2Img}
        alt="Starling Education Academy Wordmark"
        className={`${imgHeightClass} w-auto object-contain rounded-lg shrink-0 border border-slate-700/70`}
      />
    </div>
  );
}
