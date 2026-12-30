import { Reveal } from './Reveal';

export function SectionHeader({ eyebrow, title, highlight, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col max-w-2xl mb-12 md:mb-14 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-50 leading-[1.12]">
        {title}{' '}
        {highlight ? <span className="text-gradient">{highlight}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-[1.05rem] leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
