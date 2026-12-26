import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCharms, getChains } from '@/lib/data';
import CharmBar from '@/components/CharmBar/CharmBar';
import type { JewelryMode } from '@/lib/types';
import { ArrowLeft, Sparkles } from 'lucide-react';

const pieces: Record<string, { mode: JewelryMode; title: string; intro: string }> = {
  'bag-charm': { mode: 'bag_charm', title: 'Customize Your Bag Charm', intro: 'Choose a chain, finish, size, and charms to make a bag accessory that feels like yours.' },
  'heart-phone-charm': { mode: 'heart_phone_charm', title: 'Customize Your Heart Phone Charm', intro: 'Build a heart phone charm with your choice of finish, chain, and decorative charms.' },
  'safety-pin-charm': { mode: 'safety_pin_charm', title: 'Customize Your Safety Pin Charm', intro: 'Create a safety pin charm and arrange the little details your way.' },
};

export const dynamic = 'force-dynamic';

export default async function CustomPiecePage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const piece = pieces[kind];
  if (!piece) notFound();
  const [charms, chains] = await Promise.all([getCharms(), getChains()]);

  return <main className="min-h-screen bg-[#fbf8f3] pb-20">
    <section className="border-b border-[#eadccf] bg-[radial-gradient(ellipse_at_top,#fffdf9,#f5ebe0)] px-4 py-10 text-center sm:py-12">
      <Link href="/customize" className="mx-auto mb-5 inline-flex items-center gap-2 text-xs font-bold text-[#664e53]"><ArrowLeft className="h-4 w-4" /> All custom designs</Link>
      <span className="mx-auto flex w-fit items-center gap-2 rounded-full bg-[#103942]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#103942]"><Sparkles className="h-4 w-4" /> Design your own</span>
      <h1 className="mt-4 font-serif text-4xl font-bold text-[#103942] sm:text-5xl">{piece.title}</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#664e53]">{piece.intro}</p>
    </section>
    <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6"><CharmBar charms={charms} chains={chains} mode={piece.mode} /></div>
  </main>;
}
