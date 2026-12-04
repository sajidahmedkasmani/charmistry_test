function Diamond() {
  return (
    <svg viewBox="0 0 24 24" className="mx-8 h-4 w-4 shrink-0 sm:mx-12" aria-hidden="true">
      <path d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z" fill="currentColor" />
    </svg>
  );
}

export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map(t => (
        <span key={t} className="flex items-center">
          <span className="whitespace-nowrap font-editorial text-3xl sm:text-4xl">{t}</span>
          <Diamond />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee overflow-hidden bg-[linear-gradient(100deg,#d9a93f,#f3dc9d_50%,#d9a93f)] py-5 text-ink">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
