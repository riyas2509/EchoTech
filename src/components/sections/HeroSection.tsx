import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, GitPullRequest, Settings, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/utils/analytics';

export const HeroSection: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative w-full min-h-[720px] lg:min-h-[780px] flex flex-col justify-center items-center bg-cotton-white overflow-hidden py-16 lg:py-24">

      {/* Ambient Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-ice-blue/35 rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-lavender/30 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center z-10 h-full">

        {/* Left: Typography */}
        <div className="flex flex-col items-start text-left max-w-[620px] mt-6 lg:mt-0">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex items-center gap-3"
          >
            <div className="h-16 md:h-20 px-5 md:px-6 bg-white rounded-[20px] flex items-center justify-center shadow-sm border border-mist-gray">
              <img src="/assets/echotech-icon.png" alt="EchoTech Logo" width="78" height="40" className="h-8 md:h-10 w-auto object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Digital Headquarters</span>
              <span className="text-[15px] font-bold text-slate-800 tracking-tight">Human-Centric Technology</span>
            </div>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-[clamp(38px,4.8vw,64px)] font-bold text-slate-900 tracking-tight leading-[1.08] mb-6"
          >
            Technology that strengthens human capability.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-[18px] md:text-[20px] text-slate-500 font-medium leading-[1.6] mb-8 max-w-[520px]"
          >
            EchoTech is a human-centric technology company. We research, design, and develop intelligent products that empower people, enhance human capabilities, and simplify complex challenges.
          </motion.p>

          {/* Product Availability Badge */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
            className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[12px] text-slate-600 font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span><strong>EchoNote</strong> is our active project management product</span>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="https://echonote-25.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('outbound_product_click', { product: 'echonote', source: 'hero_primary_cta' })}
              className="group flex items-center justify-center gap-2 px-8 h-[56px] rounded-full bg-[#101A30] text-white text-[15px] font-semibold border border-[#101A30] hover:bg-[#1D2B46] hover:border-[#B99751] hover:shadow-[0_8px_24px_rgba(16,26,48,.16)] transition-all duration-300 w-full sm:w-auto shadow-sm hover:-translate-y-[1px] outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              Explore EchoNote
              <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform opacity-80" />
            </a>
            <Link
              to="/explore"
              onClick={() => {
                trackEvent('cta_click', { cta: 'explore_echotech_hero', destination: '/explore' });
                window.scrollTo(0,0);
              }}
              className="flex items-center justify-center gap-2 px-8 h-[56px] rounded-full bg-white text-slate-900 text-[15px] font-bold border border-mist-gray hover:bg-cloud-gray transition-colors w-full sm:w-auto shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              About EchoTech
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* Responsive mobile visualization: preserves the same product-story motion without forcing the desktop canvas onto a narrow screen. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:hidden w-full max-w-[520px] mx-auto mt-2"
        >
          <div className="rounded-[24px] border border-slate-200 bg-white/85 backdrop-blur-xl shadow-ambient p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-[12px] sm:text-[13px] font-bold text-slate-700 truncate">Project workspace</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-semibold uppercase tracking-wider">EchoNote</span>
            </div>
            <div className="py-4">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Illustrative project view</p>
              <p className="text-[16px] sm:text-[18px] font-bold text-slate-900 mb-3">Website launch</p>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <motion.div
                  initial={{ width: reduceMotion ? "62%" : "0%" }}
                  whileInView={{ width: "62%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.15 }}
                  className="h-full rounded-full bg-[#3E82FF]"
                />
              </div>
              <div className="flex justify-between mt-2 text-[11px] text-slate-400">
                <span>Example progress</span><span>62%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl bg-ice-blue/45 border border-sky-blue/30 p-3"
              >
                <span className="block text-[10px] font-bold text-[#3E82FF] uppercase tracking-wide mb-1">Tasks</span>
                <span className="text-[17px] font-bold text-slate-900">Task board</span>
                <span className="block text-[11px] text-slate-500">Plan and assign work</span>
              </motion.div>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-3"
              >
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Planning</span>
                <span className="text-[17px] font-bold text-slate-900">Milestones</span>
                <span className="block text-[11px] text-slate-500">Track delivery stages</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Right: The Cinematic UI Visualization */}
        <div className="relative w-full h-[600px] hidden lg:flex items-center justify-center">

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="relative w-full max-w-[650px] bg-white/70 backdrop-blur-2xl rounded-[40px] p-8 shadow-ambient border border-white flex flex-col gap-6"
          >

            {/* Illustrative project workspace */}
            <div className="flex gap-4 items-end mb-4">
              <div className="w-12 h-12 rounded-full bg-cloud-gray border border-mist-gray flex items-center justify-center shrink-0">
                <MessageSquare size={20} className="text-slate-400" />
              </div>
              <div className="bg-[#101A30] text-white p-5 rounded-3xl rounded-bl-sm shadow-md max-w-[80%]">
                <p className="text-[16px] font-medium leading-relaxed">
                  "Project launch: align the team, clarify ownership, and keep delivery on schedule."
                </p>
              </div>
            </div>

            {/* Magic Extraction */}
            <div className="flex items-center justify-center py-2">
              <div className="w-[2px] h-8 bg-gradient-to-b from-[#5DA9FF] to-[#B99751] relative">
                <motion.div
                  animate={reduceMotion ? { top: '50%' } : { top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(185,151,81,.65)]"
                />
              </div>
            </div>

            {/* Structured Output Cards */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="bg-white p-5 rounded-3xl border border-mist-gray shadow-sm hover:shadow-md transition-shadow group cursor-default"
              >
                <div className="w-10 h-10 rounded-2xl bg-lavender/20 flex items-center justify-center mb-4 group-hover:scale-[1.02] transition-transform">
                  <GitPullRequest size={18} className="text-deep-purple" />
                </div>
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Decision</span>
                <span className="text-[16px] font-bold text-slate-900 leading-tight">Launch milestone: Sprint 04</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="bg-white p-5 rounded-3xl border border-mist-gray shadow-sm hover:shadow-md transition-shadow group cursor-default"
              >
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Settings size={18} className="text-emerald-600" />
                </div>
                <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Action</span>
                <span className="text-[16px] font-bold text-slate-900 leading-tight">Resolve 3 open dependencies</span>
              </motion.div>
            </div>

            {/* Automation execution */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="mt-2 bg-cloud-gray rounded-3xl p-4 flex items-center justify-between border border-white shadow-inner"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                  <CheckCircle2 size={18} className="text-emerald-500" />
                </div>
                <span className="text-[14px] font-bold text-slate-700">Project workspace updated</span>
              </div>
              <span className="text-[12px] font-bold text-slate-400">Just now</span>
            </motion.div>

          </motion.div>

          {/* Floating UI Accents */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="absolute -right-8 top-12 bg-white px-5 py-3 rounded-2xl shadow-lg border border-mist-gray flex items-center gap-3 z-20"
          >
            <div className="w-2 h-2 rounded-full bg-ocean-blue animate-pulse" />
            <span className="text-[13px] font-bold text-slate-700">Project status clear</span>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
