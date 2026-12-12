import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { CalendarDays, Mail, MessageSquare, FileText, Bell, MessagesSquare, CheckCircle2, ListTodo, FolderKanban, Users } from 'lucide-react';

const fragments = [
  { id: 'chat', label: 'Team chat', detail: 'Decisions buried in conversations', icon: MessagesSquare, desktop: 'left-[5%] top-[18%]', mobile: 'left-[1%] top-[14%]', dx: -210, dy: -120, rotate: -12 },
  { id: 'calendar', label: 'Calendar', detail: 'Schedules competing for attention', icon: CalendarDays, desktop: 'right-[5%] top-[15%]', mobile: 'right-[1%] top-[14%]', dx: 210, dy: -120, rotate: 12 },
  { id: 'documents', label: 'Documents', detail: 'Context spread across files', icon: FileText, desktop: 'left-[0%] top-[53%]', mobile: 'left-[1%] top-[43%]', dx: -235, dy: 0, rotate: -9 },
  { id: 'meetings', label: 'Meeting notes', detail: 'Actions lost after the meeting', icon: MessageSquare, desktop: 'right-[0%] top-[53%]', mobile: 'right-[1%] top-[43%]', dx: 235, dy: 0, rotate: 9 },
  { id: 'notifications', label: 'Notifications', detail: 'Constant interruptions', icon: Bell, desktop: 'left-[13%] bottom-[5%]', mobile: 'left-[1%] bottom-[8%]', dx: -175, dy: 120, rotate: 10 },
  { id: 'email', label: 'Email', detail: 'Important details in long threads', icon: Mail, desktop: 'right-[13%] bottom-[5%]', mobile: 'right-[1%] bottom-[8%]', dx: 175, dy: 120, rotate: -10 }
] as const;

const OrbitFragment = ({ fragment, progress, reduceMotion, mobile = false }: {
  fragment: typeof fragments[number];
  progress: MotionValue<number>;
  reduceMotion: boolean;
  mobile?: boolean;
}) => {
  const x = useTransform(progress, [0, 0.16, 0.36, 0.54, 0.76, 1], [0, fragment.dx * 0.48, fragment.dx * 0.3, fragment.dx * 0.12, 0, 0]);
  const y = useTransform(progress, [0, 0.16, 0.36, 0.54, 0.76, 1], [0, fragment.dy * 0.48, fragment.dy * 0.3, fragment.dy * 0.12, 0, 0]);
  const rotate = useTransform(progress, [0, 0.18, 0.42, 0.58, 0.78, 1], [fragment.rotate, fragment.rotate * 2.1, fragment.rotate * 1.35, fragment.rotate * 0.7, 0, 0]);
  const scale = useTransform(progress, [0, 0.18, 0.42, 0.58, 0.78, 1], [1, 1.09, 1.04, 0.92, 0.48, 0.34]);
  const opacity = useTransform(progress, [0, 0.2, 0.48, 0.62, 0.8, 0.92, 1], [1, 1, 0.96, 0.82, 0.22, 0, 0]);
  const Icon = fragment.icon;

  return (
    <motion.div
      style={reduceMotion ? undefined : { x, y, rotate, scale, opacity }}
      className={`absolute z-20 w-[46%] max-w-[210px] sm:w-[32%] lg:w-[23%] ${mobile ? fragment.mobile : fragment.desktop}`}
    >
      <div className="rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_14px_40px_rgba(15,23,42,0.11)] backdrop-blur-md sm:rounded-[20px] sm:p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 sm:h-9 sm:w-9">
            <Icon size={17} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-slate-900 sm:text-[13px]">{fragment.label}</p>
            <p className="mt-0.5 hidden text-[10px] leading-snug text-slate-500 sm:block">{fragment.detail}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const TheProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  const workspaceOpacity = useTransform(scrollYProgress, [0, 0.34, 0.48, 0.58, 0.76, 1], [0.12, 0.12, 0.16, 0.28, 1, 1]);
  const workspaceScale = useTransform(scrollYProgress, [0, 0.42, 0.56, 0.72, 0.84, 1], [0.7, 0.74, 0.76, 1.06, 1, 1]);
  const workspaceY = useTransform(scrollYProgress, [0, 0.56, 0.76, 1], [42, 30, -8, 0]);
  const chaosOpacity = useTransform(scrollYProgress, [0, 0.22, 0.48, 0.62, 0.82, 1], [0.38, 0.46, 0.42, 0.24, 0.04, 0]);

  return (
    <section
      id="fundamental-problem"
      ref={sectionRef}
      className="relative isolate w-full bg-[#F7F8FA]"
      style={{ minHeight: reduceMotion ? undefined : '155vh' }}
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden py-16 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(59,130,246,0.12),transparent_30%),radial-gradient(circle_at_82%_72%,rgba(139,92,246,0.10),transparent_32%)]" />
          <motion.div style={reduceMotion ? undefined : { opacity: chaosOpacity }} className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:38px_38px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[820px] text-center">
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              The fundamental problem
            </motion.span>
            <h2 className="text-balance text-[clamp(36px,5.2vw,66px)] font-bold leading-[1.04] tracking-[-0.045em] text-slate-950">
              The world is too noisy to think.
            </h2>
            <p className="mx-auto mt-5 max-w-[650px] text-[15px] leading-[1.75] text-slate-600 sm:text-[18px]">
              Decisions, updates, tasks, and context orbit across too many places. The real cost is the attention lost trying to connect them.
            </p>
          </div>

          <div className="relative mx-auto mt-8 h-[390px] max-w-[1000px] sm:mt-10 sm:h-[440px] lg:h-[470px]">
            <motion.div
              aria-hidden="true"
              style={reduceMotion ? undefined : { opacity: chaosOpacity }}
              className="absolute left-1/2 top-1/2 z-0 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-slate-300 sm:h-[340px] sm:w-[340px] lg:h-[390px] lg:w-[390px]"
            />
            {fragments.map((fragment) => (
              <OrbitFragment key={fragment.id} fragment={fragment} progress={scrollYProgress} reduceMotion={!!reduceMotion} />
            ))}

            <motion.div
              style={reduceMotion ? undefined : { opacity: workspaceOpacity, scale: workspaceScale, y: workspaceY }}
              className="absolute left-1/2 top-1/2 z-10 w-[min(72%,420px)] -translate-x-1/2 -translate-y-1/2"
            >
              <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.18)] sm:rounded-[30px]">
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">One shared workspace</span>
                  </div>
                  <span className="text-[9px] font-semibold text-emerald-600">IN SYNC</span>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Project overview</p>
                      <h3 className="mt-1 text-[18px] font-bold tracking-tight text-slate-950 sm:text-[21px]">Everything in context.</h3>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
                      <FolderKanban size={19} />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                      <ListTodo size={16} className="shrink-0 text-sky-600" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-slate-800">Project tasks</p>
                        <p className="text-[10px] text-slate-500">Clear owners and next steps</p>
                      </div>
                      <CheckCircle2 size={15} className="text-emerald-500" />
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                      <Users size={16} className="shrink-0 text-violet-600" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-slate-800">Team coordination</p>
                        <p className="text-[10px] text-slate-500">Shared visibility and progress</p>
                      </div>
                      <CheckCircle2 size={15} className="text-emerald-500" />
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                      <CalendarDays size={16} className="shrink-0 text-amber-600" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-slate-800">Decisions and timelines</p>
                        <p className="text-[10px] text-slate-500">The right context, together</p>
                      </div>
                      <CheckCircle2 size={15} className="text-emerald-500" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5">
                  <span className="text-[10px] font-semibold text-slate-400">Less hunting. More progress.</span>
                  <span className="text-[10px] font-bold text-slate-900">ECHOTECH</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.p
            style={reduceMotion ? undefined : { opacity: workspaceOpacity }}
            className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400"
          >
            From scattered noise to shared clarity
          </motion.p>
        </div>
      </div>
    </section>
  );
};
