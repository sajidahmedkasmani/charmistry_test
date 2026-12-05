import type { ReactNode } from 'react';

export const STATUS_TONE: Record<string, string> = {
  pending: 'amber',
  confirmed: 'sky',
  crafting: 'violet',
  shipped: 'indigo',
  delivered: 'emerald',
  cancelled: 'rose',
};

export function Chip({ tone = 'neutral', children }: { tone?: string; children: ReactNode }) {
  return (
    <span className="adm-chip" data-tone={tone}>
      {children}
    </span>
  );
}

export function PageHeader({ title, note, action }: { title: string; note?: string; action?: ReactNode }) {
  return (
    <header className="adm-in mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
      <div className="min-w-0">
        <h1 className="font-editorial text-[clamp(2.2rem,6vw,3.4rem)] leading-none">{title}</h1>
        {note && <p className="adm-dim mt-2.5 max-w-xl text-sm leading-relaxed">{note}</p>}
      </div>
      {action}
    </header>
  );
}

export function Glass({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <section className={`adm-glass adm-in ${className}`} style={{ ['--d' as string]: `${delay}s` }}>
      {children}
    </section>
  );
}

export function Field({
  label,
  name,
  defaultValue,
  type = 'text',
  placeholder,
  required,
  hint,
  wide,
  list,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: 'text' | 'number' | 'color' | 'url' | 'email' | 'password';
  placeholder?: string;
  required?: boolean;
  hint?: string;
  wide?: boolean;
  list?: string;
}) {
  return (
    <label className={`block ${wide ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
      <span className="adm-label">
        {label}
        {required && <span className="text-[color:var(--a-gold)]"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue ?? ''}
        placeholder={placeholder}
        required={required}
        list={list}
        inputMode={type === 'number' ? 'numeric' : undefined}
        className="adm-input"
      />
      {hint && <span className="adm-dim mt-1.5 block text-xs leading-relaxed">{hint}</span>}
    </label>
  );
}

export function SelectField({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  options: [string | number, string][];
}) {
  return (
    <label className="block">
      <span className="adm-label">{label}</span>
      <select name={name} defaultValue={defaultValue} className="adm-input">
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Switch({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="adm-switch">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} />
      <span className="adm-switch-track" />
      <span className="text-sm">{label}</span>
    </label>
  );
}

export function Save({ children }: { children: ReactNode }) {
  return (
    <button type="submit" className="adm-btn adm-btn-primary">
      {children}
    </button>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="adm-dim p-8 text-center text-sm">{children}</p>;
}
