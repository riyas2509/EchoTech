import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderKanban, Users, Workflow, BarChart3 } from 'lucide-react';
import { trackEvent } from '@/utils/analytics';

const capabilities = [
  { icon: FolderKanban, title: 'Project planning', description: 'Organize projects, milestones, schedules, and deadlines.' },
  { icon: Users, title: 'Team collaboration', description: 'Coordinate people, responsibilities, and shared work.' },
  { icon: Workflow, title: 'Connected workflows', description: 'Bring tasks, dependencies, and repeatable processes together.' },
  { icon: BarChart3, title: 'Progress visibility', description: 'Understand project status and keep work moving.' }
];

export const ProductsPreviewSection: React.FC = () => (
  <section className="w-full py-20 lg:py-28 bg-white relative z-10" id="products-preview">
    <div className="max-w-[1280px] mx-auto px-6 md:px-12 xl:px-16">
      <div className="mb-12 max-w-[760px]">
        <span className="text-[12px] font-bold text-ocean-blue uppercase tracking-widest block mb-2">Our active product</span>
        <h2 className="text-[32px] md:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.1] mb-4">
          Better systems for getting meaningful work done.
        </h2>
        <p className="text-[16px] md:text-[18px] text-slate-500 leading-[1.7]">
          EchoTech is focused on building and validating products that strengthen human capability. EchoNote is our active product today.
        </p>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="brand-hover-card grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 p-7 sm:p-9 lg:p-12 bg-slate-50 border border-slate-200/80 rounded-[28px] lg:rounded-[36px]"
      >
        <div className="flex flex-col items-start justify-center">
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm mb-6">
            <img src="/assets/echonote-icon.png" alt="EchoNote" width="36" height="36" className="w-9 h-9 object-contain" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active product
          </div>
          <h3 className="text-[32px] md:text-[40px] font-bold text-slate-900 tracking-tight mb-4">EchoNote</h3>
          <p className="text-[16px] md:text-[18px] text-slate-600 leading-[1.7] mb-8">
            A project management platform that helps teams plan work, coordinate tasks and dependencies, track progress, and maintain a clear view of project execution. AI-assisted meeting insights support the workflow; they are not the product's central identity.
          </p>
          <a
            href="https://echonote-25.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('outbound_product_click', { product: 'echonote', source: 'products_preview' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 text-white text-[14px] font-bold hover:bg-slate-800 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            Explore EchoNote <ExternalLink size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 content-center">
          {capabilities.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="brand-hover-card p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80"
            >
              <div className="w-10 h-10 rounded-xl bg-ice-blue/60 text-ocean-blue flex items-center justify-center mb-4">
                <Icon size={19} />
              </div>
              <h4 className="text-[16px] font-bold text-slate-900 mb-2">{title}</h4>
              <p className="text-[13px] text-slate-500 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </motion.article>

      <p className="mt-5 text-[12px] text-slate-400 leading-relaxed">
        We share products publicly as they become ready to represent. This page focuses on the product currently being actively developed.
      </p>
    </div>
  </section>
);
