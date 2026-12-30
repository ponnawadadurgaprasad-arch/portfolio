import { useState } from 'react';
import { BarChart3, BrainCircuit, CheckCircle2, Code2, Database, Sparkles } from 'lucide-react';
import { SKILLS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  Code2,
  Database,
  BrainCircuit,
  Sparkles,
  BarChart3,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState(SKILLS[0].id);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 rounded-full bg-purple-600/12 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Areas of"
          highlight="Expertise"
          description="Key technical domains listed on my resume. Select any card to highlight its focus area — no fabricated proficiency percentages."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] ?? Code2;
            const isSelected = selectedId === skill.id;

            return (
              <Reveal key={skill.id} delay={idx * 70}>
                <button
                  type="button"
                  onClick={() => setSelectedId(skill.id)}
                  aria-pressed={isSelected}
                  className={`group w-full h-full text-left glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer ${
                    skill.glow
                  } ${
                    isSelected
                      ? 'border-cyan-400/50 bg-gradient-to-br from-cyan-500/[0.1] via-slate-900/75 to-purple-500/[0.1] shadow-[0_0_36px_-14px_rgba(34,211,238,0.45)]'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${skill.gradient} p-[1.2px] shadow-lg transition-transform duration-300 group-hover:scale-105`}
                      >
                        <span className="flex h-full w-full items-center justify-center rounded-[14.8px] bg-[#071024] text-slate-50">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-300">
                        {isSelected ? (
                          <CheckCircle2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                        ) : null}
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {skill.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {skill.summary}
                    </p>
                  </div>

                  {/* Animated non-percentage gradient accent bar */}
                  <div className="mt-6 pt-4 border-t border-white/8">
                    <div className="flex items-center justify-between text-[11px] font-mono mb-2.5">
                      <span className="text-slate-400">Focus</span>
                      <span className={isSelected ? 'text-cyan-200' : 'text-slate-300'}>
                        {skill.focus}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden"
                    >
                      <div
                        className={`skill-bar-shimmer h-full w-full rounded-full bg-gradient-to-r ${skill.gradient} ${
                          isSelected ? 'opacity-100' : 'opacity-65 group-hover:opacity-95'
                        } transition-opacity duration-300`}
                      />
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}

          {/* Subtle complementary note card to balance 3-column grid cleanly */}
          <Reveal delay={SKILLS.length * 70}>
            <div className="h-full rounded-3xl border border-dashed border-white/15 bg-slate-900/30 p-6 sm:p-7 flex flex-col justify-center items-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-purple-200">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Continuous Learning
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">
                Always growing through practice
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Passionate about learning new technologies, analyzing data, and developing
                solutions to real-world problems. Additional tools and frameworks will be added
                as I build projects.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
