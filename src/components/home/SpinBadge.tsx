import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function SpinBadge({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/charm-bar"
      aria-label="Build your own charm bracelet"
      className={`group grid h-32 w-32 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-gilt hover:text-ink ${className}`}
    >
      <svg viewBox="0 0 120 120" className="absolute h-full w-full animate-[spin_20s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fontSize="9.5" fontWeight="700" fill="currentColor" textLength="284" lengthAdjust="spacing" className="uppercase">
          <textPath href="#badge-circle">Custom bracelets • Build yours • </textPath>
        </text>
      </svg>
      <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:rotate-45" />
    </Link>
  );
}
