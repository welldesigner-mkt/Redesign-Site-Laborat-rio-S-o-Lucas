import React from 'react';
import { m, useReducedMotion } from 'motion/react';

export type ParallaxDirection = 'up' | 'left' | 'right';

interface ParallaxRevealProps {
  children: React.ReactNode;
  direction?: ParallaxDirection;
  delay?: number;
  className?: string;
}

export const ParallaxReveal: React.FC<ParallaxRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === 'left' ? -14 : direction === 'right' ? 14 : 0;
  const initialY = direction === 'up' ? 12 : 0;

  return (
    <m.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.34,
        delay: Math.min(delay, 0.12),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
};
