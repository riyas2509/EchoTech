import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ShieldCheck, Eye, Accessibility, HeartHandshake, Target, UserRound } from 'lucide-react';

const principles = [
  { title: 'Human first', description: 'Start with people, their needs, constraints, and intended outcomes.', icon: HeartHandshake },
  { title: 'Human agency', description: 'Preserve autonomy, choice, consent, and meaningful control.', icon: UserRound },
  { title: 'Responsible intelligence', description: 'Design AI with reliability, safety, transparency, and appropriate oversight.', icon: ShieldCheck },
  { title: 'Control and transparency', description: 'Make system behavior, data use, and consequential choices understandable.', icon: Eye },
  { title: 'Accessibility', description: 'Consider inclusive use across different needs, abilities, and contexts.', icon: Accessibility },
  { title: 'Meaningful innovation', description: 'Prioritize demonstrated value and human advancement over novelty alone.', icon: Target }
];

const PhilosophyPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-cotton-white flex flex-col overflow-x-hidden">
      <SEO
        title="EchoTech Philosophy — Human-Centric Technology"
        description="EchoTech's core philosophy is that technology should empower humanity, not diminish human agency. Explore the principles behind our work."
      />
      <PhilosophySection isH1={true} />
      <section className="w-full py-16 md:py-24 bg-slate-50">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="max-w-[720px] mx-auto text-center mb-12">
            <span className="text-[11px] font-bold text-ocean-blue uppercase tracking-widest block mb-3">How we put it into practice</span>
            <h2 className="text-[30px] sm:text-[38px] font-bold text-slate-900 tracking-tight mb-4">Principles that guide our decisions.</h2>
            <p className="text-[15px] sm:text-[17px] text-slate-500 leading-[1.7]">A product should increase meaningful human control and contribute to meaningful human advancement.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {principles.map(({ title, description, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                className="bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-ocean-blue flex items-center justify-center mb-5">
                  <Icon size={19} />
                </div>
                <h3 className="text-[16px] font-bold text-slate-900 mb-2">{title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PhilosophyPage;
