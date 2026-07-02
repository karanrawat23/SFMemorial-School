import { Link } from 'react-router-dom';
import Button from './Button';

export default function PageHeader({
  title,
  description,
  action,
  backTo,
  backLabel = 'Back',
}) {
  return (
    <div className="flex flex-col gap-5 rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur xl:flex-row xl:items-end xl:justify-between">
      <div className="space-y-3">
        <h1 className="text-3xl font-display font-bold text-pine md:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
          {description}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {action}
        {backTo ? (
          <Button as={Link} to={backTo} variant="ghost">
            {backLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
