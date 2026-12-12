import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, BookOpen, FlaskConical, ClipboardCheck, GitBranch, Lightbulb, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/common/SEO';

const stages = [
 {n:'01',title:'Question',sub:'Begin with the human problem',copy:'Understand the context, the people affected, and what a meaningful outcome would look like.',icon:Search},
 {n:'02',title:'Research',sub:'Learn before assuming',copy:'Review existing knowledge, competing approaches, constraints, and credible evidence.',icon:BookOpen},
 {n:'03',title:'Experiment',sub:'Make ideas testable',copy:'Explore methods and prototypes that help distinguish promising ideas from weak assumptions.',icon:FlaskConical},
 {n:'04',title:'Evaluate',sub:'Let evidence do its job',copy:'Consider findings, limitations, feasibility, and risks before making commitments.',icon:ClipboardCheck},
 {n:'05',title:'Decide',sub:'Choose what deserves to exist',copy:'Assess whether a solution creates enough value for people to justify becoming a product.',icon:GitBranch},
 {n:'06',title:'Learn',sub:'Improve through real use',copy:'Where a product moves forward, feedback and observed outcomes inform what happens next.',icon:Lightbulb},
];

const HowItWorksPage: React.FC = () => {
 const reduce=useReducedMotion();
 useEffect(()=>{window.scrollTo(0,0);},[]);
 return <main className="min-h-screen overflow-hidden bg-[#FCFCFD] text-[#17243A]">
  <SEO title="Our Approach — EchoTech" description="How EchoTech moves from human questions to research, product decisions, and learning."/>
  <section className="relative overflow-hidden bg-[#F4F5F7] px-6 pb-20 pt-32 sm:px-10 lg:px-16 lg:pb-28 lg:pt-40">
   <div className="absolute -right-28 -top-32 h-[620px] w-[620px] rounded-full border border-[#5DA9FF]/25"/><div className="absolute -right-8 top-[-70px] h-[470px] w-[470px] rounded-full border border-[#D7B6FF]/60"/><div className="absolute right-[10%] top-[15%] h-72 w-72 rounded-full bg-[#8ED8FF]/30 blur-[80px]"/>
   <div className="relative mx-auto max-w-[1280px]">
    <p className="text-[10px] font-bold uppercase tracking-[.3em] brand-spectrum-text">Our approach / 01</p>
    <h1 className="mt-7 max-w-[950px] text-balance text-[clamp(44px,7vw,92px)] font-semibold leading-[.98] tracking-[-.065em]">Curiosity first.<br/><span className="text-[#3E82FF]">Evidence always.</span></h1>
    <div className="mt-10 flex max-w-[620px] items-start gap-5"><span className="mt-3 h-px w-12 shrink-0 bg-gradient-to-r from-[#168BFF] via-[#765BFF] to-[#FF934D]"/><p className="text-[16px] leading-[1.85] text-[#53647B] sm:text-[18px]">We move from questions to evidence, from evidence to product decisions, and from real use to continuous learning.</p></div>
    <div className="mt-14 flex flex-wrap gap-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#52657D]"><span className="rounded-full border border-[#B8D9F2] bg-white/70 px-4 py-2">Human context</span><span className="rounded-full border border-[#B8D9F2] bg-white/70 px-4 py-2">Research-led</span><span className="rounded-full border border-[#B8D9F2] bg-white/70 px-4 py-2">Outcome-aware</span></div>
   </div>
  </section>
  <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
   <div className="mx-auto max-w-[1280px]">
    <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#3E82FF]">A connected discipline</p><h2 className="mt-4 text-[clamp(34px,4.5vw,58px)] font-semibold tracking-[-.055em]">From question to learning.</h2></div><span className="text-[11px] uppercase tracking-[.18em] text-[#9AA8B9]">Six stages / one evolving loop</span></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
     {stages.map(({n,title,sub,copy,icon:Icon},i)=><motion.article key={n} initial={reduce?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.5,delay:i*.05}} className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-[26px] border border-[#E3EAF1] bg-white p-7 shadow-[0_10px_40px_rgba(28,61,96,.035)] transition-all duration-500 hover:-translate-y-1 hover:border-[#8ED8FF] hover:shadow-[0_20px_55px_rgba(62,130,255,.10)]">
      <div className="flex items-center justify-between"><span className="text-[11px] font-semibold tracking-[.2em] text-[#8FA1B5]">{n} / 06</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F5F7] text-[#3E82FF] transition-colors group-hover:bg-[#3E82FF] group-hover:text-white"><Icon size={20}/></span></div>
      <div className="mt-auto"><p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#3E82FF]">{sub}</p><h3 className="text-[26px] font-semibold tracking-[-.04em]">{title}</h3><p className="mt-3 max-w-[330px] text-[14px] leading-[1.8] text-[#6C7B8E]">{copy}</p></div>
      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#168BFF] via-[#D94BC6] to-[#FFB443] transition-all duration-500 group-hover:w-full"/>
     </motion.article>)}
    </div>
    <p className="mt-8 max-w-[800px] text-[12px] leading-relaxed text-[#8996A7]">This describes EchoTech's intended research and development discipline. The stages and depth of work vary by product and opportunity; it is not a claim that every idea follows a fixed process.</p>
   </div>
  </section>
  <section className="bg-[#E8EBF0] px-6 py-20 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 md:flex-row md:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#3E82FF]">The standard</p><h2 className="mt-4 max-w-[700px] text-[clamp(28px,4vw,48px)] font-semibold leading-[1.12] tracking-[-.045em]">The next step should be earned by the evidence.</h2></div><Link to="/engineering" className="inline-flex items-center gap-3 text-[13px] font-semibold text-[#245DB5]">Explore research <ArrowUpRight size={17}/></Link></div></section>
 </main>;
};
export default HowItWorksPage;