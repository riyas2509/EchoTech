import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarDays, Mail, MessageSquare, FileText, Bell, MessagesSquare, ArrowDown, Check, RotateCcw, Sparkles } from 'lucide-react';

const fragments = [
  { id: 'chat', source: 'TEAM CHAT', title: 'A decision buried in chat', detail: '“Let’s move the launch review to Thursday.”', icon: MessagesSquare, tone: 'blue' },
  { id: 'calendar', source: 'CALENDAR', title: 'Two things at once', detail: 'Design review overlaps with the project sync.', icon: CalendarDays, tone: 'amber' },
  { id: 'document', source: 'DOCUMENT', title: 'Feedback without an owner', detail: '“Can someone take another look at section three?”', icon: FileText, tone: 'violet' },
  { id: 'meeting', source: 'MEETING NOTES', title: 'An action item goes missing', detail: 'The team agreed on a next step, but nobody logged it.', icon: MessageSquare, tone: 'rose' },
  { id: 'notifications', source: 'NOTIFICATIONS', title: 'Attention pulled in six directions', detail: 'Updates arrive across different tools and channels.', icon: Bell, tone: 'slate' },
  { id: 'email', source: 'EMAIL', title: 'Important context in a long thread', detail: 'The latest requirement is hidden in a forwarded reply.', icon: Mail, tone: 'teal' }
] as const;

const toneStyles: Record<string, string> = {
  blue: 'border-sky-200 bg-sky-50/90 text-sky-700',
  amber: 'border-amber-200 bg-amber-50/90 text-amber-700',
  violet: 'border-violet-200 bg-violet-50/90 text-violet-700',
  rose: 'border-rose-200 bg-rose-50/90 text-rose-700',
  slate: 'border-slate-200 bg-slate-50 text-slate-700',
  teal: 'border-teal-200 bg-teal-50/90 text-teal-700'
};

export const TheProblemSection: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const [gatheredIds, setGatheredIds] = useState<string[]>([]);
  const gatheredCount = gatheredIds.length;
  const clarity = useMemo(() => Math.round((gatheredCount / fragments.length) * 100), [gatheredCount]);
  const allGathered = gatheredCount === fragments.length;

  const toggleFragment = (id: string) => {
    setGatheredIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const gatherAll = () => setGatheredIds(allGathered ? [] : fragments.map((fragment) => fragment.id));

  return (
    <section id="fundamental-problem" className="relative isolate w-full overflow-hidden bg-[#F7F8FA] py-20 sm:py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_15%_20%,rgba(59,130,246,0.10),transparent_28%),radial-gradient(circle_at_85%_75%,rgba(139,92,246,0.09),transparent_30%)]" />
        <div className="absolute inset-0 opacity-[0.22] bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:34px_34px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto mb-10 max-w-[820px] text-center sm:mb-14">
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            The fundamental problem
          </motion.span>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="text-balance text-[clamp(36px,5.2vw,66px)] font-bold leading-[1.04] tracking-[-0.045em] text-slate-950"
          >
            The world is too noisy to think.
          </motion.h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.12 }}
            className="mx-auto mt-5 max-w-[650px] text-[15px] leading-[1.75] text-slate-600 sm:text-[18px]"
          >
            Decisions, updates, tasks, and context are scattered across too many places. The real cost is not just more tools — it is the attention lost trying to connect them.
          </motion.p>
        </div>

        <div className="mb-7 flex flex-col gap-4 rounded-[26px] border border-slate-200/90 bg-white/85 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.06)] backdrop-blur sm:mb-9 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex items-center gap-4">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <Sparkles size={23} />
              <motion.span
                aria-hidden="true"
                className="absolute -inset-1 rounded-[19px] border border-sky-400/50"
                animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Try the interaction</p>
              <h3 className="mt-1 text-[16px] font-bold text-slate-900 sm:text-[18px]">Bring the scattered context together.</h3>
              <p className="mt-1 text-[12px] leading-relaxed text-slate-500">Select individual fragments, or gather them all at once.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:min-w-[250px] sm:justify-end">
            <div className="min-w-0 flex-1 sm:flex-none">
              <div className="mb-1.5 flex items-center justify-between gap-3 text-[10px] font-semibold text-slate-500">
                <span>Context gathered</span>
                <span className="tabular-nums text-slate-800">{gatheredCount}/{fragments.length}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 sm:w-[130px]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500"
                  animate={{ width: `${clarity}%` }}
                  transition={{ type: 'spring', stiffness: 90, damping: 18 }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={gatherAll}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-slate-950 px-4 text-[12px] font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              {allGathered ? <><RotateCcw size={14} /> Reset</> : <><Sparkles size={14} /> Gather all</>}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {fragments.map((fragment, index) => {
            const Icon = fragment.icon;
            const isGathered = gatheredIds.includes(fragment.id);
            return (
              <motion.button
                key={fragment.id}
                type="button"
                layout
                onClick={() => toggleFragment(fragment.id)}
                aria-pressed={isGathered}
                initial={reduceMotion ? false : { opacity: 0, y: 26, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                whileHover={reduceMotion ? undefined : { y: -5, scale: 1.015, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
                whileTap={{ scale: 0.985 }}
                animate={{
                  opacity: isGathered ? 0.72 : 1,
                  scale: isGathered ? 0.985 : 1,
                  y: 0,
                  rotate: 0
                }}
                transition={{ layout: { type: 'spring', stiffness: 260, damping: 24 }, duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : (index % 3) * 0.07 }}
                className={`group relative min-h-[158px] overflow-hidden rounded-[22px] border p-5 text-left shadow-[0_8px_30px_rgba(15,23,42,0.045)] transition-shadow hover:shadow-[0_18px_42px_rgba(15,23,42,0.10)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${isGathered ? 'border-emerald-200 bg-white' : 'border-slate-200 bg-white'}`}
              >
                <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-slate-100/80 blur-2xl transition-colors group-hover:bg-sky-100" />
                <div className="relative flex items-start justify-between gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${toneStyles[fragment.tone]}`}>
                    <Icon size={18} />
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] ${isGathered ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                    {isGathered ? <><Check size={11} /> IN SHARED VIEW</> : fragment.source}
                  </span>
                </div>
                <div className="relative mt-5">
                  <h4 className={`text-[15px] font-bold tracking-tight ${isGathered ? 'text-slate-500' : 'text-slate-900'}`}>{fragment.title}</h4>
                  <p className="mt-1.5 text-[12px] leading-[1.65] text-slate-500">{fragment.detail}</p>
                </div>
                <div className="relative mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-[10px] font-semibold text-slate-400">{isGathered ? 'Added to shared context' : 'Tap to bring into view'}</span>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${isGathered ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-900 group-hover:text-white'}`}>
                    {isGathered ? <Check size={13} /> : <ArrowDown size={13} />}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 sm:flex-row sm:items-center"
          animate={{ borderColor: allGathered ? '#A7F3D0' : '#E2E8F0' }}
        >
          <div>
            <p className="text-[12px] font-bold text-slate-800">
              {allGathered ? 'The fragments are now in one shared view.' : gatheredCount > 0 ? `${gatheredCount} fragment${gatheredCount === 1 ? '' : 's'} brought into focus.` : 'One workspace. Less context hunting.'}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              This is an illustrative interaction about fragmented work — not a live product demo or a claim that EchoTech automatically connects these tools.
            </p>
          </div>
          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Noise → Clarity</span>
        </motion.div>
      </div>
    </section>
  );
};
