import React from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowUpRight,Mail,Briefcase,Globe,MessageSquare} from 'lucide-react';
const ContactSection:React.FC=()=>{
 const reduce=useReducedMotion();
 const email=import.meta.env.VITE_CONTACT_EMAIL||'riya@echotechai.in';
 const options=[{title:'General enquiries',copy:'Questions about EchoTech, our work, or what we are exploring.',subject:'General enquiry',icon:MessageSquare},{title:'Product conversations',copy:'Discuss EchoNote, product fit, or potential ways to work together.',subject:'Product conversation',icon:Briefcase},{title:'Partnerships',copy:'Explore a thoughtful collaboration, integration, or shared opportunity.',subject:'Partnership enquiry',icon:Globe}];
 return <main className="relative min-h-screen w-full overflow-hidden bg-[#FCFCFD] px-6 pb-24 pt-32 text-[#17243A] sm:px-10 lg:px-16 lg:pb-32 lg:pt-40">
  <div className="pointer-events-none absolute -right-32 -top-32 h-[680px] w-[680px] rounded-full border border-[#D7B6FF]/35"/><div className="pointer-events-none absolute right-[5%] top-10 h-[460px] w-[460px] rounded-full border border-[#FFA7C9]/35"/><div className="pointer-events-none absolute right-[15%] top-28 h-64 w-64 rounded-full bg-[#F4F5F7] blur-[90px]"/>
  <div className="relative mx-auto max-w-[1280px]">
   <div className="grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
    <motion.div initial={reduce?false:{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
     <p className="text-[10px] font-bold uppercase tracking-[.3em] brand-spectrum-text">Contact / Start a conversation</p>
     <h1 className="mt-7 max-w-[760px] text-balance text-[clamp(48px,7.5vw,96px)] font-semibold leading-[.96] tracking-[-.07em]">Good things begin with a <span className="brand-spectrum-text">conversation.</span></h1>
     <p className="mt-8 max-w-[520px] text-[16px] leading-[1.85] text-[#6C7B8E] sm:text-[18px]">Have a question, a product conversation, or an idea worth exploring? Tell us what you have in mind.</p>
    </motion.div>
    <motion.a initial={reduce?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.12}} href={`mailto:${email}`} className="group flex min-h-[220px] flex-col justify-between rounded-[28px] bg-[#17243A] p-8 text-white transition-colors hover:bg-[#29203E] sm:p-10">
     <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#FFB86B]">Write to us</span><span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#8ED8FF] transition-all group-hover:translate-x-1 group-hover:-translate-y-1"><ArrowUpRight size={20}/></span></div>
     <div><Mail size={22} className="mb-4 text-[#8ED8FF]"/><span className="break-all text-[clamp(20px,2.4vw,29px)] font-medium tracking-[-.03em]">{email}</span></div>
    </motion.a>
   </div>
   <div className="mt-24 border-t border-[#E8EBF0] pt-8"><div className="mb-8 flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#3E82FF]">What would you like to discuss?</p><span className="text-[10px] uppercase tracking-[.16em] text-[#9AA8B8]">Choose a starting point</span></div>
    <div className="grid gap-4 md:grid-cols-3">{options.map(({title,copy,subject,icon:Icon},i)=><motion.a key={title} href={`mailto:${email}?subject=${encodeURIComponent(subject)}`} initial={reduce?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.5,delay:i*.06}} className="group flex min-h-[230px] flex-col rounded-[24px] border border-[#E3EAF1] bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#D7B6FF] hover:shadow-[0_18px_50px_rgba(217,75,198,.08)]"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4F5F7] text-[#3E82FF]"><Icon size={19}/></span><ArrowUpRight size={18} className="text-[#A6B1BF] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#3E82FF]"/></div><div className="mt-auto"><h2 className="text-[20px] font-semibold tracking-[-.035em]">{title}</h2><p className="mt-3 text-[14px] leading-[1.75] text-[#718096]">{copy}</p></div></motion.a>)}</div>
   </div>
   <p className="mt-12 text-[12px] leading-relaxed text-[#9AA5B3]">We review enquiries and respond where there is a relevant next step. Please avoid including confidential or sensitive information in an initial email.</p>
  </div>
 </main>;
};
export {ContactSection};