import Button from './Button';

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[28px] border border-dashed border-slate-200 bg-white/70 px-6 py-14 text-center">
      {icon ? (
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-mist text-pine">
          {icon}
        </div>
      ) : null}
      <div className="space-y-2">
        <h3 className="text-xl font-display font-bold text-pine">{title}</h3>
        <p className="max-w-md text-sm leading-7 text-slate-500">{description}</p>
      </div>
      {actionLabel && onAction ? (
        <Button variant="ghost" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
