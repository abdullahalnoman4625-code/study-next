"use client";

import * as React from "react";
import { motion, useInView, type Variants } from "framer-motion";

/**
 * Reveal — a minimal, professional scroll-triggered reveal wrapper.
 * Children fade-up into view once, when the element first enters the viewport.
 *
 * Usage:
 *   <Reveal as="h2">Heading</Reveal>
 *   <Reveal delay={0.1}><Card /></Reveal>
 */
type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  as?: keyof React.JSX.IntrinsicElements;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.6,
  y = 24,
  once = true,
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // easeOutQuint — premium feel
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger — container that staggers the reveal of its children.
 * Each child must be a <StaggerItem>.
 */
export function Stagger({
  children,
  className,
  delay = 0,
  staggerChildren = 0.08,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: number;
  once?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount: 0.15 });

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren, delayChildren: delay },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerItem — child of <Stagger>. Fades up.
 */
export function StaggerItem({
  children,
  className,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
