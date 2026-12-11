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
      <ProductsPreviewSection />
      <PhilosophySection />
      <AboutPreviewSection />
      <EngineeringPreviewSection />
    </div>
  );
};

export default ExplorePage;
