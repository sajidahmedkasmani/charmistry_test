'use client';

import React, { useState } from 'react';
import { saveProduct, deleteProduct } from '../actions';
import { Plus, Pencil, Trash2, X, Upload, Loader2, Image as ImageIcon } from 'lucide-react';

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

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500">Manage your jewelry inventory ({products.length} items)</p>
        </div>
        <button
          onClick={() => openModal(null)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg font-medium hover:bg-gray-800 transition"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold">
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 flex items-center gap-3">
                    {p.image_url ? (
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover border"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                        <ImageIcon className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <div className="font-semibold text-gray-900">{p.name}</div>
                      <div className="text-xs text-gray-400">/{p.slug}</div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-600">{p.cat_name || '—'}</td>
                  <td className="p-4 font-medium text-gray-900">PKR {Number(p.price).toLocaleString()}</td>
                  <td className="p-4">
                    {p.is_featured ? (
                      <span className="px-2.5 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                        Featured
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">Standard</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        p.is_active
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${p.is_active ? 'bg-green-600' : 'bg-gray-400'}`} />
                      {p.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => openModal(p)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={p.id} />
                        <button
                          type="submit"
                          onClick={(e) => {
                            if (!confirm('Are you sure you want to delete this product?')) e.preventDefault();
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No products found. Click Add Product to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-lg font-bold">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={closeModal} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              action={async (formData) => {
                await saveProduct(formData);
                closeModal();
              }}
              className="p-6 space-y-4"
            >
              {editingProduct && <input type="hidden" name="id" value={editingProduct.id} />}
              <input type="hidden" name="image_url" value={imageUrl} />

              {/* Image Upload */}
              <div>
                <div className="text-sm font-medium text-gray-700 mb-1">Product Image</div>
                <div className="flex items-center gap-4">
                  {imageUrl ? (
                    <img src={imageUrl} alt="Preview" className="w-20 h-20 rounded-lg object-cover border" />
                  ) : (
                    <div className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  )}
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" /> Choose Image
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Product Name</div>
                  <input
                    name="name"
                    required
                    defaultValue={editingProduct?.name || ''}
                    placeholder="e.g. Gold Charm Bracelet"
                    className="w-full p-2.5 border rounded-lg text-sm"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Slug</div>
                  <input
                    name="slug"
                    required
                    defaultValue={editingProduct?.slug || ''}
                    placeholder="gold-charm-bracelet"
                    className="w-full p-2.5 border rounded-lg text-sm"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Category</div>
                  {React.createElement(
                    'select',
                    {
                      name: 'category_id',
                      defaultValue: editingProduct?.category_id || categories[0]?.id,
                      className: 'w-full p-2.5 border rounded-lg text-sm bg-white',
                    },
                    categories.map((c) =>
                      React.createElement('option', { key: c.id, value: c.id }, c.name)
                    )
                  )}
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Price (PKR)</div>
                  <input
                    name="price"
                    type="number"
                    required
                    defaultValue={editingProduct?.price || ''}
                    placeholder="2500"
                    className="w-full p-2.5 border rounded-lg text-sm"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Material</div>
                  <input
                    name="material"
                    defaultValue={editingProduct?.material || ''}
                    placeholder="Stainless Steel"
                    className="w-full p-2.5 border rounded-lg text-sm"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-600 mb-1">Plating</div>
                  <input
                    name="plating"
                    defaultValue={editingProduct?.plating || ''}
                    placeholder="18K Gold"
                    className="w-full p-2.5 border rounded-lg text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-gray-600 mb-1">Description</div>
                <textarea
                  name="description"
                  rows={3}
                  defaultValue={editingProduct?.description || ''}
                  placeholder="Product details..."
                  className="w-full p-2.5 border rounded-lg text-sm"
                />
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 pt-2">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_active"
                    defaultChecked={editingProduct ? !!editingProduct.is_active : true}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                  <span className="ml-3 text-sm font-medium text-gray-700">Active</span>
                </label>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_featured"
                    defaultChecked={!!editingProduct?.is_featured}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-amber-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                  <span className="ml-3 text-sm font-medium text-gray-700">Featured</span>
                </label>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-5 py-2 text-sm font-medium text-white bg-black rounded-lg hover:bg-gray-800 disabled:opacity-50"
                >
                  {uploading ? 'Wait for upload...' : editingProduct ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
