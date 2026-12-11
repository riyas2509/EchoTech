import React, { useEffect } from 'react';
import { EchoNoteSection } from '@/components/sections/EchoNoteSection';
import { SEO } from '@/components/common/SEO';

const ProductsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-cotton-white flex flex-col overflow-x-hidden">
      <SEO
        title="EchoNote — Project Management by EchoTech"
        description="Discover EchoNote, EchoTech's active project management platform for planning work, coordinating teams, managing dependencies, and tracking project progress."
      />

      <section className="w-full pt-28 sm:pt-32 pb-14 bg-white border-b border-slate-100">
        <div className="max-w-[900px] mx-auto px-6 md:px-12 text-center">
          <span className="text-[12px] font-bold text-ocean-blue uppercase tracking-widest block mb-3">
            Product
          </span>
          <h1 className="text-[clamp(34px,4.5vw,56px)] font-bold text-slate-900 tracking-tight leading-[1.12] mb-5">
            Work with clarity. Move projects forward.
          </h1>
          <p className="text-[17px] md:text-[20px] text-slate-500 font-medium leading-[1.7] max-w-[740px] mx-auto">
            EchoNote is an enterprise-oriented project management platform designed to help teams plan, coordinate, and understand their work.
          </p>
        </div>
      </section>

      <EchoNoteSection />
    </div>
  );
};

export default ProductsPage;
