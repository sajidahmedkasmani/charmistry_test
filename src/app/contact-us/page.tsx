// import { getCharms, getChains } from '@/lib/data';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { Check, Headphones, Truck, Banknote, Plus, Star, ArrowRight, ArrowUpRight } from 'lucide-react';


export default async function ContactUs() {

  return (
    <div className="bg-[#faf7f2] min-h-screen">
      <section className="on-dark relative overflow-hidden py-20 text-black sm:py-28">
        <div aria-hidden="true" className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-wine/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-20 h-[26rem] w-[26rem] rounded-full bg-gilt/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-ink">
              <span className="h-px w-8 bg-ink" /> Our Story
            </p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Contact us
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/65 sm:text-lg">
              Pick a chain finish, choose size S, M or L, then place up to 9 charms exactly where you want them. We assemble it by hand and send it in a velvet gift box.
            </p>
            
            <Link href="/shop" className="btn-ink group mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-9 py-4 text-sm font-bold text-white transition-colors hover:bg-gilt-light">
              Shop now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>

          
        </div>
      </section>
    </div>
  );
}
