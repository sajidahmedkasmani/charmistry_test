import { Sparkle } from 'lucide-react';

export default function Ticker({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`overflow-hidden py-4 ${dark ? 'bg-wine text-pearl' : 'border-y border-ink/10 bg-gilt-light text-ink'}`}>
      <div className="marquee-track" style={{ ['--speed' as string]: '34s' }}>
        {[0, 1].map(half => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {doubled.map((t, i) => (
              <span key={i} className="flex items-center gap-4 px-8 font-serif text-lg italic sm:text-xl">
                <Sparkle className="h-4 w-4 shrink-0 text-wine" />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}