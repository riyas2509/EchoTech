import React, { useEffect } from 'react';
import { EchoNoteSection } from '@/components/sections/EchoNoteSection';
import { SEO } from '@/components/common/SEO';

const ProductsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full min-h-screen overflow-hidden bg-[#fbfcff]">
      <SEO
        title="EchoNote — Products | EchoTech"
        description="Meet EchoNote: a workspace for project coordination, team collaboration, and turning shared context into clear next steps."
      />
      <EchoNoteSection />
    </main>
  );
};

export default ProductsPage;
