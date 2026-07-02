import { cn } from '../../lib/cn';

export function TableShell({ children, className = '' }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[28px] border border-white/70 bg-white/85 shadow-soft backdrop-blur',
        className
      )}
    >
      {children}
    </div>
  );
}

export function TableHeader({ title, meta, action }) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-100 px-6 py-5 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="text-xl font-display font-bold text-pine">{title}</h3>
        {meta ? <p className="mt-1 text-sm text-slate-500">{meta}</p> : null}
      </div>
      {action}
    </div>
  );
}
