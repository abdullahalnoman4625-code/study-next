"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * CursorGlow — a soft, premium cursor-following glow rendered at the root
 * layer (fixed, behind everything except on hover targets).
 *
 * Design intent:
 *  - A subtle 380px radial gradient (brand-tinted) that trails the cursor
 *    with a small spring lag (gives a "comet" feel without being distracting)
 *  - Stays at z-0 so it never blocks clicks or obscures content
 *  - Hidden on touch devices / reduced-motion users
 *  - Grows slightly when hovering interactive elements ([data-cursor="glow"])
 *
 * Use by mounting once near the root of the public site:
 *   <CursorGlow />
 */
export function CursorGlow() {
  const [enabled, setEnabled] = React.useState(false);

  // Raw mouse position (top-left of viewport)
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);

  // Smoothed (springs) — trailing effect
  const sx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 28, mass: 0.6 });

  // Scale spring — pulses on hover over interactive elements
  const scale = useSpring(1, { stiffness: 250, damping: 25 });

  React.useEffect(() => {
    // Skip on touch / reduced-motion
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);

      // Check if hovering something that wants the larger glow
      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="glow"]'
      );
      scale.set(interactive ? 1.6 : 1);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, scale]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[1] hidden lg:block"
      style={{
        x: sx,
        y: sy,
        scale,
        // Center the 380px glow on the cursor
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <div
        className="h-[380px] w-[380px] rounded-full opacity-30 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.51 0.21 25 / 0.25) 0%, oklch(0.78 0.14 80 / 0.10) 35%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
