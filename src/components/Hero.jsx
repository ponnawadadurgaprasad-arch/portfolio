import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ChevronDown,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Target,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { NeuralBackground } from './NeuralBackground';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(PROFILE.rotatingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedText(PROFILE.rotatingRoles[0]);
      return undefined;
    }

    const fullText = PROFILE.rotatingRoles[roleIndex];
    let timer;

    if (!isDeleting && displayedText === fullText) {
      timer = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    } else {
      const step = isDeleting ? 34 : 62;
      timer = window.setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? fullText.slice(0, prev.length - 1) : fullText.slice(0, prev.length + 1)
        );
      }, step);
    }

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 h-[380px] w-[380px] rounded-full bg-purple-600/16 blur-[115px]"
      />
      <NeuralBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: primary intro */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-slate-900/70 px-4 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md shadow-[0_0_24px_-8px_rgba(34,211,238,0.4)]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Open to Internships &amp; Entry-Level Data Science Roles
          </div>

          <p className="mt-6 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-400">
            Hello, I&apos;m
          </p>

          <h1 className="mt-2.5 text-4xl sm:text-6xl xl:text-[4.1rem] font-bold tracking-tight text-white leading-[1.06]">
            {PROFILE.firstName}{' '}
            <span className="block sm:inline text-gradient">{PROFILE.highlightName}</span>
          </h1>

          {/* Rotating subtitle */}
          <div className="mt-5 flex min-h-[2rem] items-center gap-2 font-display text-lg sm:text-2xl font-medium text-slate-200">
            <span className="text-cyan-400 font-mono text-base sm:text-lg" aria-hidden="true">
              &gt;_
            </span>
            <span>{displayedText}</span>
            <span
              className="inline-block h-5 w-[2px] bg-cyan-400 animate-cursor"
              aria-hidden="true"
            />
          </div>

          <p className="mt-5 max-w-xl text-base sm:text-[1.06rem] leading-relaxed text-slate-400">
            {PROFILE.about}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_-8px_rgba(56,189,248,0.65)] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5"
            >
              View Projects
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.resume.path}
              download={PROFILE.resume.fileName}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/70 px-5.5 py-3.5 text-sm font-semibold text-cyan-100 backdrop-blur-md transition-all duration-200 hover:border-cyan-300/60 hover:bg-cyan-500/10 hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-purple-400/40 hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          {/* Quick factual meta strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-blue-400" aria-hidden="true" />
              B.Tech AI &amp; DS · Expected 2027
            </span>
            <span className="hidden sm:inline text-slate-700" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-2">
              <Target className="h-4 w-4 text-purple-400" aria-hidden="true" />
              {PROFILE.careerGoal}
            </span>
          </div>
        </div>

        {/* Right column: Factual AI & DS identity card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md animate-float-slow">
            {/* Soft aura behind card */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-500/35 via-blue-500/20 to-purple-500/35 blur-2xl opacity-70"
            />

            <div className="relative rounded-[26px] glass-card p-6 sm:p-7 border border-white/12 overflow-hidden">
              {/* Top corner accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
              />

              {/* Profile photo orb with graceful monogram fallback */}
              <div className="flex flex-col items-center text-center">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#3b82f6,#a855f7,transparent_78%,#22d3ee)] animate-spin-slow p-[2.5px]"
                  >
                    <div className="h-full w-full rounded-full bg-[#060d1f]" />
                  </div>
                  <div className="relative flex h-[132px] w-[132px] flex-col items-center justify-center overflow-hidden rounded-full border-2 border-[#060d1f] bg-gradient-to-br from-slate-900 via-[#081229] to-slate-950 shadow-[0_0_32px_-8px_rgba(34,211,238,0.45)]">
                    {PROFILE.photo && !photoError ? (
                      <img
                        src={PROFILE.photo}
                        alt={PROFILE.photoAlt || PROFILE.name}
                        width={132}
                        height={132}
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <>
                        <span className="font-display text-3xl font-bold tracking-wider text-gradient">
                          {PROFILE.initials}
                        </span>
                        <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
                          AI · DS
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-white">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-slate-400">{PROFILE.title}</p>
              </div>

              {/* Verified profile summary rows */}
              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-3.5 py-2.5 border border-white/6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Institute
                  </span>
                  <span className="text-right font-medium text-slate-100">
                    NBKR IST · 7.0 CGPA
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-3.5 py-2.5 border border-white/6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Internship
                  </span>
                  <span className="text-right font-medium text-slate-100">
                    Codtech IT Solutions (8 Wks)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-3.5 py-2.5 border border-white/6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Certification
                  </span>
                  <span className="text-right font-medium text-slate-100">
                    NPTEL · IIIT Hyderabad
                  </span>
                </div>
              </div>

              {/* Core stack pills */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['Python', 'SQL', 'Machine Learning', 'AI & DS'].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-500/8 px-3 py-1 font-mono text-[11px] text-cyan-200"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Me section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-cyan-300"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
