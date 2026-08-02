"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * CursorGlow — a premium cursor-following glow rendered at the root layer.
 *
 * Two-layer design for a richer "round" effect:
 *  1. OUTER halo — large 600px soft brand-tinted glow that trails the cursor
 *     with a spring lag (gives a "comet" feel)
 *  2. INNER core — tighter 160px brighter glow that follows more snappily,
 *     giving a clear "round" highlight right at the cursor
 *
 * Both layers scale up when hovering interactive elements (buttons, links).
 * Hidden on touch devices and reduced-motion users.
 *
 * Mount once near the root of the public site:
 *   <CursorGlow />
 */
export function CursorGlow() {
  const [enabled, setEnabled] = React.useState(false);

  // Raw mouse position
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);

  // OUTER halo — slower, heavier spring (trails behind)
  const outerX = useSpring(mx, { stiffness: 140, damping: 28, mass: 0.8 });
  const outerY = useSpring(my, { stiffness: 140, damping: 28, mass: 0.8 });

  // INNER core — faster spring (sticks close to cursor)
  const innerX = useSpring(mx, { stiffness: 350, damping: 24, mass: 0.4 });
  const innerY = useSpring(my, { stiffness: 350, damping: 24, mass: 0.4 });

  // Scale spring — pulses on hover
  const scale = useSpring(1, { stiffness: 200, damping: 22 });

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    queueMicrotask(() => setEnabled(true));

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = !!target?.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="glow"]'
      );
      scale.set(interactive ? 1.8 : 1);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, scale]);

  if (!enabled) return null;

  return (
    <>
      {/* OUTER halo — large, soft, trailing */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[1] hidden lg:block"
        style={{
          x: outerX,
          y: outerY,
          scale,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="h-[600px] w-[600px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.51 0.21 25 / 0.28) 0%, oklch(0.78 0.14 80 / 0.14) 35%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* INNER core — tighter, brighter, snappier */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[2] hidden lg:block"
        style={{
          x: innerX,
          y: innerY,
          scale,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="h-[180px] w-[180px] rounded-full opacity-60 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.51 0.21 25 / 0.45) 0%, oklch(0.78 0.14 80 / 0.20) 40%, transparent 75%)",
          }}
        />
      </motion.div>
    </>
  );
}
