import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/utils/analytics';

export const FutureVisionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const introOpacity = useTransform(scrollYProgress, [0.02, 0.13, 0.23], [0, 1, 0]);
  const introY = useTransform(scrollYProgress, [0.02, 0.13, 0.23], [28, 0, -18]);
  const controlOpacity = useTransform(scrollYProgress, [0.20, 0.32, 0.43], [0, 1, 0]);
  const controlY = useTransform(scrollYProgress, [0.20, 0.32, 0.43], [24, 0, -16]);
  const possibilityOpacity = useTransform(scrollYProgress, [0.40, 0.52, 0.63], [0, 1, 0]);
  const possibilityY = useTransform(scrollYProgress, [0.40, 0.52, 0.63], [24, 0, -16]);
  const advancementOpacity = useTransform(scrollYProgress, [0.60, 0.71, 0.82], [0, 1, 0]);
  const advancementY = useTransform(scrollYProgress, [0.60, 0.71, 0.82], [24, 0, -16]);
  const visionOpacity = useTransform(scrollYProgress, [0.78, 0.90, 0.98], [0, 1, 1]);
  const visionY = useTransform(scrollYProgress, [0.78, 0.90], [30, 0]);
  const horizonScale = useTransform(scrollYProgress, [0, 0.9], [0.72, 1.18]);
  const horizonOpacity = useTransform(scrollYProgress, [0, 0.35, 0.9], [0.28, 0.48, 0.78]);

  const statements = [
    { text: 'greater control.', className: 'text-[#E8C97A]' },
    { text: 'limitless possibilities.', className: 'text-[#F7F3EA]' },
    { text: 'meaningful advancement.', className: 'text-[#E8C97A]' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#080F24] text-[#F7F3EA] overflow-clip"
      id="vision"
      aria-labelledby="vision-heading"
    >
      <div className={reduceMotion ? 'relative min-h-[760px] flex items-center justify-center py-28' : 'relative h-[260vh]'}>
        <div className={reduceMotion ? 'absolute inset-0 overflow-hidden' : 'sticky top-0 h-screen min-h-[620px] overflow-hidden'}>
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(48,76,128,0.25)_0%,rgba(8,15,36,0)_58%)]" />
            <motion.div
              style={reduceMotion ? undefined : { scale: horizonScale, opacity: horizonOpacity }}
              className="absolute left-1/2 top-[52%] h-[42vw] max-h-[560px] w-[120vw] max-w-[1500px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#E8C97A]/20 shadow-[0_0_100px_rgba(232,201,122,0.08),inset_0_0_90px_rgba(232,201,122,0.06)]"
            />
            <div className="absolute left-1/2 top-[52%] h-px w-[min(90vw,1100px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#E8C97A]/60 to-transparent shadow-[0_0_24px_rgba(232,201,122,0.35)]" />
            <div className="absolute inset-0 opacity-[0.16] bg-[radial-gradient(#D9E3F5_0.7px,transparent_0.7px)] [background-size:34px_34px]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080F24]/30 via-transparent to-[#080F24]" />
          </div>

          <div className="relative z-10 flex h-full w-full items-center justify-center px-6 md:px-12">
            {reduceMotion ? (
              <div className="mx-auto max-w-[1000px] text-center">
                <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E8C97A]">Our vision</p>
                <h2 id="vision-heading" className="text-balance text-[clamp(34px,5vw,68px)] font-semibold leading-[1.12] tracking-tight text-white">
                  To create a future where technology empowers humanity with greater control, limitless possibilities, and meaningful advancement.
                </h2>
                <p className="mx-auto mt-8 max-w-[720px] text-[16px] leading-[1.8] text-[#B9C2D3] md:text-[19px]">
                  A future shaped by human agency, expanded possibility, and progress that matters.
                </p>
                <p className="mt-12 text-[clamp(18px,2.4vw,28px)] font-medium text-[#E8C97A]">
                  Technology should empower humanity, not diminish human agency.
                </p>
                <ConnectLink />
              </div>
            ) : (
              <div className="relative mx-auto w-full max-w-[1100px] text-center">
                <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E8C97A]">Our vision</p>
                  <h2 id="vision-heading" className="mx-auto max-w-[900px] text-balance text-[clamp(34px,6vw,76px)] font-medium leading-[1.08] tracking-tight text-white">
                    The future is not defined by technology alone.
                  </h2>
                  <p className="mt-8 text-[14px] uppercase tracking-[0.18em] text-[#AAB5C9]">It is defined by what humanity can become.</p>
                </motion.div>

                <motion.div style={{ opacity: controlOpacity, y: controlY }} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#AAB5C9]">A future where</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-[#E8C97A]">humanity has</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-white">greater control.</p>
                </motion.div>

                <motion.div style={{ opacity: possibilityOpacity, y: possibilityY }} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#AAB5C9]">A future where</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-white">possibilities</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-[#E8C97A]">expand without limits.</p>
                </motion.div>

                <motion.div style={{ opacity: advancementOpacity, y: advancementY }} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.28em] text-[#AAB5C9]">A future where</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-white">progress has</p>
                  <p className="text-balance text-[clamp(38px,7vw,88px)] font-medium leading-[1.05] tracking-tight text-[#E8C97A]">meaning.</p>
                </motion.div>

                <motion.div style={{ opacity: visionOpacity, y: visionY }} className="absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.28em] text-[#E8C97A]">The future we choose</p>
                  <h2 className="mx-auto max-w-[1000px] text-balance text-[clamp(30px,5.1vw,64px)] font-semibold leading-[1.15] tracking-tight text-white">
                    To create a future where technology empowers humanity with <span className="text-[#E8C97A]">greater control</span>, <span className="text-[#E8C97A]">limitless possibilities</span>, and <span className="text-[#E8C97A]">meaningful advancement.</span>
                  </h2>
                  <p className="mx-auto mt-7 max-w-[680px] text-[15px] leading-[1.8] text-[#B9C2D3] md:text-[18px]">
                    Progress should expand what people can do while keeping people meaningfully in control.
                  </p>
                  <p className="mt-9 text-[clamp(17px,2.2vw,25px)] font-medium text-[#E8C97A]">
                    Technology should empower humanity, not diminish human agency.
                  </p>
                  <div className="mt-10">
                    <ConnectLink />
                  </div>
                </motion.div>
              </div>
            )}
          </div>

          {!reduceMotion && (
            <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#AAB5C9]/70">
              <span>Scroll to explore</span>
              <span className="h-8 w-px bg-gradient-to-b from-[#E8C97A]/70 to-transparent" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const ConnectLink: React.FC = () => (
  <Link
    to="/contact"
    onClick={() => {
      trackEvent('cta_click', { cta: 'connect_future_vision', destination: '/contact' });
      window.scrollTo(0, 0);
    }}
    className="group relative inline-flex h-14 items-center justify-center gap-3 rounded-full border border-[#E8C97A]/50 bg-[#E8C97A] px-7 text-[15px] font-bold text-[#10182C] shadow-[0_0_42px_rgba(232,201,122,0.18)] transition-transform duration-300 hover:scale-[1.03] sm:px-9 sm:text-[16px]"
  >
    Connect with EchoTech
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10182C]/10 transition-colors group-hover:bg-[#10182C] group-hover:text-[#E8C97A]">
      <ArrowRight size={17} />
    </span>
  </Link>
);
