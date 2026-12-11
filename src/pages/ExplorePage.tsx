import React, { useEffect } from 'react';
import { SEO } from '@/components/common/SEO';
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection';
import { EngineeringPreviewSection } from '@/components/sections/EngineeringPreviewSection';
import { ProductsPreviewSection } from '@/components/sections/ProductsPreviewSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';

const ExplorePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-cotton-white flex flex-col overflow-x-hidden">
      <SEO
        title="About EchoTech — Human-Centric Technology"
        description="Learn about EchoTech's human-centric approach to research, product development, intelligent software, and technology that strengthens human agency."
      />
      <section className="w-full pt-28 sm:pt-36 pb-16 bg-white">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-center">
          <span className="text-[12px] font-bold text-ocean-blue uppercase tracking-widest block mb-4">About EchoTech</span>
          <h1 className="text-[clamp(36px,5vw,64px)] font-bold text-slate-900 tracking-tight leading-[1.08] mb-7">
            A human-centric technology company.
          </h1>
          <p className="text-[18px] md:text-[22px] text-slate-500 leading-[1.7] max-w-[820px] mx-auto">
            We research, design, and develop intelligent technologies and products that empower people, enhance human capabilities, and simplify complex challenges.
          </p>
        </div>
      </section>
      <section className="w-full py-16 md:py-20 bg-slate-50">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <div className="max-w-[820px] mx-auto text-center mb-10">
            <span className="text-[11px] font-bold text-ocean-blue uppercase tracking-widest block mb-4">Our mission</span>
            <p className="text-[clamp(20px,2.5vw,30px)] font-semibold text-slate-800 leading-[1.55] text-balance">
              To research, design, and develop human-centric technologies and innovative products that empower individuals, enhance human capabilities, simplify complex challenges, and contribute to meaningful human advancement.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-[820px] mx-auto">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h2 className="text-[17px] font-bold text-slate-900 mb-2">Human Control</h2>
              <p className="text-[14px] text-slate-500 leading-[1.7]">Increase autonomy, independence, agency, and informed decision-making. People should remain meaningfully in control of consequential choices.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <h2 className="text-[17px] font-bold text-slate-900 mb-2">Human Advancement</h2>
              <p className="text-[14px] text-slate-500 leading-[1.7]">Contribute to meaningful progress for individuals and society, rather than novelty, automation, or engagement for its own sake.</p>
            </div>
          </div>
        </div>
      </section>
      <ProductsPreviewSection />
      <PhilosophySection />
      <AboutPreviewSection />
      <EngineeringPreviewSection />
    </div>
  );
};

export default ExplorePage;
