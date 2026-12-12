import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  AudioLines,
  Check,
  CheckCircle2,
  Circle,
  FileText,
  ListTodo,
  MessageSquare,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { trackEvent } from '@/utils/analytics';

const waveform = [12, 20, 30, 17, 38, 25, 46, 18, 34, 48, 24, 40, 16, 29, 44, 21, 35, 14, 27, 39, 19, 32, 12, 24, 36, 18, 29, 42, 20, 31, 14, 25, 37, 17, 28, 40, 21, 33, 15, 26];

export const EchoNoteSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="echonote"
      className="relative isolate flex min-h-[760px] w-full items-center overflow-hidden bg-[#fbfcff] py-20 sm:min-h-[820px] lg:min-h-screen lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 top-[-12rem] h-[680px] w-[680px] rounded-full bg-[#dceaff]/65 blur-[100px]" />
        <div className="absolute -bottom-72 left-[28%] h-[600px] w-[900px] rounded-full bg-[#edf4ff] blur-[100px]" />
        <div className="absolute right-[12%] top-[15%] h-[500px] w-[500px] rounded-full border border-[#dce8fa]/70" />
      </div>

      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:px-16 xl:px-20">
        <div className="relative z-10 mx-auto flex w-full max-w-[560px] flex-col items-start lg:mx-0">
          <div className="mb-10 flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#397cff]">Our product</span>
            <span className="h-px w-10 bg-[#a9c7ff]" />
            <span className="rounded-full border border-emerald-300 bg-emerald-50/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-700">
              Active product
            </span>
          </div>

          <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-[22px] border border-[#d9eaff] bg-gradient-to-br from-white to-[#dff1ff] shadow-[0_12px_30px_rgba(62,133,220,0.14)]">
            <img src="/assets/echonote-icon.png" alt="EchoNote" width="40" height="40" loading="eager" className="h-10 w-10 object-contain" />
          </div>

          <h1 className="text-[clamp(3.5rem,6.2vw,6rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-[#101a31]">
            EchoNote
          </h1>
          <p className="mt-7 max-w-[500px] text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.45] tracking-[-0.025em] text-[#61708a]">
            From <span className="font-serif italic text-[#263f69]">voice</span> to actionable intelligence.
          </p>
          <p className="mt-5 max-w-[460px] text-[15px] leading-[1.8] text-[#758198] sm:text-[16px]">
            Bring projects, people, and decisions into one connected workspace.
          </p>

          <a
            href="https://echonote-25.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('outbound_product_click', { product: 'echonote', source: 'products_page' })}
            className="group mt-10 inline-flex h-[58px] items-center justify-center gap-4 rounded-full bg-[#142f66] px-9 text-[14px] font-semibold text-white shadow-[0_14px_30px_rgba(20,47,102,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#20488f] hover:shadow-[0_18px_36px_rgba(20,47,102,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#397cff] focus-visible:ring-offset-4"
          >
            Open EchoNote
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="relative mx-auto flex h-[470px] w-full max-w-[780px] items-center justify-center sm:h-[560px] lg:h-[650px]">
          <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-[#d9eaff]/70 blur-[85px]" />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[690px] overflow-hidden rounded-[26px] border border-white/90 bg-white/85 shadow-[0_35px_90px_rgba(39,76,130,0.19)] backdrop-blur-xl sm:rounded-[34px]"
          >
            <div className="flex h-[62px] items-center justify-between border-b border-[#e9eef7] px-5 sm:h-[74px] sm:px-7">
              <div className="flex items-center gap-3">
                <img src="/assets/echonote-icon.png" alt="" className="h-7 w-7 object-contain" />
                <span className="text-[14px] font-bold tracking-[-0.02em] text-[#1a2945]">EchoNote</span>
                <span className="hidden rounded-full bg-[#eef4ff] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#477ee0] sm:inline-flex">Workspace</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#dceaff] text-[9px] font-bold text-[#315d9e]">A</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#f7e9d9] text-[9px] font-bold text-[#9a6840]">M</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#e5e1ff] text-[9px] font-bold text-[#6558a8]">R</span>
                </div>
                <span className="ml-1 hidden text-[10px] font-medium text-[#8290a7] sm:inline">Team space</span>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-4 sm:gap-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#8a98ad]">Project overview</p>
                  <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.035em] text-[#1a2945] sm:text-[20px]">Product launch</h3>
                </div>
                <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[9px] font-semibold text-emerald-700">On track</span>
              </div>

              <div className="rounded-2xl border border-[#e8eef8] bg-[#fbfcff] p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e9f1ff] text-[#397cff]"><AudioLines size={16} /></span>
                    <div>
                      <p className="text-[11px] font-semibold text-[#263752]">Team sync · Meeting notes</p>
                      <p className="mt-0.5 text-[9px] text-[#94a0b3]">Audio context connected to this project</p>
                    </div>
                  </div>
                  <span className="hidden text-[9px] font-medium text-[#9aa6b8] sm:block">04:28</span>
                </div>
                <div className="flex h-12 items-center gap-[3px] overflow-hidden">
                  {waveform.map((height, index) => (
                    <motion.span
                      key={index}
                      className="min-w-[2px] flex-1 rounded-full bg-[#6b9cff]"
                      initial={false}
                      animate={reduceMotion ? { height: Math.max(7, height * 0.65) } : { height: [Math.max(7, height * 0.35), Math.max(9, height), Math.max(7, height * 0.5)] }}
                      transition={reduceMotion ? undefined : { duration: 1.15 + (index % 5) * 0.12, repeat: Infinity, ease: 'easeInOut', delay: index * 0.018 }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[9px] text-[#9aa6b8]">Meeting context</span>
                  <span className="flex items-center gap-1.5 text-[9px] font-semibold text-[#397cff]"><span className="h-1.5 w-1.5 rounded-full bg-[#397cff]" /> Connected</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-[#e8eef8] bg-white p-3.5 sm:p-4">
                  <div className="mb-3 flex items-center gap-2 text-[#477ee0]"><ListTodo size={15} /><span className="text-[9px] font-bold uppercase tracking-wider">Next actions</span></div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-500" />
                    <p className="text-[10px] font-semibold leading-[1.5] text-[#33435f]">Finalize launch checklist</p>
                  </div>
                  <div className="mt-2.5 flex items-start gap-2">
                    <Circle size={13} className="mt-0.5 shrink-0 text-[#a9b7cc]" />
                    <p className="text-[10px] leading-[1.5] text-[#77859b]">Review project timeline</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#dceaff] bg-[#f1f6ff] p-3.5 sm:p-4">
                  <div className="mb-3 flex items-center gap-2 text-[#477ee0]"><Sparkles size={15} /><span className="text-[9px] font-bold uppercase tracking-wider">Project insight</span></div>
                  <p className="text-[10px] font-semibold leading-[1.55] text-[#33435f]">Two decisions are ready for team review.</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                    <motion.div className="h-full rounded-full bg-[#6b9cff]" initial={{ width: '15%' }} whileInView={{ width: '72%' }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.5 }} />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e8eef8] bg-white px-4 py-3.5 sm:px-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8795aa]">Project activity</span>
                  <span className="text-[9px] text-[#a0aabd]">Recent updates</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#edf3ff] text-[#477ee0]"><MessageSquare size={14} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10px] font-semibold text-[#34445f]">Design review notes added</p>
                    <p className="mt-0.5 text-[9px] text-[#9aa6b8]">Shared with the project team</p>
                  </div>
                  <Check size={15} className="text-emerald-500" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 22, y: 8 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={reduceMotion ? { duration: 0.5, delay: 0.35 } : { opacity: { duration: 0.6, delay: 0.35 }, x: { duration: 0.6, delay: 0.35 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute -right-1 top-[13%] z-20 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-3.5 shadow-[0_18px_40px_rgba(35,68,120,0.16)] backdrop-blur sm:flex lg:-right-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f2ff] text-[#397cff]"><FileText size={18} /></span>
            <span><strong className="block text-[11px] text-[#263752]">Decision captured</strong><small className="mt-0.5 block text-[9px] text-[#8a98ad]">Added to project context</small></span>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -16, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={reduceMotion ? { duration: 0.5, delay: 0.5 } : { opacity: { duration: 0.6, delay: 0.5 }, x: { duration: 0.6, delay: 0.5 }, y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute -left-1 bottom-[12%] z-20 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-3.5 shadow-[0_18px_40px_rgba(35,68,120,0.14)] backdrop-blur sm:flex lg:-left-5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf8f2] text-emerald-600"><Users size={18} /></span>
            <span><strong className="block text-[11px] text-[#263752]">Team aligned</strong><small className="mt-0.5 block text-[9px] text-[#8a98ad]">Work stays connected</small></span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
