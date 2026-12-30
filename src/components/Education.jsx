import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-[110px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          highlight="Timeline"
          description="My academic journey building a foundation in Computer Science, Artificial Intelligence, and Data Science."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical gradient timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-3 bottom-3 w-px bg-gradient-to-b from-cyan-400/70 via-blue-500/45 to-purple-500/20"
          />

          <ol className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <Reveal as="li" key={item.id} delay={idx * 90} className="relative pl-14 sm:pl-20">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-1.5 sm:left-3.5 top-6 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${item.accent} p-[1.5px] shadow-[0_0_20px_-2px_rgba(56,189,248,0.55)]`}
                >
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-[#060d1f]">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </span>
                </span>

                <article className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} p-[1px]`}
                      >
                        <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#081229] text-cyan-200">
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </span>
                      <div>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] border ${
                            item.status === 'Pursuing'
                              ? 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                              : 'border-white/12 bg-white/5 text-slate-300'
                          }`}
                        >
                          {item.status}
                        </span>
                        <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-white leading-snug">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-medium text-slate-300">
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        {item.period}
                      </span>

                      {item.scoreValue ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/12 px-3 py-1 font-mono text-xs font-semibold text-purple-200">
                          <Award className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                          {item.scoreValue}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {item.location ? (
                    <div className="mt-4 pt-4 border-t border-white/8 flex items-center gap-2 text-sm text-slate-400">
                      <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>{item.location}</span>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
