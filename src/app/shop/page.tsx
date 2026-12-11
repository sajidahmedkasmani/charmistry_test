import Link from 'next/link';
import { Sparkles, Search } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import ProductVisual from '@/components/ProductVisual';
import AddToCartButton from '@/components/AddToCartButton';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts({ category, search: q }),
    getCategories(),
  ]);

  const activeCategory = categories.find(c => c.slug === category);

  return (
    <div className="bg-[#fbf8f3] min-h-screen pb-20">
      <section className="border-b border-[#eadccf] bg-[radial-gradient(ellipse_at_top,#fffdf9,#f5ebe0)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Charm &amp; Chain Jewelry
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#103942] mt-1">
              {activeCategory ? activeCategory.name : 'All Jewelry'}
            </h1>
            <p className="text-sm text-[#664e53] mt-2 max-w-xl">
              Explore tarnish-resistant bracelets, chokers, handchains, rings, and everyday accents — or craft a bespoke bracelet in the Charm Bar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <form action="/products" className="relative">
              {category && <input type="hidden" name="category" value={category} />}
              <Search className="w-4 h-4 text-[#8c7075] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                name="q"
                defaultValue={q ?? ''}
                placeholder="Search pieces..."
                className="pl-10 pr-4 py-2.5 rounded-full border border-[#dfd0c0] bg-white text-xs font-medium text-[#103942] focus:outline-none focus:border-[#103942] w-56"
              />
            </form>
            <Link
              href="/charm-bar"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#103942] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0a2930] transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#f7dca1]" /> Custom Charm Bar
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        {/* Category Pills */}
        <div className="flex gap-2 mb-8 flex-wrap">
          <Link
            href="/products"
            className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
              !category
                ? 'bg-[#103942] text-white border-[#103942]'
                : 'bg-white text-[#3d2329] border-[#e5d5c5] hover:border-[#103942]'
            }`}
          >
            All Pieces
          </Link>
          {categories.map(c => (
            <Link
              key={c.id}
              href={`/products?category=${c.slug}`}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition ${
                category === c.slug
                  ? 'bg-[#103942] text-white border-[#103942]'
                  : 'bg-white text-[#3d2329] border-[#e5d5c5] hover:border-[#103942]'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-12 text-center">
            <p className="font-serif text-2xl text-[#103942]">No jewelry found here yet.</p>
            <p className="text-xs text-[#6f575c] mt-2">
              Try clearing your filter or design your own custom piece in our Charm Bar.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link href="/products" className="rounded-full border border-[#d6c2ae] px-5 py-2 text-xs font-bold">
                Show All
              </Link>
              <Link href="/charm-bar" className="rounded-full bg-[#103942] text-white px-5 py-2 text-xs font-bold">
                Open Charm Bar
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map(p => (
              <div
                key={p.id}
                className="group rounded-3xl border border-[#e7d8c9] bg-white p-3.5 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col"
              >
                <Link href={`/products/${p.slug}`} className="block aspect-square rounded-2xl overflow-hidden">
                  <ProductVisual product={p} />
                </Link>
                <div className="mt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                      <span>{p.category_name || 'Jewelry'}</span>
                      {p.material && <span className="text-[#7c6267]">{p.material}</span>}
                    </div>
                    <Link href={`/products/${p.slug}`}>
                      <h2 className="font-serif text-lg font-bold text-[#103942] mt-1 group-hover:text-[#103942] transition line-clamp-1">
                        {p.name}
                      </h2>
                    </Link>
                    {p.description && (
                      <p className="text-xs text-[#6f575c] mt-1 line-clamp-2">{p.description}</p>
                    )}
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#f3e8dc] flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#103942]">{formatPKR(p.price)}</span>
                    <AddToCartButton product={p} variant="compact" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
