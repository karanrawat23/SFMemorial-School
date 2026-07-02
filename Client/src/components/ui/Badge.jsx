import { cn } from '../../lib/cn';

const variants = {
  info: 'bg-mist text-pine',
  accent: 'bg-saffron/15 text-pine2',
  success: 'bg-emerald-500/15 text-emerald-700',
  danger: 'bg-red-500/15 text-red-700',
  warning: 'bg-amber-400/20 text-amber-800',
  dark: 'bg-pine text-white',
};

export default function Badge({ children, variant = 'info', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
