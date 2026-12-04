// Gold jewelry illustrations used as floating decoration. Needs <GoldDefs /> rendered once on the page.
export function GoldDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.35" stopColor="#e6bd5a" />
          <stop offset="0.7" stopColor="#b8862f" />
          <stop offset="1" stopColor="#f0d283" />
        </linearGradient>
        <radialGradient id="g-pearl" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#efe0d6" />
          <stop offset="1" stopColor="#b9a193" />
        </radialGradient>
        <linearGradient id="g-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#cfe3ff" />
          <stop offset="1" stopColor="#8fb0e8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type P = { className?: string };

export function Pearl({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="url(#g-pearl)" />
      <ellipse cx="36" cy="30" rx="14" ry="8" fill="#fff" opacity="0.65" transform="rotate(-30 36 30)" />
    </svg>
  );
}

export function GoldRing({ className }: P) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden="true">
      <circle cx="60" cy="84" r="36" fill="none" stroke="url(#g-gold)" strokeWidth="10" />
      <circle cx="60" cy="84" r="31" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
      <polygon points="60,6 84,30 60,56 36,30" fill="url(#g-gem)" stroke="url(#g-gold)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 30 H84 M60 6 L50 30 L60 56 M60 6 L70 30 L60 56" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
    </svg>
  );
}

export function GoldHeart({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 90 C8 60 6 28 30 20 C42 16 50 24 50 31 C50 24 58 16 70 20 C94 28 92 60 50 90 Z" fill="url(#g-gold)" />
      <path d="M26 30 C30 24 38 24 42 30" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GoldStar({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points="50,6 62,37 95,38 69,59 78,92 50,73 22,92 31,59 5,38 38,37" fill="url(#g-gold)" strokeLinejoin="round" stroke="url(#g-gold)" strokeWidth="4" />
    </svg>
  );
}

export function Hoop({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="52" r="38" fill="none" stroke="url(#g-gold)" strokeWidth="8" />
      <circle cx="50" cy="52" r="34" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="50" cy="12" r="6" fill="url(#g-pearl)" />
    </svg>
  );
}
