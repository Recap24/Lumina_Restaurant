"use client";

import { useRef, ReactNode } from "react";
import { useInView, motion } from "motion/react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  className?: string;
  viewportMargin?: string;
}

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.5,
  className = '',
  viewportMargin = "-100px" // Triggers when the element comes 100px into the viewport visually
}: FadeInProps) {
  const ref = useRef(null);

  // once: true ensures it only animates the first time it enters the viewport
  const isInView = useInView(ref, { once: true, margin: viewportMargin as any });

  // Map directional strings to actual CSS algorithmic constraints
  const getDirectionalOffset = () => {
    switch (direction) {
      case 'up': return { y: 40, x: 0 };
      case 'down': return { y: -40, x: 0 };
      case 'left': return { y: 0, x: 40 };
      case 'right': return { y: 0, x: -40 };
      case 'none': return { y: 0, x: 0 };
    }
  };

  const initialTransform = getDirectionalOffset();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...initialTransform }}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, ...initialTransform }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1], // Custom Bézier curve representing a smooth decelerated ease block 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
