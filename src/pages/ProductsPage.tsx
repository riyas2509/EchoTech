import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Layers3, Network, Sparkles } from 'lucide-react';
import { EchoNoteSection } from '@/components/sections/EchoNoteSection';
import { SEO } from '@/components/common/SEO';

const ProductsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full min-h-screen bg-[#f7f5f0] text-[#17213a] overflow-x-hidden">
      <SEO
        title="Products — EchoTech"
        description="Explore EchoNote, EchoTech's active project and work management platform, built to help teams bring structure, context, and momentum to complex work."
      />

      <section className="relative isolate min-h-[760px] lg:min-h-[820px] flex items-center overflow-hidden bg-[#101b36] text-[#f7f5f0]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.18]" style={{ backgroundImage: 'linear-gradient(rgba(226,218,197,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(226,218,197,.16) 1px, transparent 1px)', backgroundSize: '72px 72px', maskImage: 'linear-gradient(to bottom, black, transparent 92%)' }} />
        <div aria-hidden="true" className="absolute -right-48 top-12 h-[620px] w-[620px] rounded-full border border-[#d9c99f]/20" />
        <div aria-hidden="true" className="absolute -right-24 top-36 h-[460px] w-[460px] rounded-full border border-[#d9c99f]/20" />
        <div aria-hidden="true" className="absolute right-12 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rotate-45 border border-[#d9c99f]/25 lg:block">
          <div className="absolute inset-8 border border-[#d9c99f]/20" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-[#d9c99f]/20" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-[#d9c99f]/20" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#101b36] to-transparent" />

        <div className="mx-auto w-full max-w-[1440px] px-6 pb-24 pt-40 sm:px-10 lg:px-16 lg:pb-32">
          <div className="max-w-[850px]">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d9c99f]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d9c99f]">EchoTech / Products</span>
            </div>
            <h1 className="max-w-[850px] text-[clamp(3.25rem,8vw,7.6rem)] font-medium leading-[0.96] tracking-[-0.065em]">
              Technology should move <span className="font-serif italic font-normal text-[#d9c99f]">people</span> forward.
            </h1>
            <div className="mt-10 grid max-w-[780px] grid-cols-1 gap-8 border-t border-white/15 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-[520px] text-[16px] leading-[1.8] text-[#d5d9e2] sm:text-[18px]">
                We build tools that bring greater clarity, control, and direction to the work people do.
                Thoughtfully designed technology, grounded in human agency.
              </p>
              <a href="#active-product" className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#f7f5f0] transition-colors hover:text-[#d9c99f]">
                Explore our product <ArrowDown size={16} className="transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>
          <div className="mt-20 flex items-center justify-between border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.2em] text-white/45">
            <span>Human-centred by design</span>
            <span className="hidden sm:block">01 — Building with intent</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 py-24 sm:px-10 md:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a7448]">Our approach</span>
          <h2 className="mt-6 max-w-[520px] text-[clamp(2.5rem,5vw,4.7rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            Less noise. <span className="font-serif italic font-normal text-[#8a7448]">More meaningful</span> progress.
          </h2>
        </div>
        <div className="flex flex-col justify-end">
          <p className="max-w-[650px] text-[18px] leading-[1.85] text-[#596174]">
            Complex work rarely needs another layer of complexity. It needs a clearer view of what matters,
            how decisions connect, and what should happen next. Our product thinking starts with that
            human need — not with technology for its own sake.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-7 border-t border-[#d9d5cc] pt-7 sm:grid-cols-3">
            {[
              { icon: Compass, title: 'Clarity', text: 'Make the important things easier to see.' },
              { icon: Network, title: 'Connection', text: 'Keep work, context, and people aligned.' },
              { icon: Layers3, title: 'Control', text: 'Help people act with greater confidence.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon size={20} strokeWidth={1.5} className="mb-5 text-[#8a7448]" />
                <h3 className="text-[15px] font-semibold text-[#17213a]">{title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-[#73798a]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div id="active-product" className="scroll-mt-20">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-6 pb-3 sm:px-10 lg:px-16">
          <span className="h-px w-9 bg-[#8a7448]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a7448]">01 / Active product</span>
        </div>
        <EchoNoteSection />
      </div>

      <section className="bg-[#eae7df]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-20 sm:px-10 md:py-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-16">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8a7448]">The principle behind the work</span>
            <h2 className="mt-6 max-w-[760px] text-[clamp(2.5rem,5.5vw,5rem)] font-medium leading-[1.02] tracking-[-0.06em]">
              Technology should empower people — <span className="font-serif italic font-normal text-[#8a7448]">never replace their agency.</span>
            </h2>
          </div>
          <a href="/about" className="group inline-flex w-fit items-center gap-3 border-b border-[#17213a]/30 pb-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#17213a] transition-colors hover:border-[#8a7448] hover:text-[#8a7448]">
            Our philosophy <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
