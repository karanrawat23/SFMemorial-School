import { cn } from '../../lib/cn';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  action = null,
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'mx-auto max-w-3xl text-center md:items-center',
        className
      )}
    >
      <div className={cn('space-y-4', align === 'center' && 'mx-auto')}>
        {eyebrow ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.24em] text-saffron shadow-soft backdrop-blur">
            {eyebrow}
          </span>
        ) : null}
        <div className="space-y-3">
          <h2 className="text-4xl font-display font-bold text-pine md:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {action}
    </div>
  );
}
