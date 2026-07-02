import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

export default function SurfaceCard({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.25 }}
      className={cn(
        'rounded-[28px] border border-white/70 bg-white/80 shadow-soft backdrop-blur-xl',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
