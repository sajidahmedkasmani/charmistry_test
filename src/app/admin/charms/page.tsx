import { ChevronDown, Plus } from 'lucide-react';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { saveCharm, deleteCharm } from '../actions';
import { CharmSvg } from '@/lib/charms-svg';
import { CHARM_ART_KEYS } from '@/lib/charm-keys';
import { formatPKR } from '@/lib/bracelet-config';
import DeleteButton from '../DeleteButton';
import { Chip, Field, Glass, PageHeader, Switch } from '../ui';

export const dynamic = 'force-dynamic';

export default async function CharmsAdminPage() {
  await requireAuth('admin');
  const [charms]: any = await pool.query('SELECT * FROM charms ORDER BY id ASC');

  return (
    <div className="space-y-5">
      <PageHeader title="Charms" note="Charms in the Charm Bar tray: their art key, fallback emoji and price." />

      <Glass className="p-4 sm:p-6">
        <p className="adm-dim mb-3 text-xs font-bold">Built-in art keys. Use one of these as the svg_key.</p>
        <div className="flex flex-wrap gap-2">
          {CHARM_ART_KEYS.map(item => (
            <div key={item.key} className="adm-soft flex items-center gap-2.5 px-3 py-2">
              <span className="text-2xl leading-none"><CharmSvg id={item.key} /></span>
              <div className="leading-tight">
                <div className="text-xs font-semibold">{item.label}</div>
                <code className="text-[10px] font-bold text-[color:var(--a-gold)]">{item.key}</code>
              </div>
            </div>
          ))}
        </div>
      </Glass>

      <Glass className="p-0" delay={0.06}>
        <details>
          <summary className="flex items-center justify-between gap-3 p-5 sm:p-6">
            <span className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[color:var(--a-gold)] text-[color:var(--a-gold-ink)]"><Plus className="h-5 w-5" /></span>
              <span className="font-editorial text-3xl leading-none">Add a new charm</span>
            </span>
            <ChevronDown className="adm-chev adm-dim h-5 w-5" />
          </summary>
          <form action={saveCharm} className="grid gap-4 border-t border-white/10 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
            <Field label="Charm name" name="name" required placeholder="Evil eye" />
            <Field label="svg_key" name="svg_key" required placeholder="evil_eye" />
            <Field label="Fallback emoji" name="emoji" placeholder="🧿" />
            <Field label="Price (PKR)" name="price" type="number" required placeholder="250" />
            <div className="flex items-center"><Switch name="is_active" label="Active" defaultChecked /></div>
            <div className="sm:col-span-2 lg:col-span-3">
              <button className="adm-btn adm-btn-primary w-full sm:w-auto">Save charm</button>
            </div>
          </form>
        </details>
      </Glass>

      <div className="grid gap-3 md:grid-cols-2">
        {charms.map((ch: any) => (
          <details key={ch.id} className="adm-soft overflow-hidden">
            <summary className="flex items-center gap-3.5 p-3.5 sm:p-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#fbf5ee] text-3xl">
                <CharmSvg id={ch.svg_key} emoji={ch.emoji} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-bold">{ch.name}</span>
                  {!ch.is_active && <Chip>Hidden</Chip>}
                </div>
                <span className="adm-dim text-xs">key: <code>{ch.svg_key}</code></span>
              </div>
              <span className="shrink-0 font-bold text-[color:var(--a-gold)]">{formatPKR(ch.price)}</span>
            </summary>

            <form action={saveCharm} className="grid grid-cols-2 gap-4 border-t border-white/10 bg-black/15 p-4">
              <input type="hidden" name="id" value={ch.id} />
              <Field label="Name" name="name" defaultValue={ch.name} required />
              <Field label="svg_key" name="svg_key" defaultValue={ch.svg_key} required />
              <Field label="Emoji" name="emoji" defaultValue={ch.emoji ?? ''} />
              <Field label="Price (PKR)" name="price" type="number" defaultValue={ch.price} required />
              <div className="col-span-2"><Switch name="is_active" label="Active" defaultChecked={!!ch.is_active} /></div>
              <div className="col-span-2 flex flex-wrap items-center gap-2">
                <button className="adm-btn adm-btn-primary">Update</button>
                <DeleteButton action={deleteCharm} label="Delete" message={`Delete charm "${ch.name}"?`} />
              </div>
            </form>
          </details>
        ))}
      </div>
    </div>
  );
}
