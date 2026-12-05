import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { saveChain, deleteChain } from '../actions';
import { CHAIN_COLORS, CHAIN_DESIGNS, formatPKR } from '@/lib/bracelet-config';
import { ChainLinksSvg } from '@/components/CharmBar/BraceletPreview';
import DeleteButton from '../DeleteButton';

export const dynamic = 'force-dynamic';

export default async function ChainsAdminPage() {
  await requireAuth('admin');
  const [chains]: any = await pool.query('SELECT * FROM chains ORDER BY id DESC');

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dynamic Chains</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage chain designs, metallic colors, prices, and available wrist sizes (S, M, L) shown in the Charm Bar.
        </p>
      </div>

      {/* Add New Chain */}
      <details open className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <summary className="font-bold text-base cursor-pointer text-gray-900">+ Add New Chain</summary>
        <form action={saveChain} className="grid md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Chain Name *</label>
            <input name="name" required placeholder="e.g. Paperclip Link Chain" className="w-full p-2.5 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Slug (auto if blank)</label>
            <input name="slug" placeholder="paperclip-gold" className="w-full p-2.5 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Design Style *</label>
            <select name="design_style" className="w-full p-2.5 border rounded-lg text-sm bg-white">
              {CHAIN_DESIGNS.map(d => (
                <option key={d.value} value={d.value}>
                  {d.label} — {d.desc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Color / Finish Name *</label>
            <input
              name="color_name"
              required
              list="chain-color-presets"
              defaultValue="18K Gold Plated"
              placeholder="e.g. 18K Gold Plated"
              className="w-full p-2.5 border rounded-lg text-sm"
            />
            <datalist id="chain-color-presets">
              {CHAIN_COLORS.map(c => (
                <option key={c.name} value={c.name} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Color Hex *</label>
            <div className="flex gap-2">
              <input name="color_hex" type="color" defaultValue="#d4af37" className="h-10 w-14 p-1 border rounded-lg cursor-pointer" />
              <span className="text-xs text-gray-500 self-center">Gold #d4af37 · Silver #cfd6e0 · Rose #dfa195</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Sizes (comma separated)</label>
            <input name="sizes" defaultValue="S,M,L" placeholder="S,M,L" className="w-full p-2.5 border rounded-lg text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Base Price (PKR) *</label>
            <input name="base_price" type="number" required defaultValue={1000} className="w-full p-2.5 border rounded-lg text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Extra Price (PKR)</label>
            <input name="extra_price" type="number" defaultValue={0} className="w-full p-2.5 border rounded-lg text-sm" />
          </div>
          <div className="flex items-end pb-2">
            <label className="flex gap-2 items-center text-sm font-medium">
              <input type="checkbox" name="is_active" defaultChecked /> Active in Charm Bar
            </label>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Short Description</label>
            <input name="description" placeholder="e.g. Modern elongated paperclip links in warm 18K gold" className="w-full p-2.5 border rounded-lg text-sm" />
          </div>

          <button className="md:col-span-3 bg-[#6d172b] hover:bg-[#521020] text-white py-2.5 rounded-lg font-bold text-sm transition">
            Save New Chain
          </button>
        </form>
      </details>

      {/* Existing Chains */}
      <div className="space-y-3">
        {chains.map((c: any) => (
          <details key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <summary className="p-4 cursor-pointer flex items-center justify-between gap-4 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className="w-14 h-11 rounded-xl bg-[#faf3eb] border border-[#e6d5c4] flex items-center justify-center shrink-0">
                  <svg viewBox="40 5 320 210" className="w-12 h-9">
                    <ChainLinksSvg colorHex={c.color_hex || '#d4af37'} designStyle={c.design_style || 'cable'} sizeScale={0.95} />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{c.name}</span>
                    {!c.is_active && (
                      <span className="px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 text-[10px] font-bold">Hidden</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20 inline-block"
                      style={{ backgroundColor: c.color_hex || '#d4af37' }}
                    />
                    <span>{c.color_name}</span>
                    <span>·</span>
                    <span className="capitalize">{c.design_style}</span>
                    <span>·</span>
                    <span>Sizes: {c.sizes || 'S,M,L'}</span>
                  </div>
                </div>
              </div>
              <span className="font-bold text-sm text-[#6d172b]">
                {formatPKR(Number(c.base_price) + Number(c.extra_price))}
              </span>
            </summary>

            <form action={saveChain} className="grid md:grid-cols-3 gap-4 p-5 border-t bg-gray-50/50">
              <input type="hidden" name="id" value={c.id} />
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Chain Name</label>
                <input name="name" defaultValue={c.name} required className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Slug</label>
                <input name="slug" defaultValue={c.slug} required className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Design Style</label>
                <select name="design_style" defaultValue={c.design_style || 'cable'} className="w-full p-2 border rounded-lg text-sm bg-white">
                  {CHAIN_DESIGNS.map(d => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Color / Finish</label>
                <input name="color_name" defaultValue={c.color_name || '18K Gold Plated'} className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Color Hex</label>
                <input name="color_hex" type="color" defaultValue={c.color_hex || '#d4af37'} className="h-9 w-16 p-1 border rounded-lg bg-white cursor-pointer" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sizes (e.g. S,M,L)</label>
                <input name="sizes" defaultValue={c.sizes || 'S,M,L'} className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Base Price (PKR)</label>
                <input name="base_price" type="number" defaultValue={c.base_price} className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Extra Price (PKR)</label>
                <input name="extra_price" type="number" defaultValue={c.extra_price} className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex gap-2 items-center text-sm font-medium">
                  <input type="checkbox" name="is_active" defaultChecked={!!c.is_active} /> Active
                </label>
              </div>

              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <input name="description" defaultValue={c.description ?? ''} className="w-full p-2 border rounded-lg text-sm bg-white" />
              </div>

              <div className="md:col-span-3 flex gap-3">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-bold text-sm">
                  Update Chain
                </button>
                <DeleteButton action={deleteChain} label="Delete" message={`Delete "${c.name}"?`} />
              </div>
            </form>
          </details>
        ))}
      </div>
    </div>
  );
}
