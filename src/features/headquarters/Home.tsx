import React, { useEffect } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { SEO } from '@/components/common/SEO';
import { TheProblemSection } from '@/components/sections/TheProblemSection';
import { ScrollStorySection } from '@/components/sections/ScrollStorySection';
import { AboutPreviewSection } from '@/components/sections/AboutPreviewSection';
import { ProductsPreviewSection } from '@/components/sections/ProductsPreviewSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { FAQSection } from '@/components/sections/FAQSection';
import { faqItems } from '@/data/faqData';
import { FutureVisionSection } from '@/components/sections/FutureVisionSection';

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-cotton-white flex flex-col overflow-x-hidden">
      <SEO
        title="EchoTech — Human-Centric Technology Company"
        description="EchoTech researches, designs, and develops human-centric technologies and innovative products that empower individuals, enhance human capabilities, and simplify complex challenges."
        faq={faqItems}
      />
      {/* Chapter 1: The New Era */}
      <HeroSection />

      {/* Chapter 2: The World Is Broken */}
      <TheProblemSection />

      {/* Chapter 3: Scroll-driven, interactive project story */}
      <ScrollStorySection />

      {/* Chapter 4: About / Meet EchoTech Preview */}
      <AboutPreviewSection />

      {/* Chapter 5: Products Preview */}
      <ProductsPreviewSection />

      {/* Chapter 6: EchoTech Philosophy Preview */}
      <PhilosophySection />

      {/* Chapter 7: Frequently Asked Questions (GEO/AEO) */}
      <FAQSection />

      {/* Final Chapter: Connect */}
      <FutureVisionSection />
    </div>
  );
};

export default Home;
