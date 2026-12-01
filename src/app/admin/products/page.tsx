import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { saveProduct, deleteProduct } from '../actions';

export default async function ProductsAdmin() {
  await requireAuth('admin');
  const [cats]: any = await pool.query('SELECT * FROM categories ORDER BY name');
  const [products]: any = await pool.query(
    'SELECT p.*, c.name as cat_name FROM products p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC'
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <details className="bg-white rounded-xl shadow p-6 mb-6">
        <summary className="font-bold cursor-pointer">+ Add New Product</summary>
        <form action={saveProduct} className="grid md:grid-cols-2 gap-4 mt-4">
          <input name="name" required placeholder="Name" className="p-2 border rounded" />
          <input name="slug" required placeholder="slug" className="p-2 border rounded" />
          <select name="category_id" className="p-2 border rounded">
            {cats.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input name="price" type="number" required placeholder="Price (PKR)" className="p-2 border rounded" />
          <input name="image_url" placeholder="/products/img.jpg" className="p-2 border rounded" />
          <input name="material" placeholder="Material" className="p-2 border rounded" />
          <input name="plating" placeholder="Plating" className="p-2 border rounded" />
          <textarea name="description" placeholder="Description" className="p-2 border rounded md:col-span-2" rows={3} />
          <label className="flex gap-2 items-center"><input type="checkbox" name="is_featured" /> Featured</label>
          <label className="flex gap-2 items-center"><input type="checkbox" name="is_active" defaultChecked /> Active</label>
          <button className="md:col-span-2 bg-green-600 text-white py-2 rounded font-bold">Save</button>
        </form>
      </details>

      <div className="space-y-3">
        {products.map((p: any) => (
          <details key={p.id} className="bg-white rounded-xl shadow">
            <summary className="p-4 cursor-pointer flex justify-between items-center">
              <span className="font-semibold">{p.name}</span>
              <span className="text-sm text-gray-500">PKR {p.price} · {p.cat_name}</span>
            </summary>
            <form action={saveProduct} className="grid md:grid-cols-2 gap-4 p-4 border-t">
              <input type="hidden" name="id" value={p.id} />
              <input name="name" defaultValue={p.name} className="p-2 border rounded" />
              <input name="slug" defaultValue={p.slug} className="p-2 border rounded" />
              <select name="category_id" defaultValue={p.category_id} className="p-2 border rounded">
                {cats.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <input name="price" type="number" defaultValue={p.price} className="p-2 border rounded" />
              <input name="image_url" defaultValue={p.image_url} className="p-2 border rounded" />
              <input name="material" defaultValue={p.material} className="p-2 border rounded" />
              <input name="plating" defaultValue={p.plating} className="p-2 border rounded" />
              <textarea name="description" defaultValue={p.description} rows={3} className="p-2 border rounded md:col-span-2" />
              <label className="flex gap-2 items-center"><input type="checkbox" name="is_featured" defaultChecked={!!p.is_featured} /> Featured</label>
              <label className="flex gap-2 items-center"><input type="checkbox" name="is_active" defaultChecked={!!p.is_active} /> Active</label>
              <div className="md:col-span-2 flex gap-2">
                <button className="bg-blue-600 text-white px-4 py-2 rounded font-bold">Update</button>
                <button formAction={deleteProduct} className="bg-red-600 text-white px-4 py-2 rounded font-bold">Delete</button>
              </div>
            </form>
          </details>
        ))}
      </div>
    </div>
  );
}