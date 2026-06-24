"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — a thin gradient bar fixed to the top of the viewport
 * that fills as the user scrolls down the page. Pure decorative premium touch.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand via-gold to-brand"
      aria-hidden="true"
    />
  );
}
