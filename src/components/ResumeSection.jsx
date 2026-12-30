import { Download, ExternalLink, FileText, Info } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ResumeSection() {
  return (
    <section id="resume" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/25 bg-gradient-to-br from-[#07142e] via-[#0c1430] to-[#170f30] p-8 sm:p-11 lg:p-12 shadow-[0_24px_70px_-25px_rgba(34,211,238,0.3)]">
            {/* Ambient orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-cyan-500/20 blur-[95px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-purple-500/25 blur-[95px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/12 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </span>

                <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                  Ready for a quick <span className="text-gradient">overview?</span>
                </h2>

                <p className="mt-3 text-base text-slate-300 leading-relaxed">
                  Download a formatted resume summary for{' '}
                  <strong className="text-white">{PROFILE.name}</strong> covering education,
                  skills, internship, and NPTEL certification.
                </p>

                <p className="mt-4 inline-flex items-start gap-2 rounded-xl border border-white/10 bg-slate-950/45 px-3.5 py-2.5 text-xs text-slate-300">
                  <Info className="h-4 w-4 shrink-0 text-cyan-300 mt-0.5" aria-hidden="true" />
                  <span>{PROFILE.resume.note}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <a
                  href={PROFILE.resume.path}
                  download={PROFILE.resume.fileName}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(56,189,248,0.65)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
                >
                  <Download className="h-4.5 w-4.5" aria-hidden="true" />
                  Download Resume (PDF)
                </a>

                <a
                  href={PROFILE.resume.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/45 hover:bg-white/10"
                >
                  Preview PDF
                  <ExternalLink className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
