import React,{useRef} from 'react';
import {motion,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {trackEvent} from '@/utils/analytics';

export const FutureVisionSection:React.FC=()=>{
 const ref=useRef<HTMLElement>(null),reduce=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const a=useTransform(scrollYProgress,[0,.18,.34],[0,1,0]);
 const b=useTransform(scrollYProgress,[.28,.45,.62],[0,1,0]);
 const c=useTransform(scrollYProgress,[.56,.73,.9],[0,1,1]);
 const y1=useTransform(scrollYProgress,[0,.18,.34],[24,0,-16]);
 const y2=useTransform(scrollYProgress,[.28,.45,.62],[24,0,-16]);
 const y3=useTransform(scrollYProgress,[.56,.73],[24,0]);
 const ring=useTransform(scrollYProgress,[0,.8],[.55,1.25]);
 const coreScale=useTransform(scrollYProgress,[0,.8],[.5,1.4]);
 const glow=useTransform(scrollYProgress,[0,.35,.8,1],[.12,.25,.6,.48]);
 const beam=useTransform(scrollYProgress,[.08,.78],['8%','100%']);
 return <section ref={ref} id="vision" aria-labelledby="vision-heading" className="relative w-full overflow-clip bg-[#F4F5F7] text-[#17243A]">
  <div className={reduce?'relative py-24 md:py-32':'relative h-[260vh]'}>
   <div className={reduce?'relative':'sticky top-0 h-screen min-h-[680px] overflow-hidden'}>
    <div className="pointer-events-none absolute inset-0" aria-hidden="true"><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(142,216,255,.42),transparent_52%)]"/><div className="absolute inset-0 opacity-[.35] [background-image:linear-gradient(rgba(62,130,255,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(62,130,255,.055)_1px,transparent_1px)] [background-size:72px_72px]"/></div>
    {!reduce&&<div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
     <motion.div style={{scale:ring,opacity:glow}} className="absolute left-[72%] top-1/2 h-[min(72vh,700px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#5DA9FF]/40"/>
     <motion.div style={{scale:ring,opacity:glow}} className="absolute left-[72%] top-1/2 h-[min(52vh,500px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3E82FF]/25"/>
     <motion.div style={{scale:coreScale,opacity:glow}} className="absolute left-[72%] top-1/2 h-[min(30vh,280px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8ED8FF]/50 blur-[75px]"/>
     <div className="absolute left-[49%] top-1/2 h-px w-[42%] bg-gradient-to-r from-transparent via-[#5DA9FF]/30 to-transparent"/><motion.div style={{width:beam}} className="absolute left-[49%] top-1/2 h-[2px] bg-gradient-to-r from-[#8ED8FF] via-[#5DA9FF] to-transparent"/>
     <div className="absolute left-[72%] top-1/2 h-[min(34vh,330px)] w-[min(34vh,330px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80"/>
     <div className="absolute left-[72%] top-1/2 h-[min(18vh,170px)] w-[min(18vh,170px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3E82FF]/35 bg-white/35 backdrop-blur-sm"/>
     {[{left:'63%',top:'31%'},{left:'84%',top:'28%'},{left:'88%',top:'60%'},{left:'61%',top:'70%'},{left:'74%',top:'16%'},{left:'78%',top:'83%'}].map((point,i)=><motion.span key={i} style={{left:point.left,top:point.top,opacity:glow,scale:ring}} className="absolute h-2 w-2 rounded-full bg-[#3E82FF] shadow-[0_0_18px_rgba(62,130,255,.45)]" initial={false} animate={{x:[0,i%2?10:-10,0],y:[0,i%2?-8:8,0]}} transition={{duration:5+i,repeat:Infinity,ease:'easeInOut'}} />)}
    </div>}
    <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1440px] items-center px-6 py-20 md:px-14 lg:px-20">
     {reduce?<div className="grid w-full gap-12 lg:grid-cols-2"><div><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#3E82FF]">The future we choose</p><h2 id="vision-heading" className="mt-7 text-[clamp(42px,6vw,76px)] font-semibold leading-[1.02] tracking-[-.06em]">A future shaped around <span className="text-[#3E82FF]">human possibility.</span></h2></div><p className="self-end text-[clamp(24px,3vw,38px)] leading-[1.3] tracking-[-.035em] text-[#53647B]">Technology should empower humanity with greater control, limitless possibilities, and meaningful advancement.</p></div>
     :<div className="relative w-full max-w-[650px] min-h-[480px]">
      <motion.div style={{opacity:a,y:y1}} className="absolute inset-0 flex flex-col justify-center"><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#3E82FF]">Our vision / 01</p><h2 id="vision-heading" className="mt-7 max-w-[650px] text-balance text-[clamp(44px,6.4vw,82px)] font-semibold leading-[.98] tracking-[-.065em]">The future is not something we watch unfold.</h2><p className="mt-8 max-w-[430px] text-[16px] leading-[1.85] text-[#65758A]">It is something we shape — through the choices we make and the possibilities we create.</p></motion.div>
      <motion.div style={{opacity:b,y:y2}} className="absolute inset-0 flex flex-col justify-center"><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#3E82FF]">The conviction / 02</p><h3 className="mt-7 max-w-[650px] text-balance text-[clamp(42px,6vw,76px)] font-semibold leading-[1.02] tracking-[-.06em]">Progress should expand <span className="text-[#3E82FF]">human agency.</span></h3><p className="mt-8 max-w-[430px] text-[16px] leading-[1.85] text-[#65758A]">More understanding. More meaningful choice. More ability to shape what comes next.</p></motion.div>
      <motion.div style={{opacity:c,y:y3}} className="absolute inset-0 flex flex-col justify-center"><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#3E82FF]">The future we choose / 03</p><h3 className="mt-7 max-w-[700px] text-balance text-[clamp(38px,5.3vw,68px)] font-semibold leading-[1.06] tracking-[-.055em]">Greater control.<br/><span className="text-[#3E82FF]">Limitless possibilities.</span><br/>Meaningful advancement.</h3><p className="mt-8 max-w-[500px] text-[16px] leading-[1.85] text-[#53647B]">To create a future where technology empowers humanity — never diminishing human agency.</p><ConnectLink/></motion.div>
     </div>}
    </div>
    {!reduce&&<div className="absolute bottom-7 left-6 z-20 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.25em] text-[#8795A7] md:left-14 lg:left-20"><span>EchoTech</span><span className="h-px w-8 bg-[#5DA9FF]"/><span>Human-centred by design</span></div>}
   </div>
  </div>
 </section>;
};
const ConnectLink:React.FC=()=> <Link to="/contact" onClick={()=>{trackEvent('cta_click',{cta:'connect_future_vision',destination:'/contact'});window.scrollTo(0,0);}} className="group mt-9 inline-flex h-12 items-center gap-4 border-b border-[#3E82FF]/50 text-[13px] font-semibold text-[#17243A] transition-colors hover:text-[#3E82FF]">Connect with EchoTech<span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#3E82FF]/45 transition-all group-hover:translate-x-1 group-hover:bg-[#3E82FF] group-hover:text-white"><ArrowRight size={14}/></span></Link>;