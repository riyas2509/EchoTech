import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageSquare, Clock, FileText } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';

export const EchoNoteSection: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 flex items-center bg-white relative overflow-hidden" id="echonote">

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 xl:px-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Left: Product Narrative */}
        <div className="flex flex-col items-start z-10 max-w-[560px]">

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-[12px] font-bold text-ocean-blue uppercase tracking-widest">Project & Work Management</span>
            <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-wider border border-emerald-200">
              Live Product
            </span>
          </div>

          <div className="w-14 h-14 rounded-2xl bg-ice-blue border border-sky-blue/30 flex items-center justify-center shadow-sm mb-6">
            <img src="/assets/echonote-icon.png" alt="EchoNote Logo" loading="lazy" width="32" height="32" className="h-8 w-8 object-contain" />
          </div>

          <h2 className="text-[clamp(36px,4vw,56px)] font-bold text-slate-900 leading-[1.1] tracking-tight mb-6">
            EchoNote
          </h2>

          <p className="text-[18px] md:text-[20px] text-slate-500 font-medium leading-[1.6] mb-10">
            Plan projects, coordinate teams, manage tasks and dependencies, and track progress in one workspace. EchoNote is a project management platform; meeting intelligence can support project workflows by surfacing decisions, action items, and blockers.
          </p>

          <a
            href="https://echonote-25.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('outbound_product_click', { product: 'echonote', source: 'echonote_section' })}
            className="group inline-flex w-fit items-center justify-center gap-2 px-8 h-[56px] rounded-full bg-ocean-blue text-white text-[15px] font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-[1px] outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
          >
            Launch EchoNote (Live App)
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right: Massive UI Visualization (Ice Blue Theme) */}
        <div className="relative w-full h-[390px] sm:h-[500px] lg:h-[600px] flex items-center justify-center mt-8 lg:mt-0">

          <div className="absolute inset-0 bg-ice-blue/40 rounded-full blur-[100px] z-0" />

          {/* Main App UI Mockup */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-[650px] bg-white rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-mist-gray shadow-2xl overflow-hidden z-10 flex flex-col"
          >
            {/* Header */}
            <div className="h-14 sm:h-16 lg:h-20 border-b border-mist-gray flex items-center px-4 sm:px-6 lg:px-8 justify-between bg-cloud-gray/50">
               <div className="flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full bg-emerald-500" />
                 <span className="text-[14px] font-bold text-slate-700">Product launch project</span>
               </div>
               <span className="text-[14px] font-bold text-slate-400">Sprint 04</span>
            </div>

            {/* Content Area */}
            <div className="p-4 sm:p-6 lg:p-8 flex flex-col gap-4 sm:gap-6 lg:gap-8 bg-white/50 backdrop-blur-md min-h-[300px] sm:min-h-[360px] lg:h-[450px]">

              {/* Illustrative project timeline */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Project milestones</span>
                  <span className="text-[10px] font-semibold text-slate-400">Illustrative view</span>
                </div>
                {[
                  { label: 'Define project scope', status: 'Complete', progress: '100%' },
                  { label: 'Review design', status: 'In progress', progress: '65%' },
                  { label: 'Prepare release', status: 'Planned', progress: '12%' }
                ].map((milestone, index) => (
                  <motion.div
                    key={milestone.label}
                    initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="rounded-xl border border-slate-100 bg-white p-3"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[12px] sm:text-[13px] font-semibold text-slate-700">{milestone.label}</span>
                      <span className="text-[10px] font-semibold text-slate-400 shrink-0">{milestone.status}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        initial={{ width: reduceMotion ? milestone.progress : '0%' }}
                        whileInView={{ width: milestone.progress }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 + index * 0.1 }}
                        className="h-full rounded-full bg-ocean-blue"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Extraction Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-white p-3 sm:p-4 lg:p-5 rounded-2xl border border-mist-gray shadow-sm flex flex-col gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 text-ocean-blue">
                    <CheckCircle2 size={18} />
                    <span className="text-[12px] font-bold uppercase tracking-wide">Task assigned</span>
                  </div>
                  <span className="text-[14px] font-bold text-slate-800">Prepare launch checklist</span>
                </div>

                <div className="bg-ice-blue p-3 sm:p-4 lg:p-5 rounded-2xl border border-sky-blue/30 shadow-sm flex flex-col gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 text-ocean-blue">
                    <MessageSquare size={18} />
                    <span className="text-[12px] font-bold uppercase tracking-wide">Project update</span>
                  </div>
                  <span className="text-[14px] font-bold text-slate-800">Design review due Friday</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-slate-400" />
                  <div className="h-[2px] flex-1 bg-cloud-gray rounded-full relative">
                    <div className="absolute top-0 left-0 h-full w-[60%] bg-ocean-blue rounded-full" />
                    <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-ocean-blue" />
                    <div className="absolute top-1/2 left-[60%] -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-ocean-blue" />
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Floating Accents */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="hidden sm:flex absolute right-0 lg:-right-4 top-4 lg:top-20 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-mist-gray items-center gap-3 z-20"
          >
            <div className="w-10 h-10 rounded-full bg-ice-blue flex items-center justify-center">
              <FileText size={18} className="text-ocean-blue" />
            </div>
            <div className="flex flex-col">
               <span className="text-[13px] font-bold text-slate-800">Milestone updated</span>
               <span className="text-[11px] text-slate-500">Team workspace</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
