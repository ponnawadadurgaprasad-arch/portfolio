import { Compass, GraduationCap, Languages, MapPin, Target, User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHTS = [
  {
    icon: MapPin,
    label: 'Location',
    value: PROFILE.location,
    accent: 'text-cyan-300 bg-cyan-500/12 border-cyan-400/20',
  },
  {
    icon: GraduationCap,
    label: 'Specialization',
    value: 'AI & Data Science (B.Tech)',
    accent: 'text-blue-300 bg-blue-500/12 border-blue-400/20',
  },
  {
    icon: Target,
    label: 'Career Goal',
    value: PROFILE.careerGoal,
    accent: 'text-purple-300 bg-purple-500/12 border-purple-400/20',
  },
  {
    icon: Compass,
    label: 'Expected Graduation',
    value: '2027 · 7.0 CGPA',
    accent: 'text-sky-300 bg-sky-500/12 border-sky-400/20',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Turning curiosity into"
          highlight="data-driven solutions"
          description="An introduction to my academic focus, strengths, and career direction in Artificial Intelligence and Data Science."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Bio & Career Objective */}
          <Reveal className="lg:col-span-7 flex flex-col gap-6">
            <div className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9 h-full">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <User className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-semibold text-white">Who I Am</h3>
              </div>

              <p className="text-base sm:text-[1.08rem] leading-[1.82] text-slate-300">
                {PROFILE.about}
              </p>

              {/* Career Objective box */}
              <div className="mt-7 rounded-2xl border border-purple-400/20 bg-gradient-to-br from-blue-500/10 via-slate-900/60 to-purple-500/10 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-purple-300 mb-2">
                  <Target className="h-3.5 w-3.5" aria-hidden="true" />
                  Career Objective
                </div>
                <p className="text-base font-medium text-slate-100 leading-relaxed">
                  Seeking an{' '}
                  <span className="text-cyan-300 font-semibold">{PROFILE.careerGoal}</span>{' '}
                  opportunity to apply my foundation in Python, SQL, and Machine Learning while
                  contributing to practical, real-world data solutions and continuing to learn.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Key facts & languages */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.label} delay={idx * 70}>
                    <div className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-4.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm sm:text-[0.95rem] font-semibold text-slate-100 truncate">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Languages card */}
            <Reveal delay={280}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <Languages className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-white">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                        aria-hidden="true"
                      />
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
