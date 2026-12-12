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

  const openingOpacity = useTransform(scrollYProgress, [0.02, 0.12, 0.24], [0, 1, 0]);
  const agencyOpacity = useTransform(scrollYProgress, [0.22, 0.34, 0.47], [0, 1, 0]);
  const possibilityOpacity = useTransform(scrollYProgress, [0.45, 0.57, 0.70], [0, 1, 0]);
  const visionOpacity = useTransform(scrollYProgress, [0.68, 0.82, 0.96], [0, 1, 1]);
  const openingY = useTransform(scrollYProgress, [0.02, 0.12, 0.24], [18, 0, -12]);
  const agencyY = useTransform(scrollYProgress, [0.22, 0.34, 0.47], [18, 0, -12]);
  const possibilityY = useTransform(scrollYProgress, [0.45, 0.57, 0.70], [18, 0, -12]);
  const visionY = useTransform(scrollYProgress, [0.68, 0.82], [20, 0]);

  const apertureScale = useTransform(scrollYProgress, [0, 0.72], [0.68, 1.12]);
  const outerFrameScale = useTransform(scrollYProgress, [0, 0.72], [0.82, 1.08]);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0.12, 0.24, 0.52, 0.36]);
  const lineProgress = useTransform(scrollYProgress, [0.08, 0.72], ['12%', '88%']);
  const leftPanelX = useTransform(scrollYProgress, [0, 0.72], [0, '-48%']);
  const rightPanelX = useTransform(scrollYProgress, [0, 0.72], [0, '48%']);
  const leftPanelRotate = useTransform(scrollYProgress, [0, 0.72], [0, -24]);
  const rightPanelRotate = useTransform(scrollYProgress, [0, 0.72], [0, 24]);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.72], [0.92, 0.34]);
  const revealScale = useTransform(scrollYProgress, [0, 0.72], [0.35, 1.25]);
  const revealFrameScale = useTransform(scrollYProgress, [0, 0.72], [0.12, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-clip bg-[#080F24] text-[#F7F3EA]"
      id="vision"
      aria-labelledby="vision-heading"
    >
      <div className={reduceMotion ? 'relative py-28 md:py-36' : 'relative h-[300vh]'}>
        <div className={reduceMotion ? 'relative' : 'sticky top-0 h-screen min-h-[680px] overflow-hidden'}>
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_48%,rgba(64,83,124,0.19)_0%,rgba(8,15,36,0)_48%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:84px_84px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          </div>

          {!reduceMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <motion.div
                style={{ scale: outerFrameScale, opacity: lightOpacity }}
                className="absolute left-[68%] top-1/2 h-[min(76vh,720px)] aspect-[0.9] -translate-x-1/2 -translate-y-1/2 rounded-[48%] border border-[#E8C97A]/20"
              />
              <div className="absolute left-[68%] top-1/2 h-[min(56vh,520px)] aspect-[0.78] -translate-x-1/2 -translate-y-1/2" style={{ perspective: "1200px" }}>
                <motion.div
                  style={{ x: leftPanelX, rotateY: leftPanelRotate, opacity: panelOpacity }}
                  className="absolute inset-y-0 left-0 w-1/2 origin-left border border-white/20 bg-gradient-to-br from-[#172541]/95 via-[#101C35]/90 to-[#0A1328]/95 shadow-[18px_0_50px_rgba(0,0,0,.25)]"
                >
                  <div className="absolute inset-[10%] border border-[#E8C97A]/20" />
                  <div className="absolute right-[12%] top-1/2 h-12 w-px -translate-y-1/2 bg-[#E8C97A]/60" />
                </motion.div>
                <motion.div
                  style={{ x: rightPanelX, rotateY: rightPanelRotate, opacity: panelOpacity }}
                  className="absolute inset-y-0 right-0 w-1/2 origin-right border border-white/20 bg-gradient-to-bl from-[#172541]/95 via-[#101C35]/90 to-[#0A1328]/95 shadow-[-18px_0_50px_rgba(0,0,0,.25)]"
                >
                  <div className="absolute inset-[10%] border border-[#E8C97A]/20" />
                  <div className="absolute left-[12%] top-1/2 h-12 w-px -translate-y-1/2 bg-[#E8C97A]/60" />
                </motion.div>
                <motion.div style={{ opacity: lightOpacity, scale: revealScale }} className="absolute inset-[12%] -z-10 bg-[radial-gradient(ellipse_at_center,rgba(232,201,122,.32)_0%,rgba(110,139,185,.13)_38%,transparent_72%)] blur-2xl" />
                <motion.div style={{ scaleX: revealFrameScale, opacity: lightOpacity }} className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 border border-[#E8C97A]/35" />
                <div className="absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 border border-white/15" />
              </div>
              <motion.div style={{ opacity: lightOpacity, scale: apertureScale }} className="absolute left-[68%] top-1/2 h-[26vh] w-[26vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8C97A]/12 blur-[90px]" />
              <div className="absolute bottom-[14%] left-[50%] h-px w-[36%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <motion.div
                style={{ width: lineProgress }}
                className="absolute bottom-[14%] left-[50%] h-px bg-[#E8C97A]/70"
              />
            </div>
          )}

          <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1440px] items-center px-6 py-20 md:px-14 lg:px-20">
            {reduceMotion ? (
              <div className="grid w-full items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8C97A]">Our vision</p>
                  <h2 id="vision-heading" className="max-w-[620px] text-balance text-[clamp(38px,5vw,66px)] font-medium leading-[1.08] tracking-[-0.045em] text-white">
                    Humanity, at the centre of what comes next.
                  </h2>
                  <p className="mt-8 max-w-[470px] text-[16px] leading-[1.85] text-[#B9C2D3]">
                    We believe progress matters most when it expands human agency and creates possibilities that matter.
                  </p>
                </div>
                <div className="border-y border-white/15 py-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E8C97A]">The future we choose</p>
                  <p className="mt-6 text-[clamp(28px,3.5vw,48px)] font-medium leading-[1.22] tracking-[-0.035em] text-white">
                    To create a future where technology empowers humanity with greater control, limitless possibilities, and meaningful advancement.
                  </p>
                  <p className="mt-8 max-w-[520px] text-[17px] leading-relaxed text-[#E8C97A]">
                    Technology should empower humanity, not diminish human agency.
                  </p>
                  <div className="mt-9"><ConnectLink /></div>
                </div>
              </div>
            ) : (
              <div className="grid w-full items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
                <div className="relative min-h-[420px] md:min-h-[500px]">
                  <motion.div style={{ opacity: openingOpacity, y: openingY }} className="absolute inset-0 flex flex-col justify-center">
                    <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8C97A]">Our vision <span className="ml-3 text-white/35">/ 01</span></p>
                    <h2 id="vision-heading" className="max-w-[650px] text-balance text-[clamp(42px,5.8vw,78px)] font-medium leading-[1.04] tracking-[-0.055em] text-white">
                      Humanity, at the centre of what comes next.
                    </h2>
                    <p className="mt-8 max-w-[390px] text-[15px] leading-[1.9] text-[#AEB9CC]">
                      Technology is a powerful means. The future it creates should be measured by what it makes possible for people.
                    </p>
                  </motion.div>

                  <motion.div style={{ opacity: agencyOpacity, y: agencyY }} className="absolute inset-0 flex flex-col justify-center">
                    <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8C97A]">The principle <span className="ml-3 text-white/35">/ 02</span></p>
                    <p className="max-w-[650px] text-balance text-[clamp(38px,5.2vw,68px)] font-medium leading-[1.08] tracking-[-0.05em] text-white">
                      Progress should give people <span className="text-[#E8C97A]">more agency.</span>
                    </p>
                    <p className="mt-8 max-w-[390px] text-[15px] leading-[1.9] text-[#AEB9CC]">
                      Not less ownership. Not less choice. More ability to shape the outcomes that matter.
                    </p>
                  </motion.div>

                  <motion.div style={{ opacity: possibilityOpacity, y: possibilityY }} className="absolute inset-0 flex flex-col justify-center">
                    <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8C97A]">The possibility <span className="ml-3 text-white/35">/ 03</span></p>
                    <p className="max-w-[650px] text-balance text-[clamp(36px,4.8vw,64px)] font-medium leading-[1.12] tracking-[-0.05em] text-white">
                      Greater control.<br />Limitless possibilities.<br /><span className="text-[#E8C97A]">Meaningful advancement.</span>
                    </p>
                    <p className="mt-8 max-w-[390px] text-[15px] leading-[1.9] text-[#AEB9CC]">
                      Three ambitions. One measure of progress: a better future for humanity.
                    </p>
                  </motion.div>

                  <motion.div style={{ opacity: visionOpacity, y: visionY }} className="absolute inset-0 flex flex-col justify-center">
                    <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E8C97A]">The future we choose <span className="ml-3 text-white/35">/ 04</span></p>
                    <h2 className="max-w-[700px] text-balance text-[clamp(31px,4.1vw,55px)] font-medium leading-[1.17] tracking-[-0.045em] text-white">
                      To create a future where technology empowers humanity with <span className="text-[#E8C97A]">greater control</span>, <span className="text-[#E8C97A]">limitless possibilities</span>, and <span className="text-[#E8C97A]">meaningful advancement.</span>
                    </h2>
                    <p className="mt-8 max-w-[560px] text-[16px] leading-[1.8] text-[#E8C97A]">
                      Technology should empower humanity, not diminish human agency.
                    </p>
                    <div className="mt-9"><ConnectLink /></div>
                  </motion.div>
                </div>

                <div className="hidden lg:block" aria-hidden="true" />
              </div>
            )}
          </div>

          {!reduceMotion && (
            <div className="absolute bottom-7 left-6 z-20 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/40 md:left-14 lg:left-20">
              <span>EchoTech</span><span className="h-px w-8 bg-[#E8C97A]/50" /><span>Human-centred by design</span>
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
    className="group inline-flex h-12 items-center gap-4 border-b border-[#E8C97A]/55 text-[13px] font-semibold tracking-[0.01em] text-[#F7F3EA] transition-colors hover:text-[#E8C97A]"
  >
    Connect with EchoTech
    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E8C97A]/45 transition-all group-hover:translate-x-1 group-hover:bg-[#E8C97A] group-hover:text-[#080F24]">
      <ArrowRight size={14} />
    </span>
  </Link>
);
