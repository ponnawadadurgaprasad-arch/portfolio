import { Award, Building2, Calendar, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/4 h-72 w-72 rounded-full bg-purple-600/12 blur-[110px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified"
          highlight="Credentials"
          description="Academic certification showcasing continued learning beyond the classroom."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal
              key={cert.id}
              delay={idx * 90}
              className={CERTIFICATIONS.length === 1 ? 'lg:col-span-2 max-w-4xl w-full' : ''}
            >
              <article className="relative overflow-hidden glass-card glass-card-hover rounded-3xl p-7 sm:p-9">
                {/* Certificate frame inner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[20px] border border-white/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-blue-500/12 blur-[90px]"
                />

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4 sm:gap-5">
                    {/* Credential Seal */}
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 via-blue-500 to-cyan-400 p-[1.5px] shadow-[0_0_32px_-8px_rgba(168,85,247,0.65)]">
                      <div className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-[#071024] text-cyan-200">
                        <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                      </div>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-cyan-200">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {cert.provider}
                      </span>

                      <h3 className="mt-3 text-2xl sm:text-[1.65rem] font-bold text-white leading-snug">
                        {cert.title}
                      </h3>

                      <p className="mt-2 inline-flex items-center gap-2 text-base font-medium text-purple-200">
                        <Building2 className="h-4 w-4 text-purple-400" aria-hidden="true" />
                        {cert.institution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Duration & Dates */}
                <div className="relative mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs sm:text-sm text-slate-200">
                    <Clock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    Duration: {cert.duration}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs sm:text-sm text-slate-200">
                    <Calendar className="h-4 w-4 text-purple-400" aria-hidden="true" />
                    {cert.period}
                  </span>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:ml-auto inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
                    >
                      Verify Certificate
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
