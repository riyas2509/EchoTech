import React from 'react';
import { motion } from 'framer-motion';

export const PhilosophySection: React.FC<{ isH1?: boolean }> = ({ isH1 = false }) => {
  const heading = 'Technology should empower humanity, not diminish human agency.';

  return (
    <section className="w-full py-24 md:py-40 bg-white relative overflow-hidden" id="philosophy">
      <div className="max-w-[900px] mx-auto px-6 md:px-12 xl:px-16 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-4 mb-10 md:mb-12">
          <div className="h-px w-10 md:w-12 bg-slate-200" />
          <span className="text-[11px] md:text-[12px] font-bold text-slate-400 uppercase tracking-widest">Our core philosophy</span>
          <div className="h-px w-10 md:w-12 bg-slate-200" />
        </div>

        {isH1 ? (
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-[clamp(34px,5vw,68px)] font-bold text-slate-900 tracking-tight leading-[1.12] mb-8 text-balance"
          >
            {heading}
          </motion.h1>
        ) : (
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-[clamp(34px,5vw,68px)] font-bold text-slate-900 tracking-tight leading-[1.12] mb-8 text-balance"
          >
            {heading}
          </motion.h2>
        )}

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
          className="text-[17px] md:text-[21px] text-slate-500 font-medium leading-[1.7] max-w-[720px] text-balance"
        >
          We design technology to increase autonomy, support informed decisions, and contribute to meaningful human progress. People should remain meaningfully in control of consequential choices and interactions.
        </motion.p>
      </div>
    </section>
  );
};
