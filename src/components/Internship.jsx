import { Briefcase, Building2, Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Internship() {
  return (
    <section id="internship" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Hands-on"
          highlight="Industry Exposure"
          description="Practical internship experience listed on my resume."
        />

        <div className="space-y-6">
          {INTERNSHIPS.map((intern, idx) => (
            <Reveal key={intern.id} delay={idx * 90}>
              <article className="relative overflow-hidden glass-card glass-card-hover rounded-3xl p-7 sm:p-9 lg:p-10">
                {/* Gradient top accent strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-[80px]"
                />

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 p-[1.5px] shadow-[0_0_28px_-8px_rgba(56,189,248,0.65)]">
                      <span className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-[#071024] text-cyan-300">
                        <Briefcase className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </span>

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3 py-1 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {intern.status}
                      </span>

                      <h3 className="mt-3 text-2xl sm:text-[1.75rem] font-bold text-white tracking-tight">
                        {intern.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base text-slate-300">
                        <span className="inline-flex items-center gap-2 font-medium text-cyan-200">
                          <Building2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                          {intern.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                          {intern.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Period & Duration Pills */}
                  <div className="flex flex-wrap gap-3 lg:flex-col lg:items-end shrink-0">
                    <div className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-mono text-slate-200">
                      <Calendar className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                      <span>{intern.period}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-xl border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] text-purple-200">
                      <Clock className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
                      <span>Duration: {intern.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Metadata summary grid */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/10 pt-6">
                  <div className="rounded-2xl bg-white/[0.025] border border-white/6 px-4 py-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500">
                      Company
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{intern.company}</p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.025] border border-white/6 px-4 py-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500">
                      Duration
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{intern.duration}</p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.025] border border-white/6 px-4 py-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-500">
                      Completion Status
                    </p>
                    <p className="mt-1 text-sm font-semibold text-emerald-300">{intern.status}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
