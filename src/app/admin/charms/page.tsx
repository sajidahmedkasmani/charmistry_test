import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { saveCharm, deleteCharm } from '../actions';
import { CHARM_ART_KEYS, CharmSvg } from '@/lib/charms-svg';
import { formatPKR } from '@/lib/bracelet-config';
import DeleteButton from '../DeleteButton';

export const dynamic = 'force-dynamic';

export default async function CharmsAdminPage() {
  await requireAuth('admin');
  const [charms]: any = await pool.query('SELECT * FROM charms ORDER BY id ASC');

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Charms</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage charms available in the Charm Bar tray, their SVG keys, emojis, and prices.
        </p>
      </div>

      {/* Visual SVG Key Palette */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Available Built-in Charm SVG Keys
        </p>
        <div className="flex flex-wrap gap-2">
          {CHARM_ART_KEYS.map(item => (
            <div
              key={item.key}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-[#fcf8f3] px-3 py-1.5 text-xs"
            >
              <span className="text-2xl leading-none">
                <CharmSvg id={item.key} />
              </span>
              <div>
                <div className="font-semibold text-gray-900">{item.label}</div>
                <code className="text-[10px] text-[#6d172b] font-bold">{item.key}</code>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Charm */}
      <details className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <summary className="font-bold cursor-pointer text-gray-900">+ Add New Charm</summary>
        <form action={saveCharm} className="grid md:grid-cols-4 gap-4 mt-4">
          <input name="name" required placeholder="Charm Name (e.g. Evil Eye)" className="p-2.5 border rounded-lg text-sm" />
          <input name="svg_key" required placeholder="svg_key (e.g. evil_eye)" className="p-2.5 border rounded-lg text-sm" />
          <input name="emoji" placeholder="Fallback Emoji (e.g. 🧿)" className="p-2.5 border rounded-lg text-sm" />
          <input name="price" type="number" required placeholder="Price (PKR)" className="p-2.5 border rounded-lg text-sm" />
          <label className="flex gap-2 items-center text-sm font-medium">
            <input type="checkbox" name="is_active" defaultChecked /> Active
          </label>
          <button className="md:col-span-3 bg-[#6d172b] hover:bg-[#521020] text-white py-2.5 rounded-lg font-bold text-sm">
            Save Charm
          </button>
        </form>
      </details>

      {/* Existing Charms */}
      <div className="grid md:grid-cols-2 gap-3">
        {charms.map((ch: any) => (
          <details key={ch.id} className="bg-white rounded-2xl shadow-sm border border-gray-200">
            <summary className="p-4 cursor-pointer flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#faf3eb] border border-[#e6d5c4] grid place-items-center text-3xl">
                  <CharmSvg id={ch.svg_key} emoji={ch.emoji} />
                </div>
                <div>
                  <span className="font-bold text-gray-900 block">{ch.name}</span>
                  <span className="text-xs text-gray-500">
                    key: <code>{ch.svg_key}</code> {!ch.is_active && '· Hidden'}
                  </span>
                </div>
              </div>
              <span className="font-bold text-sm text-[#6d172b]">{formatPKR(ch.price)}</span>
            </summary>

            <form action={saveCharm} className="grid grid-cols-2 gap-3 p-4 border-t bg-gray-50/50">
              <input type="hidden" name="id" value={ch.id} />
              <input name="name" defaultValue={ch.name} required className="p-2 border rounded-lg text-sm bg-white" />
              <input name="svg_key" defaultValue={ch.svg_key} required className="p-2 border rounded-lg text-sm bg-white" />
              <input name="emoji" defaultValue={ch.emoji ?? ''} className="p-2 border rounded-lg text-sm bg-white" />
              <input name="price" type="number" defaultValue={ch.price} required className="p-2 border rounded-lg text-sm bg-white" />
              <label className="col-span-2 flex gap-2 items-center text-sm">
                <input type="checkbox" name="is_active" defaultChecked={!!ch.is_active} /> Active
              </label>
              <div className="col-span-2 flex gap-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm">Update</button>
                <DeleteButton action={deleteCharm} label="Delete" message={`Delete charm "${ch.name}"?`} />
              </div>
            </form>
          </details>
        ))}
      </div>
    </div>
  );
}
