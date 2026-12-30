import { ArrowUpRight, FolderGit2, Github, Info, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Featured"
          highlight="Project Slots"
          description="These cards are intentional placeholders reserved for real projects. No projects have been fabricated — replace them in src/data/portfolio.js with your GitHub repositories."
        />

        {/* Clear transparent placeholder notice */}
        <Reveal className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-500/[0.06] px-5 py-3.5 text-sm text-cyan-100/90">
            <Info className="h-4.5 w-4.5 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>
              <strong>Editable Placeholders:</strong> Update each project title, description, tech
              tags, and GitHub link in{' '}
              <code className="rounded bg-slate-950/70 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                src/data/portfolio.js
              </code>{' '}
              when your real projects are ready to publish.
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 80}>
              <article className="group h-full glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col">
                {/* Wireframe / blueprint header graphic */}
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-[#07122a] via-[#0b1530] to-[#121030] border-b border-white/8 flex items-center justify-center">
                  <div className="bg-grid-pattern absolute inset-0 opacity-75" aria-hidden="true" />
                  <div
                    aria-hidden="true"
                    className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/18 blur-2xl transition-opacity duration-300 group-hover:opacity-90 opacity-60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-purple-500/18 blur-2xl"
                  />

                  <div className="relative flex flex-col items-center gap-2 text-center px-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-cyan-400/40 bg-slate-950/60 text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                      <FolderGit2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                      Slot {project.slot} · {project.category}
                    </span>
                  </div>

                  {project.isPlaceholder ? (
                    <span className="absolute top-3.5 right-3.5 rounded-full border border-amber-400/30 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-200">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          <Layers className="h-3 w-3 text-cyan-400/80" aria-hidden="true" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-cyan-100"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Link (Placeholder)
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-slate-500">Demo TBD</span>
                    )}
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
