import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type ParallaxDirection = 'up' | 'left' | 'right' | 'scale';

interface ParallaxRevealProps {
  children: React.ReactNode;
  direction?: ParallaxDirection;
  scaleFrom?: number;
  distance?: number;
  delay?: number;
  className?: string;
}

export const ParallaxReveal: React.FC<ParallaxRevealProps> = ({
  children,
  direction = 'up',
  scaleFrom = 1,
  distance,
  delay = 0,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const resolvedDistance =
    distance ?? (direction === 'up' ? 16 : direction === 'left' || direction === 'right' ? 20 : 0);

  const initialX =
    direction === 'left' ? -resolvedDistance : direction === 'right' ? resolvedDistance : 0;
  const initialY = direction === 'up' ? resolvedDistance : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: initialX,
        y: initialY,
        scale: scaleFrom,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(delay, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
