import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/utils/analytics';

export const FutureVisionSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full min-h-[70vh] flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden py-24 md:py-32" id="vision">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[420px] max-w-[1000px] bg-gradient-to-r from-ocean-blue/25 via-violet/15 to-ocean-blue/25 rounded-full blur-[100px] opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_15%,_#020617_85%)]" />
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 24 }, (_, index) => (
            <motion.span
              key={index}
              initial={false}
              animate={reduceMotion ? { opacity: 0.35 } : { opacity: [0.15, 0.65, 0.15], scale: [0.8, 1.15, 0.8] }}
              transition={{ duration: 4 + (index % 4), repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut', delay: (index % 7) * 0.2 }}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{ top: `${(index * 37) % 100}%`, left: `${(index * 61) % 100}%` }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-center z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-10 md:mb-12"
        >
          <span className="text-[11px] md:text-[12px] font-bold text-slate-400 uppercase tracking-widest block mb-5">Our vision</span>
          <h2 className="text-[clamp(34px,5vw,68px)] font-bold text-white tracking-tight leading-[1.12] mb-7 text-balance">
            To create a future where technology empowers humanity with greater control, limitless possibilities, and meaningful advancement.
          </h2>
          <p className="text-[16px] md:text-[19px] text-slate-400 font-medium leading-[1.7] max-w-[720px] mx-auto">
            We believe progress should expand what people can do while keeping people meaningfully in control.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.12, duration: 0.65, type: 'spring', stiffness: 100 }}
          className="relative inline-block"
        >
          <div className="absolute inset-0 bg-ocean-blue rounded-full blur-[32px] opacity-35" />
          <Link
            to="/contact"
            onClick={() => {
              trackEvent('cta_click', { cta: 'connect_future_vision', destination: '/contact' });
              window.scrollTo(0, 0);
            }}
            className="group relative flex items-center justify-center gap-3 px-7 sm:px-9 h-14 sm:h-16 rounded-full bg-white text-slate-900 text-[15px] sm:text-[17px] font-bold hover:scale-[1.03] transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.16)]"
          >
            Connect with EchoTech
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-ocean-blue group-hover:text-white transition-colors">
              <ArrowRight size={17} />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
