import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Orbit, Scan, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/common/SEO';

const principles = [
  { number: '01', title: 'Human agency', detail: 'People stay in control of the choices that shape their lives.', icon: Orbit },
  { number: '02', title: 'Meaningful progress', detail: 'Technology should solve consequential problems, not manufacture activity.', icon: Scan },
  { number: '03', title: 'Thoughtful invention', detail: 'Research, design and engineering belong in the same conversation.', icon: Sparkles },
];

const ExplorePage: React.FC = () => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full overflow-hidden bg-[#F6F4EF] text-[#101A30]">
      <SEO
        title="About EchoTech — Technology, centred on people"
        description="EchoTech is a human-centric technology company exploring and building products that expand human agency and make meaningful progress possible."
      />

      <section className="relative isolate min-h-[88vh] overflow-hidden bg-[#091329] text-[#F7F3EA]">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute -right-32 top-1/2 h-[680px] w-[680px] -translate-y-1/2 rounded-full border border-[#765BFF]/25" />
        <div className="absolute -right-8 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute right-[8%] top-1/2 h-[310px] w-[310px] -translate-y-1/2 rounded-full bg-[#D94BC6]/10 blur-[90px]" />
        <div className="relative mx-auto grid min-h-[88vh] max-w-[1440px] items-center gap-12 px-6 py-28 md:px-14 lg:grid-cols-[1.05fr_.95fr] lg:px-20">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <p className="mb-8 text-[10px] font-semibold uppercase tracking-[.34em] brand-spectrum-text">A different point of view / About EchoTech</p>
            <h1 className="max-w-[760px] text-balance text-[clamp(48px,7vw,94px)] font-medium leading-[.99] tracking-[-.065em]">
              Technology is the medium.<br /><span className="text-[#E8C97A]">People are the point.</span>
            </h1>
            <p className="mt-9 max-w-[470px] text-[16px] leading-[1.85] text-[#B9C2D3]">
              We are a human-centric technology company researching and building ideas that give people more control over what comes next.
            </p>
            <Link to="/products" onClick={() => window.scrollTo(0, 0)} className="group mt-10 inline-flex items-center gap-4 border-b border-[#E8C97A]/60 pb-3 text-[13px] font-semibold text-white transition-colors hover:text-[#E8C97A]">
              Explore what we're building <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>

          <motion.div initial={reduceMotion ? false : { opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }} className="relative mx-auto aspect-square w-full max-w-[540px]" aria-label="Abstract illustration of human agency at the centre of technology">
            <div className="absolute inset-[8%] rounded-full border border-white/10" />
            <div className="absolute inset-[18%] rounded-full border border-[#D94BC6]/25" />
            <div className="absolute inset-[29%] rounded-full border border-white/15" />
            <div className="absolute inset-[39%] rounded-full bg-[radial-gradient(circle,rgba(118,91,255,.18),rgba(217,75,198,.02)_68%,transparent_70%)]" />
            <div className="absolute left-1/2 top-1/2 h-[54%] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#D94BC6]/60 to-transparent" />
            <div className="absolute left-1/2 top-1/2 h-px w-[54%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E8C97A]/60 to-transparent" />
            <div className="absolute left-1/2 top-1/2 flex h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D7B6FF]/50 bg-[#111F3B] shadow-[0_0_90px_rgba(217,75,198,.15)]">
              <span className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#E8C97A]">Human</span>
            </div>
            <div className="absolute left-[11%] top-[23%] rounded-full border border-white/15 bg-[#101D36]/90 px-4 py-3 text-[9px] uppercase tracking-[.2em] text-[#C5CCDA]">Research</div>
            <div className="absolute right-[5%] top-[38%] rounded-full border border-white/15 bg-[#101D36]/90 px-4 py-3 text-[9px] uppercase tracking-[.2em] text-[#C5CCDA]">Design</div>
            <div className="absolute bottom-[17%] left-[23%] rounded-full border border-white/15 bg-[#101D36]/90 px-4 py-3 text-[9px] uppercase tracking-[.2em] text-[#C5CCDA]">Engineering</div>
            <span className="absolute left-[17%] top-[52%] h-2 w-2 rounded-full bg-[#FF934D] shadow-[0_0_20px_#D94BC6]" />
            <span className="absolute right-[18%] top-[19%] h-1.5 w-1.5 rounded-full bg-white/70" />
            <span className="absolute bottom-[22%] right-[17%] h-2 w-2 rounded-full bg-[#E8C97A]/80" />
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D94BC6]/45 to-transparent" />
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-24 md:px-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24 lg:px-20 lg:py-32">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#765BFF]">The belief</p>
          <p className="mt-5 text-[clamp(30px,4vw,48px)] font-medium leading-[1.12] tracking-[-.045em]">A better future is not just more technology.</p>
        </div>
        <div className="border-l border-[#CFC9BD] pl-7 md:pl-12">
          <p className="max-w-[760px] text-[clamp(23px,3vw,38px)] leading-[1.35] tracking-[-.035em] text-[#27344A]">
            It is technology that expands human capability without taking away human choice.
          </p>
          <div className="mt-12 flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-[#168BFF] via-[#D94BC6] to-[#FFB443]" />
            <span className="text-[10px] font-semibold uppercase tracking-[.25em] text-[#8A7040]">Our guiding principle</span>
          </div>
          <p className="mt-4 text-[17px] font-medium text-[#101A30]">Technology should empower humanity, not diminish human agency.</p>
        </div>
      </section>

      <section className="bg-[#F4F5F7] px-6 py-24 md:px-14 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#8A7040]">What guides the work</p>
              <h2 className="mt-5 max-w-[600px] text-[clamp(38px,5vw,62px)] font-medium leading-[1.04] tracking-[-.055em]">Three ideas. One direction.</h2>
            </div>
            <p className="max-w-[300px] text-[14px] leading-[1.8] text-[#687080]">A simple lens for the questions we choose to explore and the products we choose to build.</p>
          </div>
          <div className="grid gap-px overflow-hidden border border-[#D3CEC3] bg-[#D3CEC3] md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article key={item.number} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: index * .08 }} className="group flex min-h-[330px] flex-col bg-[#F6F4EF] p-7 transition-colors duration-500 hover:bg-[#101B32] hover:text-white md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[.25em] text-[#9A7C43]">{item.number} / 03</span>
                    <Icon size={22} strokeWidth={1.3} className="text-[#9A7C43] transition-transform duration-500 group-hover:rotate-12" />
                  </div>
                  <div className="mt-auto">
                    <h3 className="text-[27px] font-medium tracking-[-.04em]">{item.title}</h3>
                    <p className="mt-4 max-w-[290px] text-[14px] leading-[1.8] text-[#737987] transition-colors group-hover:text-[#C3CAD5]">{item.detail}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#091329] px-6 py-24 text-[#F7F3EA] md:px-14 lg:px-20 lg:py-32">
        <div className="absolute -right-20 -top-40 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-2 -top-20 h-[360px] w-[360px] rounded-full border border-[#E8C97A]/20" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#E8C97A]">What comes next</p>
            <h2 className="mt-6 max-w-[760px] text-[clamp(40px,6vw,76px)] font-medium leading-[1.02] tracking-[-.06em]">Build with intention.<br /><span className="text-[#E8C97A]">Keep people at the centre.</span></h2>
          </div>
          <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="group inline-flex shrink-0 items-center gap-4 border-b border-[#E8C97A]/50 pb-3 text-[13px] font-semibold text-white hover:text-[#E8C97A]">
            Start a conversation <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ExplorePage;
