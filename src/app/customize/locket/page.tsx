import LocketCustomizer from '@/components/LocketCustomizer/LocketCustomizer';
import { Sparkles, ShieldCheck, Gift } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function CustomizeLocketPage() {
  return (
    <main className="min-h-screen bg-[#faf7f2] pb-16">
      <section className="border-b border-[#eadccf] bg-[radial-gradient(ellipse_at_top,#fffdf9,#f5ebe0)] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6d172b]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#6d172b]">
            <Sparkles className="h-3.5 w-3.5" /> Bespoke Jewelry Studio
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#231115] sm:text-5xl">Customize Your Locket</h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#664e53] sm:text-base">
            Choose your pendant, select a finish, add a personal engraving and create a locket that is uniquely yours.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs font-medium text-[#5c4348]">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-[#9b6c2c]" /> Made personal for you</span>
            <span className="inline-flex items-center gap-1.5"><Gift className="h-4 w-4 text-[#9b6c2c]" /> Gift-ready presentation</span>
          </div>
        </div>
      </section>
      <div className="mx-auto mt-7 max-w-[1500px] px-4 sm:mt-8 sm:px-6">
        <LocketCustomizer />
      </div>
    </main>
  );
}
