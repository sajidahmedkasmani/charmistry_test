'use client';

export const CHARM_ART_KEYS = [
  { key: 'cherry', label: 'Cherries' },
  { key: 'bow', label: 'Coquette Bow' },
  { key: 'flower', label: 'Blossom Flower' },
  { key: 'pearl', label: 'Pearl Heart' },
  { key: 'fly', label: 'Butterfly' },
  { key: 'snow', label: 'Snowflake' },
  { key: 'heart', label: 'Ruby Heart' },
  { key: 'clover', label: 'Lucky Clover' },
  { key: 'lock', label: 'Padlock' },
  { key: 'a', label: 'Initial Medallion' },
  { key: 'moon', label: 'Crescent Moon' },
  { key: 'star', label: 'North Star' },
  { key: 'evil_eye', label: 'Evil Eye' },
  { key: 'sun', label: 'Sunburst' },
  { key: 'crown', label: 'Royal Crown' },
  { key: 'diamond', label: 'Solitaire Gem' },
] as const;

export const ART: Record<string, string> = {
  cherry: `
    <path d="M20 7 C18 14, 14 19, 13 24" stroke="#3b7a44" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M20 7 C22 14, 26 19, 27 24" stroke="#3b7a44" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M20 8 C24 6, 29 8, 27 12 C24 12, 21 11, 20 8 Z" fill="#5ca364" stroke="#2c5e34" stroke-width="1"/>
    <circle cx="13" cy="29" r="7" fill="#c91834" stroke="#7a0b1d" stroke-width="1.2"/>
    <circle cx="27" cy="29" r="7" fill="#d91e3b" stroke="#7a0b1d" stroke-width="1.2"/>
    <ellipse cx="10.8" cy="26.5" rx="2.1" ry="1.3" transform="rotate(-28 10.8 26.5)" fill="#ff9eb0" opacity="0.85"/>
    <ellipse cx="24.8" cy="26.5" rx="2.1" ry="1.3" transform="rotate(-28 24.8 26.5)" fill="#ff9eb0" opacity="0.85"/>
  `,
  bow: `
    <path d="M20 19 C13 10, 4 12, 6 20 C7 25, 14 23, 20 20 Z" fill="#f58aa4" stroke="#a63c58" stroke-width="1.3"/>
    <path d="M20 19 C27 10, 36 12, 34 20 C33 25, 26 23, 20 20 Z" fill="#f58aa4" stroke="#a63c58" stroke-width="1.3"/>
    <path d="M18 21 L11 36 L16 33 L19 22 Z" fill="#e66b89" stroke="#a63c58" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M22 21 L29 36 L24 33 L21 22 Z" fill="#e66b89" stroke="#a63c58" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="20" cy="20" r="3.4" fill="#ffd6e0" stroke="#a63c58" stroke-width="1.3"/>
    <circle cx="19" cy="19" r="1" fill="#fff"/>
  `,
  flower: `
    <g stroke="#b87c24" stroke-width="1.1">
      <circle cx="20" cy="14" r="6" fill="#fff6e5"/>
      <circle cx="28" cy="20" r="6" fill="#ffefd6"/>
      <circle cx="25" cy="29" r="6" fill="#fff6e5"/>
      <circle cx="15" cy="29" r="6" fill="#ffefd6"/>
      <circle cx="12" cy="20" r="6" fill="#fff6e5"/>
    </g>
    <circle cx="20" cy="22" r="5" fill="#eab338" stroke="#9e6d14" stroke-width="1.2"/>
    <circle cx="18.6" cy="20.6" r="1.4" fill="#fff7d6"/>
  `,
  pearl: `
    <path d="M20 35 C12 29, 7 23, 7 17 C7 12.5, 10.5 9.5, 14.5 9.5 C17.2 9.5, 19.2 11, 20 12.8 C20.8 11, 22.8 9.5, 25.5 9.5 C29.5 9.5, 33 12.5, 33 17 C33 23, 28 29, 20 35 Z" fill="#fbf6ef" stroke="#c8ab6e" stroke-width="1.6"/>
    <ellipse cx="14.5" cy="15.5" rx="3.2" ry="2" transform="rotate(-25 14.5 15.5)" fill="#ffffff"/>
    <circle cx="25" cy="20" r="1.2" fill="#e9dcc7"/>
  `,
  fly: `
    <path d="M20 20 C14 10, 4 10, 6 20 C7 24, 14 23, 20 21 Z" fill="#9bc9ff" stroke="#3c629c" stroke-width="1.3"/>
    <path d="M20 20 C26 10, 36 10, 34 20 C33 24, 26 23, 20 21 Z" fill="#9bc9ff" stroke="#3c629c" stroke-width="1.3"/>
    <path d="M20 22 C13 23, 8 29, 11 34 C14 37, 19 32, 20 24 Z" fill="#bfdfff" stroke="#3c629c" stroke-width="1.2"/>
    <path d="M20 22 C27 23, 32 29, 29 34 C26 37, 21 32, 20 24 Z" fill="#bfdfff" stroke="#3c629c" stroke-width="1.2"/>
    <ellipse cx="20" cy="23" rx="1.6" ry="7.5" fill="#d4af37" stroke="#7d5e12" stroke-width="1"/>
    <circle cx="12" cy="17" r="1.4" fill="#fff"/>
    <circle cx="28" cy="17" r="1.4" fill="#fff"/>
  `,
  snow: `
    <g stroke="#7db5e8" stroke-width="2" stroke-linecap="round">
      <line x1="20" y1="9" x2="20" y2="37"/>
      <line x1="8" y1="16" x2="32" y2="30"/>
      <line x1="32" y1="16" x2="8" y2="30"/>
    </g>
    <g stroke="#d8ecff" stroke-width="1.3" stroke-linecap="round">
      <path d="M17 12 L20 15 L23 12 M17 34 L20 31 L23 34"/>
      <path d="M10 19 L14 19.5 L12.5 15.5 M30 27 L26 26.5 L27.5 30.5"/>
      <path d="M27.5 15.5 L26 19.5 L30 19 M12.5 30.5 L14 26.5 L10 27"/>
    </g>
    <circle cx="20" cy="23" r="2.8" fill="#ffffff" stroke="#5b97cf" stroke-width="1.3"/>
  `,
  heart: `
    <path d="M20 36 C11 29.5, 6 23.5, 6 17 C6 12, 10 9, 14.5 9 C17.3 9, 19.2 10.6, 20 12.6 C20.8 10.6, 22.7 9, 25.5 9 C30 9, 34 12, 34 17 C34 23.5, 29 29.5, 20 36 Z" fill="#c91834" stroke="#d4af37" stroke-width="1.7"/>
    <path d="M11 16.5 C11 13.8, 13.2 12, 15.5 12" stroke="#ff9db0" stroke-width="2" stroke-linecap="round" fill="none"/>
  `,
  clover: `
    <g stroke="#296338" stroke-width="1.2">
      <circle cx="20" cy="14.5" r="5.5" fill="#4aa363"/>
      <circle cx="20" cy="29.5" r="5.5" fill="#3c8f54"/>
      <circle cx="12.5" cy="22" r="5.5" fill="#4aa363"/>
      <circle cx="27.5" cy="22" r="5.5" fill="#3c8f54"/>
    </g>
    <path d="M20 29 C20 35, 22 38, 25 39" stroke="#296338" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="20" cy="22" r="2.6" fill="#d4af37" stroke="#856312" stroke-width="1"/>
  `,
  lock: `
    <path d="M14 19 V14 C14 10.5, 16.7 8, 20 8 C23.3 8, 26 10.5, 26 14 V19" fill="none" stroke="#c79e2c" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="10" y="18" width="20" height="17" rx="4" fill="#f3d26c" stroke="#9e7417" stroke-width="1.5"/>
    <rect x="12" y="20" width="16" height="4" rx="2" fill="#fff2bd" opacity="0.7"/>
    <circle cx="20" cy="26" r="2.2" fill="#5e4107"/>
    <path d="M19.2 27.5 L20.8 27.5 L21.2 31.5 L18.8 31.5 Z" fill="#5e4107"/>
  `,
  a: `
    <circle cx="20" cy="23" r="12" fill="#f7e199" stroke="#b38422" stroke-width="1.8"/>
    <circle cx="20" cy="23" r="9.4" fill="none" stroke="#d4af37" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="20" y="28" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="14" fill="#593e08">A</text>
  `,
  moon: `
    <path d="M25 10 C17 11, 12 18, 13.5 26 C15 33, 22 37, 29 34 C22 33.5, 18.5 28, 19 21.5 C19.5 16, 22 12, 25 10 Z" fill="#f5d56c" stroke="#a67c19" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="27" cy="18" r="1.4" fill="#fff7d1"/>
  `,
  star: `
    <polygon points="20,8 23.6,16.4 32.8,17.2 25.8,23.2 28,32.2 20,27.3 12,32.2 14.2,23.2 7.2,17.2 16.4,16.4" fill="#f5d56c" stroke="#a67c19" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="20" cy="21" r="2.2" fill="#fff8d9"/>
  `,
  evil_eye: `
    <path d="M7 23 C12 15, 28 15, 33 23 C28 31, 12 31, 7 23 Z" fill="#1854a8" stroke="#d4af37" stroke-width="1.8"/>
    <circle cx="20" cy="23" r="5.5" fill="#ffffff"/>
    <circle cx="20" cy="23" r="3.4" fill="#46a3e6"/>
    <circle cx="20" cy="23" r="1.6" fill="#0d1b33"/>
    <circle cx="18.8" cy="21.6" r="0.8" fill="#ffffff"/>
  `,
  sun: `
    <circle cx="20" cy="23" r="7.2" fill="#f4ca57" stroke="#a67c19" stroke-width="1.4"/>
    <g stroke="#d4af37" stroke-width="2" stroke-linecap="round">
      <line x1="20" y1="9" x2="20" y2="13"/>
      <line x1="20" y1="33" x2="20" y2="37"/>
      <line x1="6" y1="23" x2="10" y2="23"/>
      <line x1="30" y1="23" x2="34" y2="23"/>
      <line x1="10.5" y1="13.5" x2="13.5" y2="16.5"/>
      <line x1="26.5" y1="29.5" x2="29.5" y2="32.5"/>
      <line x1="29.5" y1="13.5" x2="26.5" y2="16.5"/>
      <line x1="13.5" y1="29.5" x2="10.5" y2="32.5"/>
    </g>
    <circle cx="20" cy="23" r="3.5" fill="#fff3c4"/>
  `,
  crown: `
    <path d="M8 31 L10 15 L16 21 L20 12 L24 21 L30 15 L32 31 Z" fill="#f4ca57" stroke="#9e7417" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="8" y="30" width="24" height="4" rx="1.5" fill="#d4af37" stroke="#9e7417" stroke-width="1.2"/>
    <circle cx="20" cy="11" r="1.8" fill="#c91834"/>
    <circle cx="10" cy="14" r="1.5" fill="#ffffff"/>
    <circle cx="30" cy="14" r="1.5" fill="#ffffff"/>
  `,
  diamond: `
    <polygon points="13,13 27,13 33,20 20,35 7,20" fill="#dff4ff" stroke="#5b97cf" stroke-width="1.4" stroke-linejoin="round"/>
    <polyline points="7,20 33,20" stroke="#5b97cf" stroke-width="1.1"/>
    <polyline points="13,13 16,20 20,35 24,20 27,13" fill="none" stroke="#85c4f2" stroke-width="1.1"/>
    <polygon points="16,20 20,13 24,20" fill="#ffffff" opacity="0.7"/>
  `,
};

export function CharmSvg({
  id,
  emoji,
  bailColor = '#c5b48c',
  className = '',
}: {
  id: string;
  emoji?: string | null;
  bailColor?: string;
  className?: string;
}) {
  const inner = ART[id];
  const bail = `<circle cx="20" cy="4.2" r="3" fill="none" stroke="${bailColor}" stroke-width="1.9"/>`;

  if (!inner) {
    // Graceful fallback if an admin adds a custom charm with an emoji or new svg_key
    return (
      <svg viewBox="0 0 40 44" width="1em" height="1.1em" className={className}>
        <circle cx="20" cy="4.2" r="3" fill="none" stroke={bailColor} strokeWidth="1.9" />
        <circle cx="20" cy="23" r="12" fill="#fbf3e4" stroke={bailColor} strokeWidth="1.6" />
        <text x="20" y="28" textAnchor="middle" fontSize="14">
          {emoji || '✦'}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 44"
      width="1em"
      height="1.1em"
      className={className}
      dangerouslySetInnerHTML={{ __html: `${bail}${inner}` }}
    />
  );
}
