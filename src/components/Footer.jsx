import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#02050e]/90 pt-14 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 p-[1.5px]">
                <span className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-[#060d1f] font-display text-sm font-bold text-white">
                  {PROFILE.initials}
                </span>
              </span>
              <div>
                <p className="font-display text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {PROFILE.name}
                </p>
                <p className="text-xs font-mono text-slate-400">{PROFILE.title}</p>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {PROFILE.location} · Open to {PROFILE.careerGoal} opportunities.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400 mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-slate-300 transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links (with clear placeholder notice) */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400 mb-4">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub (editable placeholder link)"
                aria-label="GitHub profile (placeholder link)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-cyan-200"
              >
                <Github className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn (editable placeholder link)"
                aria-label="LinkedIn profile (placeholder link)"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-blue-400/45 hover:bg-blue-500/10 hover:text-blue-200"
              >
                <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                title={PROFILE.email}
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-purple-200"
              >
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                title={PROFILE.phone}
                aria-label="Call phone number"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-emerald-400/45 hover:bg-emerald-500/10 hover:text-emerald-200"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
              GitHub &amp; LinkedIn links are editable placeholders in{' '}
              <code className="font-mono text-slate-400">src/data/portfolio.js</code>.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/8 pt-6 text-xs text-slate-500">
          <p>
            © {year} {PROFILE.name}. Built with React, Tailwind CSS &amp; Lucide Icons.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
