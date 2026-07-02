import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import { cn } from '../../lib/cn';

export default function StatCard({
  title,
  value,
  note,
  icon: Icon,
  accent = 'from-pine to-pine2',
  iconClassName = '',
  formatter,
  className = '',
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn(
        'rounded-[24px] border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-3xl font-display font-bold text-pine md:text-4xl">
            <AnimatedCounter value={value} formatter={formatter} />
          </p>
          {note ? <p className="text-xs text-slate-500">{note}</p> : null}
        </div>
        {Icon ? (
          <div
            className={cn(
              `flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`,
              iconClassName
            )}
          >
            <Icon size={22} />
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
