import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SEO } from '@/components/common/SEO';
import { Search, FlaskConical, ClipboardCheck, Lightbulb, GitBranch, BookOpen } from 'lucide-react';

const steps = [
  { number: '01', title: 'Define the question', description: 'Identify a research question or opportunity that is worth investigating.', icon: Search },
  { number: '02', title: 'Review existing knowledge', description: 'Examine existing knowledge, competing approaches, and credible evidence related to the question.', icon: BookOpen },
  { number: '03', title: 'Design and conduct research', description: 'Choose suitable methods and conduct research or experiments to investigate the opportunity.', icon: FlaskConical },
  { number: '04', title: 'Assess the evidence', description: 'Interpret the findings and assess whether the underlying problem or opportunity is validated.', icon: ClipboardCheck },
  { number: '05', title: 'Evaluate product potential', description: 'Assess product opportunity, feasibility, risks, and strategic fit before committing to development.', icon: GitBranch },
  { number: '06', title: 'Make an evidence-based decision', description: 'Decide whether to publish findings, continue research, incubate a product, or stop the work.', icon: Lightbulb }
];

const HowItWorksPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-cotton-white flex flex-col overflow-x-hidden">
      <SEO
        title="How EchoTech Works — Research Before Development"
        description="Explore EchoTech's research-to-product approach: define human problems, review evidence, experiment, evaluate opportunities, and learn from real use."
      />
      <section className="w-full pt-28 sm:pt-36 pb-16 bg-slate-950 text-white">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <span className="text-[11px] sm:text-[12px] font-bold text-sky-blue uppercase tracking-widest block mb-4">Our approach</span>
          <h1 className="text-[clamp(36px,5vw,64px)] font-bold tracking-tight leading-[1.08] mb-6">
            Research before development.
          </h1>
          <p className="text-[17px] md:text-[20px] text-slate-300 leading-[1.7] max-w-[760px] mx-auto">
            We move from questions to evidence, from evidence to product decisions, and from real use to continuous learning. Not every idea needs to become a product.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {steps.map(({ number, title, description, icon: Icon }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.07 }}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[12px] font-bold text-slate-400 tracking-widest">{number}</span>
                  <div className="w-11 h-11 rounded-xl bg-ice-blue/60 text-ocean-blue flex items-center justify-center">
                    <Icon size={21} />
                  </div>
                </div>
                <h2 className="text-[20px] sm:text-[22px] font-bold text-slate-900 mb-3">{title}</h2>
                <p className="text-[14px] sm:text-[15px] text-slate-500 leading-[1.7]">{description}</p>
              </motion.article>
            ))}
          </div>
          <p className="text-[12px] text-slate-400 mt-6 text-center">
            This describes EchoTech's intended research and development discipline, not a claim that every stage is completed for every product.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
