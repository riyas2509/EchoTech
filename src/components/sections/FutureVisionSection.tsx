import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/utils/analytics';

const signalBars = [18, 28, 42, 64, 82, 54, 38, 70, 96, 76, 58, 88, 68, 44, 30, 18];

export const FutureVisionSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const first = useTransform(scrollYProgress, [0.02, 0.18, 0.34], [0, 1, 0]);
  const second = useTransform(scrollYProgress, [0.28, 0.46, 0.64], [0, 1, 0]);
  const third = useTransform(scrollYProgress, [0.58, 0.76, 0.94], [0, 1, 1]);
  const rise1 = useTransform(scrollYProgress, [0.02, 0.18], [22, 0]);
  const rise2 = useTransform(scrollYProgress, [0.28, 0.46], [22, 0]);
  const rise3 = useTransform(scrollYProgress, [0.58, 0.76], [22, 0]);
  const signalWidth = useTransform(scrollYProgress, [0.04, 0.82], ['8%', '100%']);
  const panelSpread = useTransform(scrollYProgress, [0.05, 0.82], [0.78, 1.08]);
  const glow = useTransform(scrollYProgress, [0, 0.45, 0.85, 1], [0.16, 0.32, 0.72, 0.52]);

  return (
    <section ref={ref} id="vision" aria-labelledby="vision-heading" className="relative w-full overflow-clip bg-[#0B1020] text-[#FCFCFD]">
      <div className={reduce ? 'relative py-24 md:py-32' : 'relative h-[260vh]'}>
        <div className={reduce ? 'relative' : 'sticky top-0 h-screen min-h-[680px] overflow-hidden'}>
          <div className="pointer-events-none absolute inset-0 brand-spectrum-glow opacity-80" />
          <div className="pointer-events-none absolute inset-0 opacity-[.11] [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:76px_76px]" />
          {!reduce && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <motion.div style={{ scale: panelSpread, opacity: glow }} className="absolute left-[70%] top-1/2 h-[min(66vh,620px)] w-[min(66vh,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
              <motion.div style={{ scale: panelSpread, opacity: glow }} className="absolute left-[70%] top-1/2 h-[min(48vh,450px)] w-[min(48vh,450px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
              <div className="absolute left-[48%] top-1/2 flex h-[180px] w-[min(48vw,620px)] -translate-y-1/2 items-center justify-between">
                {signalBars.map((height, i) => <motion.span key={i} style={{ height: height + '%', opacity: glow }} className="w-[2.5%] rounded-full bg-white/80 shadow-[0_0_16px_rgba(255,255,255,.2)]" />)}
              </div>
              <motion.div style={{ width: signalWidth }} className="absolute left-[48%] top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#168BFF] via-[#765BFF] via-[#D94BC6] to-[#FFB443] shadow-[0_0_22px_rgba(217,75,198,.55)]" />
              <motion.div style={{ opacity: glow }} className="absolute left-[70%] top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,#168BFF,#18C8F2,#765BFF,#D94BC6,#FF765F,#FFB443,#168BFF)] opacity-20 blur-[70px]" />
              <div className="absolute left-[70%] top-1/2 h-[min(30vh,280px)] w-[min(30vh,280px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-[#10182B]/65 backdrop-blur-sm" />
              <div className="absolute left-[70%] top-1/2 flex h-[min(19vh,170px)] w-[min(19vh,170px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#111A30] shadow-[0_0_80px_rgba(118,91,255,.2)]">
                <span className="text-center text-[10px] font-semibold uppercase leading-[1.8] tracking-[.2em] text-white/80">Human<br/>agency</span>
              </div>
            </div>
          )}
          <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1440px] items-center px-6 py-20 md:px-14 lg:px-20">
            {reduce ? (
              <div className="grid w-full gap-12 lg:grid-cols-2">
                <div><p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#8ED8FF]">The future we choose</p><h2 id="vision-heading" className="mt-7 max-w-[650px] text-[clamp(42px,6vw,76px)] font-medium leading-[1.02] tracking-[-.06em]">Technology should expand what people can do.</h2></div>
                <p className="self-end text-[clamp(24px,3vw,38px)] leading-[1.3] text-white/70">Greater control. Limitless possibilities. Meaningful advancement.</p>
              </div>
            ) : (
              <div className="relative min-h-[500px] w-full max-w-[650px]">
                <motion.div style={{ opacity: first, y: rise1 }} className="absolute inset-0 flex flex-col justify-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#8ED8FF]">The future we choose / 01</p>
                  <h2 id="vision-heading" className="mt-7 max-w-[650px] text-balance text-[clamp(44px,6.4vw,82px)] font-medium leading-[.98] tracking-[-.065em]">Technology should expand what people can do.</h2>
                  <p className="mt-8 max-w-[430px] text-[16px] leading-[1.85] text-white/60">Not simply make systems faster. Make people more capable, informed, and in control.</p>
                </motion.div>
                <motion.div style={{ opacity: second, y: rise2 }} className="absolute inset-0 flex flex-col justify-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#C5A8FF]">The belief / 02</p>
                  <h3 className="mt-7 max-w-[650px] text-balance text-[clamp(42px,6vw,76px)] font-medium leading-[1.02] tracking-[-.06em]">Complexity should become <span className="brand-spectrum-text">clarity.</span></h3>
                  <p className="mt-8 max-w-[430px] text-[16px] leading-[1.85] text-white/60">Ideas, information, and workflows should help people understand what matters and decide what happens next.</p>
                </motion.div>
                <motion.div style={{ opacity: third, y: rise3 }} className="absolute inset-0 flex flex-col justify-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[.3em] text-[#FFB86B]">The future we choose / 03</p>
                  <h3 className="mt-7 max-w-[700px] text-balance text-[clamp(38px,5.3vw,68px)] font-medium leading-[1.06] tracking-[-.055em]">Greater control.<br/><span className="brand-spectrum-text">Limitless possibilities.</span><br/>Meaningful advancement.</h3>
                  <p className="mt-8 max-w-[500px] text-[16px] leading-[1.85] text-white/65">To create a future where technology empowers humanity — never diminishing human agency.</p>
                  <Link to="/contact" onClick={() => { trackEvent('cta_click', { cta: 'connect_future_vision', destination: '/contact' }); window.scrollTo(0, 0); }} className="group mt-9 inline-flex h-12 w-fit items-center gap-4 border-b border-white/35 text-[13px] font-semibold text-white transition-colors hover:text-[#FFB86B]">Connect with EchoTech<span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/35 transition-all group-hover:translate-x-1"><ArrowRight size={14}/></span></Link>
                </motion.div>
              </div>
            )}
          </div>
          {!reduce && <div className="absolute bottom-7 left-6 z-20 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.25em] text-white/35 md:left-14 lg:left-20"><span>EchoTech</span><span className="h-px w-8 brand-spectrum-rule"/><span>Human-centred by design</span></div>}
        </div>
      </div>
    </section>
  );
};
