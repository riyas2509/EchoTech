import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Beaker, BrainCircuit, Users, ArrowRight } from 'lucide-react';
import { springConfig } from '@/constants/motion';

const focusAreas = [
  { id: 'research', title: 'Applied research', description: 'Investigating problems, testing assumptions, and evaluating evidence before product commitments.', icon: <Beaker size={24} className="text-slate-700" /> },
  { id: 'intelligence', title: 'Intelligent systems', description: 'Exploring AI, intelligent software, agents, and automation with appropriate human oversight.', icon: <BrainCircuit size={24} className="text-slate-700" /> },
  { id: 'human-ai', title: 'Human-AI interaction', description: 'Designing interactions that preserve human agency, accessibility, and informed control.', icon: <Users size={24} className="text-slate-700" /> }
];

export const EngineeringPreviewSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full py-20 md:py-24 bg-[#FAFAFA] relative z-10">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-10">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Research & technology</h2>
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Areas we explore</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {focusAreas.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ ...springConfig, delay: index * 0.07 }}
              className="brand-hover-card p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">{card.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed flex-1">{card.description}</p>
            </motion.article>
          ))}
        </div>
        <button
          onClick={() => { navigate('/engineering'); window.scrollTo(0, 0); }}
          className="mt-8 inline-flex items-center gap-2 text-[14px] font-bold text-slate-900 hover:text-ocean-blue transition-colors"
        >
          Explore our technical focus <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};
