import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

const styles = {
  primary:
    'bg-pine text-white shadow-lg shadow-pine/15 hover:bg-pine2',
  accent:
    'bg-saffron text-pine shadow-lg shadow-saffron/20 hover:bg-safel',
  ghost:
    'border border-white/60 bg-white/70 text-pine hover:border-saffron/35 hover:text-pine2',
  subtle:
    'bg-mist text-pine hover:bg-white',
  danger:
    'bg-red-500 text-white shadow-lg shadow-red-500/20 hover:bg-red-600',
};

const Button = forwardRef(function Button(
  {
    className,
    variant = 'primary',
    as: Comp = 'button',
    children,
    ...props
  },
  ref
) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
    >
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2',
          styles[variant],
          className
        )}
        {...props}
      >
        {children}
      </Comp>
    </motion.div>
  );
});

export default Button;
