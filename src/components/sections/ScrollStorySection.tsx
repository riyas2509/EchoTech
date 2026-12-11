import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, ClipboardList, Compass, Layers3, Sparkles } from 'lucide-react';

const chapters = [
  {
    number: '01',
    eyebrow: 'Understand the work',
    title: 'Start with the real problem.',
    description: 'Bring the project goal, context, people, and constraints into one clear starting point. Good execution begins with shared understanding.',
    icon: Compass,
    label: 'Project context',
    items: ['Define the outcome', 'Identify stakeholders', 'Clarify constraints']
  },
  {
    number: '02',
    eyebrow: 'Shape the plan',
    title: 'Turn complexity into a plan.',
    description: 'Break the work into milestones and actionable tasks. Make ownership and dependencies visible before they become blockers.',
    icon: Layers3,
    label: 'Project plan',
    items: ['Create milestones', 'Assign ownership', 'Map dependencies']
  },
  {
    number: '03',
    eyebrow: 'Move together',
    title: 'Keep everyone in sync.',
    description: 'Give collaborators a shared view of progress, decisions, and what needs attention so the team can coordinate without losing context.',
    icon: ClipboardList,
    label: 'Team coordination',
    items: ['Share updates', 'Surface blockers', 'Coordinate next steps']
  },
  {
    number: '04',
    eyebrow: 'Learn and improve',
    title: 'Make progress visible.',
    description: 'Review what moved, what changed, and what remains. Use clearer project information to make better next decisions.',
    icon: Sparkles,
    label: 'Progress review',
    items: ['Review delivery', 'Resolve open work', 'Improve the next cycle']
  }
];

export const ScrollStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [scrollChapter, setScrollChapter] = useState(0);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const activeIndex = selectedChapter ?? scrollChapter;
  const active = chapters[activeIndex];

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(chapters.length - 1, Math.floor(value * chapters.length));
    setScrollChapter(next);
    setSelectedChapter(null);
  });

  return (
    <section ref={sectionRef} id="how-work-moves" className="relative w-full bg-slate-950 text-white" style={{ minHeight: '320vh' }}>
      <div className="sticky top-[64px] min-h-[calc(100svh-64px)] flex items-center overflow-hidden py-5 sm:py-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-20 w-[420px] h-[420px] rounded-full bg-ocean-blue/10 blur-[110px]" />
          <div className="absolute -bottom-40 -left-20 w-[460px] h-[460px] rounded-full bg-violet/10 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)] bg-[size:36px_36px]" />
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[760px] mb-5 sm:mb-8">
            <span className="text-[10px] sm:text-[11px] font-bold text-sky-blue uppercase tracking-[0.2em]">Scroll to explore · EchoNote in context</span>
            <h2 className="text-[clamp(30px,4.3vw,54px)] font-bold tracking-tight leading-[1.08] mt-3 mb-3">
              Good work moves with clarity.
            </h2>
            <p className="text-[14px] sm:text-[16px] text-slate-400 leading-relaxed max-w-[620px]">
              Follow the rhythm of a coordinated project. Scroll to move through each chapter, or select a stage to explore it directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-3 sm:gap-5 lg:gap-12 items-center">
            <div className="hidden lg:flex flex-col gap-2 sm:gap-3">
              {chapters.map((chapter, index) => {
                const Icon = chapter.icon;
                const isActive = activeIndex === index;
                return (
                  <button
                    type="button"
                    key={chapter.number}
                    onClick={() => setSelectedChapter(index)}
                    aria-pressed={isActive}
                    className={`group w-full text-left flex items-center gap-3 sm:gap-4 rounded-2xl border px-4 py-3 sm:px-5 sm:py-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue ${isActive ? 'bg-white/10 border-white/25' : 'bg-white/[0.025] border-white/10 hover:bg-white/[0.06]'}`}
                  >
                    <span className={`text-[11px] font-bold tabular-nums ${isActive ? 'text-sky-blue' : 'text-slate-600'}`}>{chapter.number}</span>
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${isActive ? 'bg-sky-blue/15 text-sky-blue' : 'bg-white/5 text-slate-500'}`}>
                      <Icon size={17} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className={`block text-[13px] sm:text-[14px] font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>{chapter.eyebrow}</span>
                      <span className="block text-[11px] sm:text-[12px] text-slate-500 mt-0.5">{chapter.label}</span>
                    </span>
                    <ArrowRight size={15} className={`shrink-0 transition-transform ${isActive ? 'text-sky-blue translate-x-0.5' : 'text-slate-600'}`} />
                  </button>
                );
              })}
              <div className="hidden lg:flex items-center gap-2 mt-3 text-[11px] text-slate-500">
                <ArrowDown size={13} /> Keep scrolling to advance the story
              </div>
            </div>

            <div className="lg:hidden flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
              {chapters.map((chapter, index) => (
                <button
                  type="button"
                  key={chapter.number}
                  onClick={() => setSelectedChapter(index)}
                  aria-pressed={activeIndex === index}
                  className={`shrink-0 snap-start px-3.5 py-2.5 rounded-full border text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue ${activeIndex === index ? 'bg-white text-slate-950 border-white' : 'bg-white/5 text-slate-300 border-white/10'}`}
                >
                  {chapter.number} · {chapter.eyebrow}
                </button>
              ))}
            </div>

            <div className="relative min-h-[300px] sm:min-h-[340px] lg:min-h-[430px] rounded-[24px] sm:rounded-[30px] border border-white/10 bg-slate-900/70 backdrop-blur-xl p-4 sm:p-6 lg:p-10 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10">
                <motion.div style={{ width: progressScale }} className="h-full bg-gradient-to-r from-sky-blue to-violet" />
              </div>
              <div className="flex items-center justify-between gap-3 mb-4 sm:mb-4 sm:mb-7">
                <span className="text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase">Project workflow / {active.number}</span>
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Illustrative experience
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={reduceMotion ? false : { opacity: 0, y: 16, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(3px)' }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
                >
                  <div className="flex items-center gap-3 mb-3 sm:mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-sky-blue/10 border border-sky-blue/20 flex items-center justify-center text-sky-blue">
                      {React.createElement(active.icon, { size: 21 })}
                    </div>
                    <span className="text-[11px] font-bold text-sky-blue uppercase tracking-widest">{active.eyebrow}</span>
                  </div>
                  <h3 className="text-[clamp(25px,3vw,38px)] font-bold leading-[1.12] tracking-tight mb-4 max-w-[520px]">{active.title}</h3>
                  <p className="text-[13px] sm:text-[15px] text-slate-400 leading-[1.75] max-w-[580px] mb-7">{active.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                    {active.items.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: reduceMotion ? 0 : index * 0.06 }}
                        className="rounded-xl bg-white/[0.045] border border-white/10 p-3 flex items-center gap-2"
                      >
                        <CheckCircle2 size={14} className="text-emerald-300 shrink-0" />
                        <span className="text-[11px] sm:text-[12px] text-slate-300">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-4 sm:mt-7 pt-3 sm:pt-5 border-t border-white/10">
                <span className="hidden sm:block text-[10px] text-slate-500">Select a chapter to inspect it</span>
                <div className="flex gap-2">
                  <button type="button" disabled={activeIndex === 0} onClick={() => setSelectedChapter(Math.max(0, activeIndex - 1))} className="px-3 py-2 rounded-full border border-white/15 text-[11px] font-semibold text-slate-300 disabled:opacity-30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue">Previous</button>
                  <button type="button" disabled={activeIndex === chapters.length - 1} onClick={() => setSelectedChapter(Math.min(chapters.length - 1, activeIndex + 1))} className="px-3 py-2 rounded-full bg-white text-slate-900 text-[11px] font-bold disabled:opacity-30 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue">Next chapter</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
