import Link from 'next/link';
import { Sparkles, ShieldCheck, Truck, HeartHandshake } from 'lucide-react';

export default function StoreFooter() {
  return (
    <footer className="bg-[#1b0d10] text-[#f5ebe0] border-t border-[#3b1d23]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-[#6d172b] text-[#f7dca1] grid place-items-center font-serif font-bold">
              C
            </span>
            <span className="font-serif text-2xl font-bold text-white">Charm &amp; Chain</span>
          </div>
          <p className="text-xs leading-relaxed text-[#cbb9bd]">
            Modern artificial jewelry crafted for everyday wear. Tarnish-resistant plating, hypoallergenic finishes, and our signature interactive Charm Bar.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c98f] mb-4">
            Collections
          </h4>
          <ul className="space-y-2 text-sm text-[#dfd1d4]">
            <li><Link href="/products?category=bracelets" className="hover:text-white">Bracelets</Link></li>
            <li><Link href="/products?category=necklaces" className="hover:text-white">Necklaces</Link></li>
            <li><Link href="/products?category=handchains" className="hover:text-white">Handchains</Link></li>
            <li><Link href="/products?category=anklets" className="hover:text-white">Anklets</Link></li>
            <li><Link href="/products?category=rings" className="hover:text-white">Rings</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c98f] mb-4">
            Charm Bar Studio
          </h4>
          <ul className="space-y-2 text-sm text-[#dfd1d4]">
            <li><Link href="/charm-bar" className="hover:text-white inline-flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-[#e7c98f]" /> Design a Bracelet</Link></li>
            <li><Link href="/#how-it-works" className="hover:text-white">Sizing Guide (S, M, L)</Link></li>
            <li><Link href="/#lookbook" className="hover:text-white">Curated Combos</Link></li>
            <li><Link href="/cart" className="hover:text-white">Your Shopping Bag</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c98f] mb-4">
            Our Promise
          </h4>
          <ul className="space-y-2.5 text-xs text-[#cbb9bd]">
            <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#e7c98f] shrink-0" /> Sweat &amp; water-resistant finish</li>
            <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-[#e7c98f] shrink-0" /> Cash on Delivery nationwide</li>
            <li className="flex items-center gap-2"><HeartHandshake className="w-4 h-4 text-[#e7c98f] shrink-0" /> Hand-assembled &amp; gift-boxed</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#9c848a]">
          <span>© {new Date().getFullYear()} Charm &amp; Chain. All rights reserved.</span>
          <Link href="/admin" className="hover:text-[#e7c98f] transition">
            Atelier Admin →
          </Link>
        </div>
      </div>
    </footer>
  );
}
