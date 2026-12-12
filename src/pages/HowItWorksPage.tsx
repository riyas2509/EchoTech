import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { Search, BookOpen, FlaskConical, ClipboardCheck, GitBranch, Lightbulb, ArrowDown } from 'lucide-react';

const steps = [
  {number:'01',title:'Start with a real question',description:'Identify a human problem, research question, or opportunity worth understanding.',detail:'Understand the context before deciding what to build.',icon:Search},
  {number:'02',title:'Understand what is already known',description:'Review existing knowledge, competing approaches, constraints, and credible evidence.',detail:'Avoid reinventing solutions or mistaking assumptions for facts.',icon:BookOpen},
  {number:'03',title:'Investigate and experiment',description:'Choose suitable methods, test ideas, and learn through focused research or prototypes.',detail:'Let evidence shape the next step.',icon:FlaskConical},
  {number:'04',title:'Evaluate what the evidence says',description:'Interpret findings, limitations, feasibility, and risks before making commitments.',detail:'Be clear about what is validated — and what is not.',icon:ClipboardCheck},
  {number:'05',title:'Decide whether to build',description:'Assess product potential, strategic fit, and the value a solution could create for people.',detail:'Not every idea needs to become a product.',icon:GitBranch},
  {number:'06',title:'Learn from real use',description:'Where a product moves forward, use feedback and observed outcomes to guide improvement.',detail:'Treat development as an ongoing learning process.',icon:Lightbulb}
];

const HowItWorksPage: React.FC = () => {
 const reduceMotion=useReducedMotion();
 useEffect(()=>{window.scrollTo(0,0);},[]);
 return (
  <main className="min-h-screen w-full overflow-hidden bg-[#F6F4EF] text-[#101A31]">
   <SEO title="Our Approach — How EchoTech Works" description="Explore EchoTech's research-led approach to understanding human problems, evaluating evidence, developing products, and learning from real use."/>
   <section className="relative overflow-hidden bg-[#080F24] px-6 pb-24 pt-32 text-white sm:px-10 lg:px-16 lg:pb-32 lg:pt-40">
    <div aria-hidden="true" className="absolute inset-0 opacity-[.12] [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:72px_72px]"/>
    <div className="relative mx-auto max-w-[1240px]">
     <p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#E8C97A]">Our approach</p>
     <h1 className="mt-7 max-w-[920px] text-balance text-[clamp(42px,7vw,88px)] font-medium leading-[1.02] tracking-[-.06em]">Research before development. <span className="font-serif italic text-[#E8C97A]">People before process.</span></h1>
     <div className="mt-10 flex max-w-[680px] items-start gap-5"><span className="mt-3 h-px w-12 shrink-0 bg-[#E8C97A]"/><p className="text-[16px] leading-[1.85] text-[#B9C2D3] sm:text-[18px]">We move from questions to evidence, from evidence to product decisions, and from real use to continuous learning. The process is a discipline for making better decisions — not a promise that every idea follows a fixed path.</p></div>
    </div>
   </section>
   <section className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
    <div className="mx-auto max-w-[1240px]">
     <div className="mb-16 flex items-end justify-between gap-8"><div><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#9B7A3D]">From question to learning</p><h2 className="mt-4 text-[clamp(32px,4vw,52px)] font-medium tracking-[-.05em]">A considered path forward.</h2></div><span className="hidden text-[11px] uppercase tracking-[.18em] text-[#9AA2AF] sm:block">Six connected stages</span></div>
     <div className="relative">
      <div aria-hidden="true" className="absolute bottom-10 left-[25px] top-10 hidden w-px bg-[#D9D5CC] sm:block"/>
      <div className="space-y-3">
       {steps.map(({number,title,description,detail,icon:Icon},index)=>(
        <motion.article key={number} initial={reduceMotion?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.5,delay:index*.04}} className="group relative grid gap-5 rounded-[22px] border border-[#E4E0D8] bg-white/70 p-6 transition-colors hover:bg-white sm:grid-cols-[52px_1fr_1fr] sm:items-center sm:gap-8 sm:p-8">
         <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#D9D5CC] bg-[#F6F4EF] text-[#9B7A3D]"><Icon size={19}/></div>
         <div><p className="text-[10px] font-bold tracking-[.2em] text-[#A1A8B4]">{number} / 06</p><h3 className="mt-2 text-[21px] font-semibold tracking-[-.03em] sm:text-[24px]">{title}</h3></div>
         <div><p className="text-[14px] leading-[1.75] text-[#68748A]">{description}</p><p className="mt-3 text-[11px] font-semibold uppercase tracking-[.12em] text-[#9B7A3D]">{detail}</p></div>
        </motion.article>
       ))}
      </div>
     </div>
     <p className="mt-8 text-[12px] leading-relaxed text-[#9299A5]">This describes EchoTech's intended research and development discipline. The stages and depth of work vary by product and opportunity.</p>
    </div>
   </section>
   <section className="bg-[#EAE6DD] px-6 py-20 sm:px-10 lg:px-16">
    <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 sm:flex-row sm:items-center"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#9B7A3D]">The principle</p><h2 className="mt-4 max-w-[680px] text-[clamp(28px,4vw,46px)] font-medium leading-[1.15] tracking-[-.04em]">The right next step is the one the evidence supports.</h2></div><ArrowDown className="hidden text-[#9B7A3D] sm:block" size={30}/></div>
   </section>
  </main>
 );
};
export default HowItWorksPage;
