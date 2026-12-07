import { ChevronDown, Plus } from 'lucide-react';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { saveChain, deleteChain } from '../actions';
import { CHAIN_COLORS, CHAIN_DESIGNS, formatPKR } from '@/lib/bracelet-config';
import { ChainLinksSvg } from '@/components/CharmBar/BraceletPreview';
import DeleteButton from '../DeleteButton';
import { Chip, Field, Glass, PageHeader, SelectField, Switch } from '../ui';
import ChainSvgUpload from './ChainSvgUpload';

export const dynamic = 'force-dynamic';

export default async function ChainsAdminPage() {
  await requireAuth('admin');
  const [chains]: any = await pool.query('SELECT * FROM chains ORDER BY id DESC');
  const designs: [string, string][] = CHAIN_DESIGNS.map(d => [d.value, `${d.label}: ${d.desc}`]);
  const designsShort: [string, string][] = CHAIN_DESIGNS.map(d => [d.value, d.label]);

  return (
    <div className="space-y-5">
      <PageHeader title="Chains" note="Chain designs, finishes, prices and the wrist sizes shown in the Charm Bar." />

      <Glass className="p-0">
        <details>
          <summary className="flex items-center justify-between gap-3 p-5 sm:p-6">
            <span className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[color:var(--a-gold)] text-[color:var(--a-gold-ink)]">
                <Plus className="h-5 w-5" />
              </span>
              <span className="font-editorial text-3xl leading-none">Add a new chain</span>
            </span>
            <ChevronDown className="adm-chev adm-dim h-5 w-5" />
          </summary>
          <form action={saveChain} className="grid gap-4 border-t border-white/10 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
            <Field label="Chain name" name="name" required placeholder="Paperclip link chain" />
            <Field label="Slug" name="slug" placeholder="paperclip-gold" hint="Leave blank to generate automatically." />
            <SelectField label="Design style" name="design_style" options={designs} />
            <div>
              <Field label="Finish name" name="color_name" required defaultValue="18K Gold Plated" list="chain-color-presets" />
              <datalist id="chain-color-presets">
                {CHAIN_COLORS.map(c => <option key={c.name} value={c.name} />)}
              </datalist>
            </div>
            <label className="block">
              <span className="adm-label">Finish colour</span>
              <input name="color_hex" type="color" defaultValue="#d4af37" className="adm-input" />
              <span className="adm-dim mt-1.5 block text-xs">Gold #d4af37, silver #cfd6e0, rose #dfa195</span>
            </label>
            <Field label="Sizes" name="sizes" defaultValue="S,M,L" hint="Comma separated." />
            <Field label="Base price (PKR)" name="base_price" type="number" required defaultValue={1000} />
            <Field label="Extra price (PKR)" name="extra_price" type="number" defaultValue={0} />
            <div className="flex items-end"><Switch name="is_active" label="Active in Charm Bar" defaultChecked /></div>
            <Field label="Short description" name="description" wide placeholder="Elongated paperclip links in warm 18K gold" />
            <ChainSvgUpload />
            <div className="sm:col-span-2 lg:col-span-3">
              <button className="adm-btn adm-btn-primary w-full sm:w-auto">Save chain</button>
            </div>
          </form>
        </details>
      </Glass>

      <div className="space-y-3">
        {chains.map((c: any) => (
          <details key={c.id} className="adm-soft overflow-hidden">
            <summary className="flex items-center gap-3.5 p-3.5 sm:p-4">
              <div className="grid h-12 w-16 shrink-0 place-items-center rounded-xl bg-[#fbf5ee]">
                <svg viewBox="40 5 320 210" className="h-10 w-14">
                  <ChainLinksSvg imageUrl={c.image_url} colorHex={c.color_hex || '#d4af37'} designStyle={c.design_style || 'cable'} sizeScale={0.95} />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-bold">{c.name}</span>
                  {!c.is_active && <Chip>Hidden</Chip>}
                </div>
                <p className="adm-dim mt-0.5 flex flex-wrap items-center gap-x-2 text-xs">
                  <span className="h-2.5 w-2.5 rounded-full border border-white/30" style={{ backgroundColor: c.color_hex || '#d4af37' }} />
                  {c.color_name} · <span className="capitalize">{c.design_style}</span> · {c.sizes || 'S,M,L'}
                </p>
              </div>
              <span className="shrink-0 font-bold text-[color:var(--a-gold)]">{formatPKR(Number(c.base_price) + Number(c.extra_price))}</span>
              <ChevronDown className="adm-chev adm-dim hidden h-5 w-5 sm:block" />
            </summary>

            <form action={saveChain} className="grid gap-4 border-t border-white/10 bg-black/15 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
              <input type="hidden" name="id" value={c.id} />
              <Field label="Chain name" name="name" defaultValue={c.name} required />
              <Field label="Slug" name="slug" defaultValue={c.slug} required />
              <SelectField label="Design style" name="design_style" defaultValue={c.design_style || 'cable'} options={designsShort} />
              <Field label="Finish name" name="color_name" defaultValue={c.color_name || '18K Gold Plated'} />
              <label className="block">
                <span className="adm-label">Finish colour</span>
                <input name="color_hex" type="color" defaultValue={c.color_hex || '#d4af37'} className="adm-input" />
              </label>
              <Field label="Sizes" name="sizes" defaultValue={c.sizes || 'S,M,L'} />
              <Field label="Base price (PKR)" name="base_price" type="number" defaultValue={c.base_price} />
              <Field label="Extra price (PKR)" name="extra_price" type="number" defaultValue={c.extra_price} />
              <div className="flex items-end"><Switch name="is_active" label="Active" defaultChecked={!!c.is_active} /></div>
              <Field label="Description" name="description" defaultValue={c.description ?? ''} wide />
              <ChainSvgUpload initialUrl={c.image_url} />
              <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-3">
                <button className="adm-btn adm-btn-primary">Update chain</button>
                <DeleteButton action={deleteChain} label="Delete" message={`Delete "${c.name}"?`} />
              </div>
            </form>
          </details>
        ))}
      </div>
    </div>
  );
}
