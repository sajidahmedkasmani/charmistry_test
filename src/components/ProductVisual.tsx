import type { Product } from '@/lib/types';

export function CategoryArt({ slug }: { slug?: string | null }) {
  switch (slug) {
    case 'necklaces':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <path d="M26 24 C26 68, 94 68, 94 24" fill="none" stroke="#c9a246" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M35 30 C35 60, 85 60, 85 30" fill="none" stroke="#e5c77a" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="60" cy="63" r="4" fill="#d4af37" />
          <path d="M60 68 L69 82 L60 96 L51 82 Z" fill="#fffdf8" stroke="#c9a246" strokeWidth="2.2" />
          <path d="M60 72 L65 82 L60 91 L55 82 Z" fill="#f7e3ab" />
        </svg>
      );
    case 'handchains':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <ellipse cx="60" cy="30" rx="14" ry="8" fill="none" stroke="#c9a246" strokeWidth="2.8" />
          <line x1="60" y1="38" x2="60" y2="76" stroke="#c9a246" strokeWidth="2.5" strokeDasharray="4 2" />
          <circle cx="60" cy="57" r="4" fill="#dfa195" stroke="#b27468" strokeWidth="1.2" />
          <ellipse cx="60" cy="86" rx="28" ry="12" fill="none" stroke="#c9a246" strokeWidth="3.2" />
          <circle cx="46" cy="96" r="3" fill="#fff8eb" stroke="#c9a246" strokeWidth="1.2" />
          <circle cx="74" cy="96" r="3" fill="#fff8eb" stroke="#c9a246" strokeWidth="1.2" />
        </svg>
      );
    case 'anklets':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <ellipse cx="60" cy="58" rx="34" ry="20" fill="none" stroke="#9aa4b2" strokeWidth="3.5" strokeDasharray="5 2" />
          <circle cx="42" cy="76" r="5" fill="#dce2ea" stroke="#7d8796" strokeWidth="1.5" />
          <circle cx="60" cy="80" r="6" fill="#eef2f7" stroke="#7d8796" strokeWidth="1.5" />
          <circle cx="78" cy="76" r="5" fill="#dce2ea" stroke="#7d8796" strokeWidth="1.5" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <circle cx="60" cy="68" r="24" fill="none" stroke="#c9a246" strokeWidth="6" />
          <circle cx="60" cy="68" r="24" fill="none" stroke="#f5dc93" strokeWidth="2.2" />
          <polygon points="50,36 70,36 76,44 60,54 44,44" fill="#fffdf8" stroke="#c9a246" strokeWidth="2" />
          <polygon points="54,36 60,44 66,36" fill="#fcecc0" />
        </svg>
      );
    case 'phone-charms':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <path d="M60 20 C34 20, 26 52, 40 76 C50 92, 70 92, 80 76 C94 52, 86 20, 60 20 Z" fill="none" stroke="#d4af37" strokeWidth="2.4" />
          <circle cx="38" cy="40" r="6" fill="#f7b2c4" stroke="#b85a75" strokeWidth="1.4" />
          <circle cx="35" cy="56" r="5.5" fill="#fff7ec" stroke="#ccb799" strokeWidth="1.4" />
          <circle cx="82" cy="40" r="6" fill="#a8d1ff" stroke="#4f79b0" strokeWidth="1.4" />
          <circle cx="85" cy="56" r="5.5" fill="#fff7ec" stroke="#ccb799" strokeWidth="1.4" />
          <circle cx="60" cy="87" r="7" fill="#f3d26c" stroke="#9e7417" strokeWidth="1.4" />
        </svg>
      );
    case 'keychains':
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <circle cx="60" cy="34" r="14" fill="none" stroke="#c9a246" strokeWidth="4" />
          <line x1="60" y1="48" x2="60" y2="62" stroke="#c9a246" strokeWidth="3" />
          <circle cx="60" cy="78" r="17" fill="#f9e6b3" stroke="#b58826" strokeWidth="2.2" />
          <text x="60" y="84" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fontWeight="700" fill="#5e4107">
            C
          </text>
        </svg>
      );
    default: // bracelets & fallback
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-sm">
          <ellipse cx="60" cy="58" rx="34" ry="22" fill="none" stroke="#c9a246" strokeWidth="4.2" />
          <ellipse cx="60" cy="58" rx="34" ry="22" fill="none" stroke="#f7e2a4" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="42" cy="77" r="6.5" fill="#fffdf8" stroke="#cbb89d" strokeWidth="1.5" />
          <circle cx="60" cy="81" r="7.5" fill="#f7e2a4" stroke="#b58826" strokeWidth="1.6" />
          <circle cx="78" cy="77" r="6.5" fill="#fffdf8" stroke="#cbb89d" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function ProductVisual({
  product,
  categorySlug,
  size = 'md',
}: {
  product: Pick<Product, 'name' | 'image_url' | 'plating' | 'category_slug'>;
  categorySlug?: string | null;
  size?: 'md' | 'lg';
}) {
  if (product.image_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const slug = categorySlug ?? product.category_slug;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#fffcf7,#f3e5d6)] p-4">
      <div className={size === 'lg' ? 'scale-125' : ''}>
        <CategoryArt slug={slug} />
      </div>
      {product.plating && (
        <span className="mt-2 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6f5257] border border-[#e6d5c4]">
          {product.plating}
        </span>
      )}
    </div>
  );
}
