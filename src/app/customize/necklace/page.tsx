import { getCharms, getChains } from '@/lib/data';
import CharmBar from '@/components/CharmBar/CharmBar';
import { Sparkles, ShieldCheck, Gift } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function CustomizeNecklacePage({
  searchParams,
}: {
  searchParams: Promise<{ chain?: string }>;
}) {
  const { chain } = await searchParams;
  const [charms, chains] = await Promise.all([getCharms(), getChains()]);
  const initialChainId = chain ? Number(chain) : undefined;

  return (
    <div className="bg-[#fbf8f3] min-h-screen pb-20">
      <section className="border-b border-[#eadccf] bg-[radial-gradient(ellipse_at_top,#fffdf9,#f5ebe0)] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#103942]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#103942]">
            <Sparkles className="w-3.5 h-3.5" /> Bespoke Jewelry Studio
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#103942] mt-3">
            Customize Your Necklace
          </h1>
          <p className="text-sm sm:text-base text-[#664e53] max-w-2xl mx-auto mt-2">
            Choose your chain finish &amp; link style, pick your necklace length (16&quot;, 18&quot;, 20&quot;), and arrange up to 9 charms — hand-assembled to order in our studio.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs font-medium text-[#5c4348]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#9b6c2c]" /> Tarnish-Resistant Plating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-[#9b6c2c]" /> Complimentary Velvet Box
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        <CharmBar charms={charms} chains={chains} initialChainId={initialChainId} mode="necklace" />
      </div>
    </div>
  );
}
