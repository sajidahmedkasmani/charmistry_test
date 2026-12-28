import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import ProductImageGallery from '@/components/ProductImageGallery';
import ProductDetailClient from '@/components/ProductDetailClient';

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category_id, product.id);

  return (
    <div className="bg-[#fbf8f3] min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6f575c] hover:text-[#103942] transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
        </Link>

        <div className="mt-6 grid lg:grid-cols-2 gap-10 items-start">
          {/* Visual */}
          <div className="aspect-square rounded-[32px] border border-[#e7d8c9] bg-white overflow-hidden shadow-sm">
            <ProductImageGallery product={product} />
          </div>

          {/* Info */}
          <div className="rounded-[32px] border border-[#e7d8c9] bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              {product.category_name && (
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
                  {product.category_name}
                </span>
              )}
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#103942] mt-1">
                {product.name}
              </h1>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-extrabold text-[#103942]">
                  {formatPKR(product.price)}
                </span>
                {product.compare_price && Number(product.compare_price) > Number(product.price) && (
                  <span className="text-sm text-[#8d7479] line-through">
                    {formatPKR(product.compare_price)}
                  </span>
                )}
              </div>
            </div>

            {product.description && (
              <p className="text-sm text-[#5c4348] leading-relaxed">{product.description}</p>
            )}

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#efe2d5] bg-[#fcf8f3] p-4 text-xs">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                  Material
                </span>
                <span className="font-semibold text-[#103942]">{product.material || 'Premium Alloy'}</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                  Finish / Plating
                </span>
                <span className="font-semibold text-[#103942]">{product.plating || 'Tarnish-Resistant'}</span>
              </div>
            </div>

            <ProductDetailClient product={product} />

            <div className="pt-4 border-t border-[#f0e3d6] space-y-2 text-xs text-[#5c4348]">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9b6c2c]" /> Sweat &amp; splash-resistant coating
              </p>
              <p className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#9b6c2c]" /> Cash on Delivery across Pakistan (2–4 days)
              </p>
              <p className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#9b6c2c]" /> Want something 100% yours?{' '}
                <Link href="/charm-bar" className="font-bold text-[#103942] underline">
                  Try the Charm Bar
                </Link>
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-[#103942] mb-5">You Might Also Love</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(r => (
                <Link
                  key={r.id}
                  href={`/products/${r.slug}`}
                  className="group rounded-3xl border border-[#e7d8c9] bg-white p-3.5 hover:-translate-y-1 transition"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <ProductImageGallery product={r} />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#103942] mt-2.5 group-hover:text-[#103942] line-clamp-1">
                    {r.name}
                  </h3>
                  <p className="text-xs font-bold text-[#103942] mt-0.5">{formatPKR(r.price)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
