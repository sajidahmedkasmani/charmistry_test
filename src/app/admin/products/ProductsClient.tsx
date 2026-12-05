'use client';

import React, { useState } from 'react';
import { saveProduct, deleteProduct } from '../actions';
import { Plus, Pencil, Trash2, X, Upload, Loader2, Image as ImageIcon, Search } from 'lucide-react';
import { Chip, Field, SelectField, Switch } from '../ui';

export default function ProductsClient({
  products,
  categories,
}: {
  products: any[];
  categories: any[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('all');

  const openModal = (product: any = null) => {
    setEditingProduct(product);
    setImageUrl(product?.image_url || '');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setImageUrl('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setImageUrl(data.url);
      } else {
        alert('Image upload failed!');
      }
    } catch (err) {
      alert('Error uploading image');
    } finally {
      setUploading(false);
    }
  };

  const q = query.trim().toLowerCase();
  const visible = products.filter(
    p =>
      (catFilter === 'all' || String(p.category_id) === catFilter) &&
      (!q || p.name?.toLowerCase().includes(q) || p.slug?.toLowerCase().includes(q))
  );

  return (
    <div>
      <header className="adm-in mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <h1 className="font-editorial text-[clamp(2.2rem,6vw,3.4rem)] leading-none">Products</h1>
          <p className="adm-dim mt-2.5 text-sm">Your jewelry inventory, {products.length} item{products.length === 1 ? '' : 's'}.</p>
        </div>
        <button onClick={() => openModal(null)} className="adm-btn adm-btn-primary hidden sm:inline-flex">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </header>

      {/* search + category filter */}
      <div className="adm-in mb-5 space-y-3" style={{ ['--d' as string]: '0.05s' }}>
        <div className="relative">
          <Search className="adm-dim pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            type="search"
            placeholder="Search products"
            className="adm-input !pl-11"
          />
        </div>
        <div className="adm-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
          <button className="adm-pill" aria-current={catFilter === 'all'} onClick={() => setCatFilter('all')}>All</button>
          {categories.map(c => (
            <button key={c.id} className="adm-pill" aria-current={catFilter === String(c.id)} onClick={() => setCatFilter(String(c.id))}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <section className="adm-glass adm-in p-3 sm:p-4" style={{ ['--d' as string]: '0.1s' }}>
        {visible.length === 0 ? (
          <p className="adm-dim p-8 text-center text-sm">
            {products.length === 0 ? 'No products yet. Tap Add product to create one.' : 'No products match your search.'}
          </p>
        ) : (
          <ul className="space-y-2">
            {visible.map(p => (
              <li key={p.id} className="adm-soft flex items-center gap-3 p-3">
                {p.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image_url} alt={p.name} className="h-16 w-16 shrink-0 rounded-xl border border-white/10 object-cover" />
                ) : (
                  <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-white/8 text-white/40">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.name}</p>
                  <p className="adm-dim truncate text-xs">{p.cat_name || 'No category'} · /{p.slug}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-sm font-bold text-[color:var(--a-gold)]">PKR {Number(p.price).toLocaleString()}</span>
                    <Chip tone={p.is_active ? 'emerald' : 'neutral'}>{p.is_active ? 'Active' : 'Inactive'}</Chip>
                    {!!p.is_featured && <Chip tone="gold">Featured</Chip>}
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                  <button onClick={() => openModal(p)} className="adm-icon" title="Edit" aria-label={`Edit ${p.name}`}>
                    <Pencil className="h-4 w-4" />
                  </button>
                  <form action={deleteProduct}>
                    <input type="hidden" name="id" value={p.id} />
                    <button
                      type="submit"
                      onClick={e => {
                        if (!confirm('Are you sure you want to delete this product?')) e.preventDefault();
                      }}
                      className="adm-icon adm-icon-danger"
                      title="Delete"
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* floating add button (phones) */}
      <button
        onClick={() => openModal(null)}
        aria-label="Add product"
        className="adm-btn adm-btn-primary fixed bottom-24 right-4 z-30 !h-14 !w-14 !rounded-full !p-0 shadow-2xl sm:hidden"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* form sheet */}
      {isModalOpen && (
        <div className="adm-sheet-bg" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="adm-sheet" role="dialog" aria-modal="true" aria-label={editingProduct ? 'Edit product' : 'Add product'}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-editorial text-4xl leading-none">{editingProduct ? 'Edit product' : 'New product'}</h2>
              <button onClick={closeModal} className="adm-icon" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              action={async formData => {
                await saveProduct(formData);
                closeModal();
              }}
              className="space-y-5"
            >
              {editingProduct && <input type="hidden" name="id" value={editingProduct.id} />}
              <input type="hidden" name="image_url" value={imageUrl} />

              <div>
                <span className="adm-label">Product image</span>
                <div className="flex items-center gap-4">
                  {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt="Preview" className="h-24 w-24 rounded-2xl border border-white/10 object-cover" />
                  ) : (
                    <div className="adm-dim grid h-24 w-24 place-items-center rounded-2xl border-2 border-dashed border-white/20">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  )}
                  <label className="adm-btn adm-btn-ghost adm-btn-sm cursor-pointer">
                    {uploading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Uploading…
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" /> {imageUrl ? 'Replace image' : 'Choose image'}
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handleFileUpload} disabled={uploading} className="sr-only" />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Product name" name="name" required defaultValue={editingProduct?.name} placeholder="Gold charm bracelet" />
                <Field label="Slug" name="slug" required defaultValue={editingProduct?.slug} placeholder="gold-charm-bracelet" />
                <SelectField
                  label="Category"
                  name="category_id"
                  defaultValue={editingProduct?.category_id || categories[0]?.id}
                  options={categories.map(c => [c.id, c.name] as [number, string])}
                />
                <Field label="Price (PKR)" name="price" type="number" required defaultValue={editingProduct?.price} placeholder="2500" />
                <Field label="Material" name="material" defaultValue={editingProduct?.material} placeholder="Stainless steel" />
                <Field label="Plating" name="plating" defaultValue={editingProduct?.plating} placeholder="18K gold" />
              </div>

              <label className="block">
                <span className="adm-label">Description</span>
                <textarea name="description" rows={3} defaultValue={editingProduct?.description || ''} placeholder="Product details…" className="adm-input" />
              </label>

              <div className="flex flex-wrap items-center gap-x-8">
                <Switch name="is_active" label="Active" defaultChecked={editingProduct ? !!editingProduct.is_active : true} />
                <Switch name="is_featured" label="Featured" defaultChecked={!!editingProduct?.is_featured} />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeModal} className="adm-btn adm-btn-ghost">Cancel</button>
                <button type="submit" disabled={uploading} className="adm-btn adm-btn-primary">
                  {uploading ? 'Wait for upload…' : editingProduct ? 'Update product' : 'Save product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
