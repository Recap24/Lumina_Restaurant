"use client";

import { useRef, ReactNode } from "react";
import { useInView, motion } from "motion/react";

// The parent wrapper that coordinates the timing logic of its nested children
interface StaggerGroupProps {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
  viewportMargin?: string;
}

export function StaggerGroup({
  children,
  staggerDelay = 0.1,
  className = '',
  viewportMargin = "-100px"
}: StaggerGroupProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: viewportMargin as any });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay, // Core logic delaying mapping renders cascading down trees
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants as any}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Any module sitting inside <StaggerGroup> MUST be wrapped with <StaggerItem> to receive the delay hook natively.
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <motion.div variants={itemVariants as any} className={className}>
      {children}
    </motion.div>
  );
}
