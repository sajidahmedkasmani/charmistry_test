
import Link from 'next/link';
import { getChains, getSiteSettings } from '@/lib/data';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Gem,
  Heart,
  ShieldCheck,
  Gift,
  Star,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

function LocketPreview() {
  return (
    <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-2xl bg-[#17130f] sm:min-h-[410px]">
      <div className="absolute h-64 w-64 rounded-full border border-[#c9a66b]/10 sm:h-80 sm:w-80" />
      <div className="absolute h-48 w-48 rounded-full border border-[#c9a66b]/10 sm:h-64 sm:w-64" />

      <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-[#b58b4d]/10 blur-3xl" />
      <div className="absolute bottom-8 right-8 h-28 w-28 rounded-full bg-[#d7b77b]/10 blur-3xl" />

      <svg
        viewBox="0 0 320 340"
        className="relative z-10 h-[290px] w-full max-w-[340px] drop-shadow-2xl sm:h-[360px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chainGold" x1="80" y1="0" x2="240" y2="250">
            <stop stopColor="#f8e4a9" />
            <stop offset="0.45" stopColor="#bd914a" />
            <stop offset="1" stopColor="#f1d18a" />
          </linearGradient>
          <linearGradient id="locketGold" x1="100" y1="130" x2="220" y2="280">
            <stop stopColor="#f9e4aa" />
            <stop offset="0.5" stopColor="#bd914a" />
            <stop offset="1" stopColor="#8c642e" />
          </linearGradient>
          <radialGradient id="locketCenter">
            <stop stopColor="#fff2cf" />
            <stop offset="0.7" stopColor="#d8b675" />
            <stop offset="1" stopColor="#9b713a" />
          </radialGradient>
        </defs>

        <path
          d="M105 25 C105 125 215 125 215 25"
          stroke="url(#chainGold)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          d="M105 25 C105 125 215 125 215 25"
          stroke="#f8e4a9"
          strokeWidth="0.7"
          strokeDasharray="2 5"
          opacity="0.8"
        />

        <circle cx="160" cy="145" r="15" stroke="url(#chainGold)" strokeWidth="5" />
        <circle cx="160" cy="145" r="8" fill="#bd914a" />

        <path
          d="M160 158 L160 173"
          stroke="url(#chainGold)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        <circle cx="160" cy="226" r="57" fill="#8c642e" opacity="0.25" />
        <circle cx="160" cy="220" r="54" fill="url(#locketGold)" />
        <circle cx="160" cy="220" r="46" stroke="#f9e4aa" strokeWidth="1.5" />
        <circle cx="160" cy="220" r="40" stroke="#8c642e" strokeWidth="1" />

        <circle cx="160" cy="220" r="32" fill="url(#locketCenter)" />
        <path
          d="M160 240 C132 223 138 204 151 204 C157 204 160 211 160 211 C160 211 163 204 169 204 C182 204 188 223 160 240Z"
          fill="#fff4d9"
          opacity="0.9"
        />

        <circle cx="160" cy="220" r="54" stroke="#f8e4a9" strokeWidth="1.5" />
        <circle cx="160" cy="220" r="3" fill="#fff1c9" />
      </svg>

      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#c9a66b]/70">
          Made to be yours
        </p>
      </div>
    </div>
  );
}

export default async function CharmBarPage() {
  const [chains, settings] = await Promise.all([
    getChains(),
    getSiteSettings(),
  ]);

  const previewChain =
    chains.find((chain) => chain.design_style === 'paperclip') ?? chains[0];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f5ef] text-[#211b16]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#17130f] px-5 py-20 text-[#f8f5ef] sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#b58b4d]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-60 -right-20 h-[550px] w-[550px] rounded-full bg-[#b58b4d]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#c9a66b]/30 bg-white/[0.04] px-5 py-2.5">
            <Sparkles className="h-4 w-4 text-[#d6b779]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4cc9c]">
              The Personal Jewellery Atelier
            </span>
          </div>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl font-light leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            Jewellery that tells
            <br />
            <span className="italic text-[#d5b477]">
              your story.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
            Create something truly personal. Choose your favourite style,
            add the little details that matter, and turn your imagination
            into a piece made just for you.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
            <span className="flex items-center gap-2">
              <Gem className="h-4 w-4 text-[#d5b477]" />
              Personalised Designs
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#c9a66b] sm:block" />
            <span className="flex items-center gap-2">
              <Gift className="h-4 w-4 text-[#d5b477]" />
              Made With Care
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-[#c9a66b] sm:block" />
            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-[#d5b477]" />
              Made For You
            </span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-5 pb-10 pt-20 sm:pb-14 sm:pt-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#a17b42]">
            Discover Your Creativity
          </p>

          <h2 className="mt-5 font-serif text-3xl font-normal leading-tight sm:text-5xl">
            Choose your canvas.
            <br />
            <span className="italic text-[#a17b42]">
              Make it unforgettable.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#756c62]">
            Two beautiful ways to express yourself. One unforgettable
            piece of jewellery, designed by you.
          </p>
        </div>
      </section>

      {/* CUSTOMIZATION CARDS */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-2 lg:gap-8">

          {/* BRACELET CARD */}
          <article className="group overflow-hidden rounded-[24px] border border-[#e8dfd2] bg-white shadow-[0_15px_55px_rgba(50,35,20,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(50,35,20,0.12)] sm:rounded-[30px]">

            <div className="relative overflow-hidden bg-[#211b16] p-5 sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c9a66b]/10 blur-3xl" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-[#d5b477]/30 bg-[#d5b477]/10 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#e6cb98]">
                  The Charm Collection
                </span>
                <span className="text-xs text-white/35">01 / 02</span>
              </div>

              <div className="relative mx-auto mt-4 max-w-[460px]">
                <div className="absolute inset-0 rounded-full bg-[#c9a66b]/10 blur-3xl" />
                <div className="relative">
                  <BraceletPreview
                    colorHex={previewChain?.color_hex || '#c9a24b'}
                    designStyle={previewChain?.design_style || 'paperclip'}
                    size="M"
                    charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']}
                  />
                </div>
              </div>

              <div className="relative mt-3 flex justify-center gap-2">
                {chains.slice(0, 5).map((chain) => (
                  <span
                    key={chain.id}
                    title={`${chain.name} - ${chain.color_name}`}
                    className="h-5 w-5 rounded-full border-2 border-white/20 shadow-md"
                    style={{ backgroundColor: chain.color_hex }}
                  />
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex items-center gap-2 text-[#a17b42]">
                <Sparkles className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
                  Design Your Own
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
                Custom Charm Bracelet
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#786f65]">
                Create a bracelet that is uniquely yours. Select your chain,
                explore beautiful charms, and arrange every detail to match
                your personality.
              </p>

              <div className="my-7 grid grid-cols-2 gap-4 border-y border-[#eee7dc] py-6">
                <div className="flex items-center gap-3">
                  <Gem className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Beautiful Charms</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Your Own Design</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Personal Touch</span>
                </div>
                <div className="flex items-center gap-3">
                  <Gift className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Perfect Gift</span>
                </div>
              </div>

              <Link
                href="/charm-bar"
                className="group/btn flex w-full items-center justify-between rounded-full bg-[#211b16] px-7 py-4 text-xs font-bold uppercase tracking-[0.17em] text-white transition-all duration-300 hover:bg-[#a17b42]"
              >
                <span>Customize Bracelet</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </Link>
            </div>
          </article>

          {/* LOCKET CARD */}
          <article className="group overflow-hidden rounded-[24px] border border-[#e8dfd2] bg-white shadow-[0_15px_55px_rgba(50,35,20,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(50,35,20,0.12)] sm:rounded-[30px]">

            <div className="relative overflow-hidden bg-[#211b16] p-5 sm:p-8">
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#c9a66b]/10 blur-3xl" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-[#d5b477]/30 bg-[#d5b477]/10 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#e6cb98]">
                  The Locket Collection
                </span>
                <span className="text-xs text-white/35">02 / 02</span>
              </div>

              <div className="relative mx-auto mt-4 max-w-[460px]">
                <LocketPreview />
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex items-center gap-2 text-[#a17b42]">
                <Heart className="h-4 w-4" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
                  Keep Your Memories Close
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
                Custom Personalised Locket
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#786f65]">
                Make your locket more than just jewellery. Choose its style,
                select your favourite finish, and add a personal engraving
                to create a meaningful keepsake.
              </p>

              <div className="my-7 grid grid-cols-2 gap-4 border-y border-[#eee7dc] py-6">
                <div className="flex items-center gap-3">
                  <Gem className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Elegant Designs</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Premium Finishes</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Personal Engraving</span>
                </div>
                <div className="flex items-center gap-3">
                  <Gift className="h-5 w-5 text-[#a17b42]" />
                  <span className="text-xs text-[#62594f]">Meaningful Gift</span>
                </div>
              </div>

              <Link
                href="/customize-locket"
                className="group/btn flex w-full items-center justify-between rounded-full bg-[#a17b42] px-7 py-4 text-xs font-bold uppercase tracking-[0.17em] text-white transition-all duration-300 hover:bg-[#211b16]"
              >
                <span>Customize Locket</span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </Link>
            </div>
          </article>

        </div>
      </section>

      {/* BOTTOM TRUST SECTION */}
      <section className="border-t border-[#e8dfd2] bg-[#eee8de] px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 text-center sm:grid-cols-3 sm:gap-6">

          <div>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a66b]/40 bg-white/60">
              <ShieldCheck className="h-5 w-5 text-[#a17b42]" />
            </div>
            <h4 className="mt-4 font-serif text-xl">Made With Care</h4>
            <p className="mt-2 text-xs leading-6 text-[#786f65]">
              Every detail matters. Your design deserves attention.
            </p>
          </div>

          <div>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a66b]/40 bg-white/60">
              <Gem className="h-5 w-5 text-[#a17b42]" />
            </div>
            <h4 className="mt-4 font-serif text-xl">Uniquely Yours</h4>
            <p className="mt-2 text-xs leading-6 text-[#786f65]">
              Add your personal touch to every piece you create.
            </p>
          </div>

          <div>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a66b]/40 bg-white/60">
              <Gift className="h-5 w-5 text-[#a17b42]" />
            </div>
            <h4 className="mt-4 font-serif text-xl">Made For Memories</h4>
            <p className="mt-2 text-xs leading-6 text-[#786f65]">
              Create something special for yourself or someone you love.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
