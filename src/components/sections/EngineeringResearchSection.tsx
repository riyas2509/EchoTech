import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Network, Bot, MonitorSmartphone, Handshake, Brain, FlaskConical } from 'lucide-react';

const focusAreas = [
  { title: 'Artificial Intelligence & Generative AI', description: 'Research and product applications of modern AI systems.', icon: BrainCircuit },
  { title: 'Intelligent Software Systems', description: 'Software designed to make complex workflows more understandable and useful.', icon: Network },
  { title: 'AI Agents & Automation', description: 'Agent-based systems and automation, developed with appropriate human oversight.', icon: Bot },
  { title: 'Human-Computer Interaction', description: 'Interfaces and experiences shaped around real human needs and contexts.', icon: MonitorSmartphone },
  { title: 'Human-AI Collaboration', description: 'Interaction models that combine human judgment with machine capabilities.', icon: Handshake },
  { title: 'Cognitive Technologies', description: 'Technology that supports reasoning, learning, creativity, and problem-solving.', icon: Brain },
  { title: 'Applied & Emerging Technology Research', description: 'Investigating new methods and opportunities before making product commitments.', icon: FlaskConical }
];

export const EngineeringResearchSection: React.FC = () => (
  <section className="w-full pt-28 sm:pt-32 pb-16 md:pb-24 bg-slate-950 text-white overflow-hidden" id="engineering">
    <div className="max-w-[1200px] mx-auto px-6 md:px-12 xl:px-16">
      <div className="text-center mb-12 md:mb-16 max-w-[820px] mx-auto">
        <span className="text-[11px] sm:text-[12px] font-bold text-sky-blue uppercase tracking-widest block mb-4">Research & technology</span>
        <h1 className="text-[clamp(34px,4.5vw,58px)] font-bold tracking-tight leading-[1.1] mb-6">
          Exploring technology with people at the centre.
        </h1>
        <p className="text-[16px] md:text-[19px] text-slate-300 font-medium leading-[1.7]">
          These are EchoTech's technological specializations and research interests. They describe areas of focus, not a claim that every capability is currently shipped in a product.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {focusAreas.map(({ title, description, icon: Icon }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 hover:border-slate-700 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-slate-800 text-sky-blue flex items-center justify-center mb-5">
              <Icon size={21} />
            </div>
            <h2 className="text-[17px] font-bold text-white mb-3">{title}</h2>
            <p className="text-[13px] sm:text-[14px] text-slate-400 leading-[1.7]">{description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);
