import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Compass, Layers3, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/common/SEO';

const principles = [
  { number: '01', title: 'Human agency', detail: 'People should remain able to understand, direct, and make the decisions that matter.', icon: UserRound },
  { number: '02', title: 'Meaningful progress', detail: 'We value technology for the real problems it helps people solve—not novelty for its own sake.', icon: Compass },
  { number: '03', title: 'Thoughtful invention', detail: 'Research, design, and engineering should work together, guided by context and evidence.', icon: Layers3 },
];

const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ExplorePage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="w-full overflow-hidden bg-[#F6F4EF] text-[#101A30]">
      <SEO
        title="About EchoTech — Human-centred technology"
        description="EchoTech is a human-centric technology company researching, designing, and developing products that empower people and strengthen human agency."
      />

      {/* A quiet, editorial introduction: one warm accent, not a rainbow treatment. */}
      <section className="relative isolate min-h-[86svh] overflow-hidden bg-[#091329] text-[#F7F3EA]">
        <div className="pointer-events-none absolute inset-0 opacity-[.14] [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:76px_76px]" />
        <div className="pointer-events-none absolute -right-32 top-1/2 h-[680px] w-[680px] -translate-y-1/2 rounded-full border border-[#E8C97A]/20" />
        <div className="pointer-events-none absolute -right-4 top-1/2 h-[470px] w-[470px] -translate-y-1/2 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute right-[9%] top-1/2 h-[270px] w-[270px] -translate-y-1/2 rounded-full bg-[#E8C97A]/[.07] blur-[75px]" />

        <div className="relative mx-auto grid min-h-[86svh] max-w-[1440px] items-center gap-10 px-6 pb-20 pt-32 md:px-14 lg:grid-cols-[1.08fr_.92fr] lg:px-20">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
            <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.32em] text-[#E8C97A]">
              <span className="h-px w-8 bg-[#E8C97A]" /> About EchoTech
            </p>
            <h1 className="max-w-[800px] text-balance text-[clamp(46px,6.2vw,82px)] font-medium leading-[1.02] tracking-[-.055em]">
              Technology is the medium. <span className="text-[#E8C97A]">People are the point.</span>
            </h1>
            <p className="mt-9 max-w-[550px] text-[16px] leading-[1.9] text-[#B9C2D3] sm:text-[18px]">
              EchoTech is a human-centric technology company. We research, design, and develop products that empower people, enhance human capabilities, and simplify complex challenges.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link to="/products" onClick={() => window.scrollTo(0, 0)} className="group inline-flex items-center gap-3 border-b border-[#E8C97A]/60 pb-3 text-[13px] font-semibold text-white transition-colors hover:text-[#F0D99C]">
                Explore EchoNote <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <a href="#why-we-exist" className="inline-flex items-center gap-2 text-[13px] font-medium text-[#B9C2D3] transition-colors hover:text-white">
                Get to know us <span aria-hidden="true">↓</span>
              </a>
            </div>
          </motion.div>

          {/* A practical model of EchoTech's work: human intent becomes useful action. */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .9, delay: .12 }}
            className="relative mx-auto flex min-h-[390px] w-full max-w-[560px] items-center justify-center"
            aria-label="Human intent moves through research, design and engineering into useful action"
          >
            <div className="absolute inset-x-[4%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div className="absolute left-[12%] right-[12%] top-[13%] h-[3px] rounded-full opacity-90" style={{ background: "linear-gradient(90deg, #5DA9FF 0%, #3E82FF 25%, #A874FF 55%, #F58AC7 76%, #FFBC5E 100%)" }} />
            <div className="relative z-10 grid w-full grid-cols-3 gap-3 sm:gap-4">
              {[
                { step: '01', title: 'Understand', detail: 'Start with people', tint: 'border-[#5DA9FF]/65', glow: 'bg-[#5DA9FF]' },
                { step: '02', title: 'Create', detail: 'Shape useful ideas', tint: 'border-[#A874FF]/65', glow: 'bg-[#A874FF]' },
                { step: '03', title: 'Empower', detail: 'Make progress real', tint: 'border-[#FFBC5E]/65', glow: 'bg-[#FFBC5E]' },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: .6, delay: .3 + index * .14 }}
                  className={`relative flex min-h-[230px] flex-col justify-between border ${item.tint} bg-[#111F3B]/90 p-4 shadow-[0_18px_45px_rgba(0,0,0,.18)] backdrop-blur-sm sm:min-h-[270px] sm:p-6`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 ${item.glow}`} />
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-semibold tracking-[.22em] text-[#AAB7CA]">{item.step}</span>
                    <span className={`h-2 w-2 rounded-full ${index === 0 ? "bg-[#5DA9FF]" : index === 1 ? "bg-[#A874FF]" : "bg-[#FFBC5E]"}`} />
                  </div>
                  <div>
                    <p className="text-[clamp(16px,2vw,22px)] font-medium tracking-[-.035em] text-[#F7F3EA]">{item.title}</p>
                    <p className="mt-2 text-[10px] leading-[1.6] text-[#AAB7CA] sm:text-[11px]">{item.detail}</p>
                  </div>
                  <div className="h-px w-full bg-white/10" />
                </motion.div>
              ))}
            </div>
            <motion.div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap border border-[#E8C97A]/30 bg-[#091329] px-5 py-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#E8C97A]"
              animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              Human intent at the centre
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8C97A]/40 to-transparent" />
      </section>

      {/* Why the company exists */}
      <section id="why-we-exist" className="scroll-mt-24 bg-[#F6F4EF] px-6 py-24 md:px-14 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#967B48]">Why we exist</p>
            <h2 className="mt-5 max-w-[470px] text-[clamp(34px,4.5vw,56px)] font-medium leading-[1.08] tracking-[-.05em]">Progress should give people more say in what comes next.</h2>
          </Reveal>
          <Reveal delay={.1} className="border-l border-[#D2CCBF] pl-7 md:pl-12">
            <p className="max-w-[760px] text-[clamp(22px,2.7vw,34px)] leading-[1.4] tracking-[-.03em] text-[#27344A]">
              Technology is most valuable when it helps people understand more, make better-informed choices, and turn their intentions into meaningful action.
            </p>
            <p className="mt-7 max-w-[650px] text-[15px] leading-[1.9] text-[#697282]">
              That belief shapes the problems we pay attention to, the products we pursue, and the way we think about the role of intelligent systems in everyday life.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-10 bg-[#B99751]" />
              <span className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#967B48]">Our guiding principle</span>
            </div>
            <p className="mt-4 text-[17px] font-medium text-[#101A30]">Technology should empower humanity, not diminish human agency.</p>
          </Reveal>
        </div>
      </section>

      {/* What guides decisions */}
      <section className="bg-[#F4F5F7] px-6 py-24 md:px-14 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <Reveal>
              <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#967B48]">What guides our work</p>
              <h2 className="mt-5 max-w-[620px] text-[clamp(38px,5vw,62px)] font-medium leading-[1.04] tracking-[-.055em]">A clear point of view. A practical standard.</h2>
            </Reveal>
            <Reveal delay={.08} className="max-w-[330px] text-[14px] leading-[1.8] text-[#687080]">
              These principles help us evaluate what is worth building—and what technology should never take away.
            </Reveal>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: .2 }}
                  transition={{ duration: .6, delay: index * .08 }}
                  className={`group brand-hover-card flex min-h-[320px] flex-col p-7 md:p-9 ${index === 0 ? "border-[#D8F2FF] bg-[#D8F2FF]/45" : index === 1 ? "border-[#D7B6FF] bg-[#D7B6FF]/25" : "border-[#FFBC5E]/45 bg-[#FFBC5E]/10"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[.25em] text-[#967B48]">{item.number} / 03</span>
                    <Icon size={22} strokeWidth={1.3} className="text-[#967B48] transition-transform duration-500 group-hover:rotate-6 group-hover:text-[#967B48]" />
                  </div>
                  <div className="mt-auto">
                    <h3 className="text-[26px] font-medium tracking-[-.04em] text-[#101A30] transition-colors group-hover:text-[#101A30]">{item.title}</h3>
                    <p className="mt-4 max-w-[300px] text-[14px] leading-[1.8] text-[#737987] transition-colors group-hover:text-[#737987]">{item.detail}</p>
                  </div>
                  <div className="mt-8 h-px w-10 bg-[#B99751] transition-all duration-300 group-hover:w-14" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* The present, not a promise about unreleased products */}
      <section className="bg-[#F6F4EF] px-6 py-24 md:px-14 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#967B48]">What we're building</p>
            <h2 className="mt-5 max-w-[580px] text-[clamp(38px,5vw,62px)] font-medium leading-[1.04] tracking-[-.055em]">Ideas matter when they become useful in the real world.</h2>
            <p className="mt-6 max-w-[510px] text-[15px] leading-[1.9] text-[#697282]">
              Our work is guided by a simple ambition: turn thoughtful technology into products that help people move forward with greater clarity and control.
            </p>
          </Reveal>
          <Reveal delay={.1} className="relative overflow-hidden rounded-[4px] bg-[#091329] p-8 text-[#F7F3EA] sm:p-10 lg:p-12">
            <div className="absolute -right-16 -top-20 h-[300px] w-[300px] rounded-full border border-[#5DA9FF]/30" />
            <div className="absolute -right-3 -top-8 h-[210px] w-[210px] rounded-full border border-white/10" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <img src="/assets/echonote-icon.png" alt="EchoNote" width="40" height="40" className="h-10 w-10 rounded-xl bg-white/95 p-1.5 object-contain" />
                <span className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#8ED8FF]">Our active product</span>
              </div>
              <h3 className="mt-9 text-[clamp(34px,4vw,48px)] font-medium tracking-[-.05em]">EchoNote</h3>
              <p className="mt-4 max-w-[470px] text-[15px] leading-[1.85] text-[#B9C2D3]">
                A project and work management platform designed to help teams organise projects, coordinate responsibilities, and maintain a clearer view of execution.
              </p>
              <Link to="/products" onClick={() => window.scrollTo(0, 0)} className="group mt-9 inline-flex items-center gap-3 border-b border-[#E8C97A]/55 pb-3 text-[13px] font-semibold text-white transition-colors hover:text-[#E8C97A]">
                Discover EchoNote <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Close with the company mission, not a generic sales pitch */}
      <section className="relative overflow-hidden bg-[#091329] px-6 py-24 text-[#F7F3EA] md:px-14 lg:px-20 lg:py-32">
        <div className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 -top-20 h-[360px] w-[360px] rounded-full border border-[#E8C97A]/20" />
        <div className="relative mx-auto max-w-[1280px]">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#E8C97A]">The work ahead</p>
            <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
              <h2 className="max-w-[780px] text-[clamp(40px,6vw,76px)] font-medium leading-[1.02] tracking-[-.06em]">Build technology that moves humanity forward.</h2>
              <div>
                <p className="max-w-[440px] text-[15px] leading-[1.9] text-[#B9C2D3]">We believe meaningful advancement begins by keeping people—not technology—at the centre of the decisions we make.</p>
                <Link to="/contact" onClick={() => window.scrollTo(0, 0)} className="group mt-8 inline-flex items-center gap-4 border-b border-[#E8C97A]/50 pb-3 text-[13px] font-semibold text-white transition-colors hover:text-[#E8C97A]">
                  Start a conversation <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default ExplorePage;
