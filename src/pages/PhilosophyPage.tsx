import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { ShieldCheck, Eye, Accessibility, HeartHandshake, Target, UserRound } from 'lucide-react';

const principles = [
  { number: '01', title: 'Human first', description: 'Start with people: their needs, constraints, contexts, and intended outcomes.', icon: HeartHandshake },
  { number: '02', title: 'Human agency', description: 'Preserve autonomy, meaningful choice, consent, and control over consequential decisions.', icon: UserRound },
  { number: '03', title: 'Responsible intelligence', description: 'Build with reliability, safety, transparency, and appropriate human oversight in mind.', icon: ShieldCheck },
  { number: '04', title: 'Clarity by design', description: 'Make system behaviour, data use, and important choices understandable.', icon: Eye },
  { number: '05', title: 'Access for more people', description: 'Consider different abilities, needs, and real-world contexts from the beginning.', icon: Accessibility },
  { number: '06', title: 'Meaningful progress', description: 'Value demonstrated human benefit over novelty, automation, or engagement alone.', icon: Target }
];

const PhilosophyPage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="w-full min-h-screen overflow-hidden bg-[#080F24] text-[#F7F3EA]">
      <SEO title="Our Philosophy — EchoTech" description="Technology should empower humanity, not diminish human agency. Explore the principles that guide EchoTech's work." />
      <section className="relative isolate flex min-h-[76svh] items-center overflow-hidden px-6 py-28 sm:px-10 lg:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:76px_76px]" />
          <div className="absolute right-[8%] top-1/2 h-[min(68vw,620px)] aspect-[.78] -translate-y-1/2 border border-[#E8C97A]/25" />
          <div className="absolute right-[13%] top-1/2 h-[min(52vw,470px)] aspect-[.78] -translate-y-1/2 border border-white/10" />
          <div className="absolute right-[15%] top-[22%] h-64 w-64 rounded-full bg-[#E8C97A]/10 blur-[100px]" />
        </div>
        <motion.div initial={reduceMotion ? false : {opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}} className="relative z-10 mx-auto w-full max-w-[1240px]">
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[.32em] text-[#E8C97A]">The belief behind the work</p>
          <h1 className="max-w-[950px] text-balance text-[clamp(42px,7.4vw,100px)] font-medium leading-[.99] tracking-[-.065em]">
            Technology should <span className="font-serif italic text-[#E8C97A]">empower</span> humanity, not diminish human agency.
          </h1>
          <p className="mt-9 max-w-[560px] text-[16px] leading-[1.85] text-[#B9C2D3] sm:text-[18px]">
            Progress matters when it expands what people can understand, decide, create, and do — while keeping people meaningfully in control.
          </p>
          <div className="mt-14 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[.22em] text-white/45">
            <span className="h-px w-12 bg-[#E8C97A]/70" /> A principle, not a slogan
          </div>
        </motion.div>
      </section>

      <section className="bg-[#F6F4EF] px-6 py-24 text-[#101A31] sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-16 lg:grid-cols-[.72fr_1.28fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#9B7A3D]">How we put it into practice</p>
            <h2 className="mt-5 max-w-[400px] text-[clamp(34px,4.5vw,58px)] font-medium leading-[1.04] tracking-[-.05em]">Principles that shape decisions.</h2>
            <p className="mt-6 max-w-[360px] text-[15px] leading-[1.8] text-[#68748A]">These principles are a lens for evaluating what we build, how we build it, and the experience we create around it.</p>
          </div>
          <div className="divide-y divide-[#D9D5CC] border-y border-[#D9D5CC]">
            {principles.map(({number,title,description,icon:Icon},index)=>(
              <motion.article key={number} initial={reduceMotion?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:index*.035}} className="group grid grid-cols-[42px_1fr_42px] items-start gap-4 py-7 sm:grid-cols-[54px_1fr_52px] sm:py-9">
                <span className="pt-1 text-[11px] font-semibold tabular-nums text-[#A1A8B4]">{number}</span>
                <div><h3 className="text-[21px] font-semibold tracking-[-.03em] sm:text-[25px]">{title}</h3><p className="mt-2 max-w-[540px] text-[14px] leading-[1.75] text-[#68748A] sm:text-[15px]">{description}</p></div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D5CC] text-[#9B7A3D] transition-colors group-hover:border-[#9B7A3D]"><Icon size={17}/></span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#101A31] px-6 py-20 text-center sm:px-10 lg:py-28">
        <p className="text-[10px] font-semibold uppercase tracking-[.28em] text-[#E8C97A]">The measure of progress</p>
        <p className="mx-auto mt-7 max-w-[900px] text-balance text-[clamp(27px,4.2vw,52px)] font-medium leading-[1.2] tracking-[-.04em] text-white">Not how much technology can do on its own — but how much more people can do with it.</p>
      </section>
    </main>
  );
};

export default PhilosophyPage;
