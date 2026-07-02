import { useEffect, useState } from 'react';

export default function AnimatedCounter({ value, duration = 800, formatter }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const numericValue = Number(value) || 0;
    let frame;
    const startedAt = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numericValue * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, value]);

  return formatter ? formatter(display) : display.toLocaleString();
}
