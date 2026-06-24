"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

/**
 * TiltCard — premium cursor-driven 3D tilt card.
 *
 * Behaviors (all driven by mouse position relative to card center):
 *  1. 3D rotation (max ±8deg on each axis) — gives the "physical" feel
 *  2. Radial spotlight that follows the cursor (brand-tinted glow)
 *  3. Soft glare / sheen overlay (subtle white radial highlight)
 *  4. Layered children lift toward the cursor (parallax depth) when `depth` > 0
 *  5. Smooth spring transitions on enter / leave (no jump)
 *  6. Respects `prefers-reduced-motion` — falls back to plain hover shadow
 *
 * Usage:
 *   <TiltCard><Card className="...">...</Card></TiltCard>
 *
 * The wrapped card should have `relative overflow-hidden` for the spotlight
 * and glare layers to clip correctly.
 */
type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees on each axis. Default: 8 */
  maxTilt?: number;
  /** Spotlight scale. Larger = bigger glow. Default: 1 */
  spotlightScale?: number;
  /** Spring stiffness. Higher = snappier. Default: 300 */
  stiffness?: number;
  /** Spring damping. Higher = less bounce. Default: 22 */
  damping?: number;
  /** Parallax depth for children (px). 0 = no parallax. Default: 0 */
  depth?: number;
  /** Disable the white glare layer. Default: false */
  disableGlare?: boolean;
};

export function TiltCard({
  children,
  className,
  maxTilt = 8,
  spotlightScale = 1,
  stiffness = 300,
  damping = 22,
  depth = 0,
  disableGlare = false,
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  // Raw mouse position (-0.5 to 0.5 on each axis, relative to card center)
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);

  // Smoothed (springs) — used for rotation + parallax
  const sx = useSpring(mvX, { stiffness, damping, mass: 0.4 });
  const sy = useSpring(mvY, { stiffness, damping, mass: 0.4 });

  // Rotation transforms
  const rotateY = useTransform(sx, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // Spotlight position (0% to 100% — used in CSS radial-gradient)
  const spotX = useTransform(mvX, [-0.5, 0.5], ["0%", "100%"]);
  const spotY = useTransform(mvY, [-0.5, 0.5], ["0%", "100%"]);
  const spotVisible = React.useRef(false);

  // Glare opacity (fades in on hover, peaks near edges)
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 30 });

  // Parallax transform for inner content
  const parallaxX = useTransform(sx, [-0.5, 0.5], [depth, -depth]);
  const parallaxY = useTransform(sy, [-0.5, 0.5], [depth, -depth]);

  // Spotlight background — built from motion templates so it updates live
  const spotlightBg = useMotionTemplate`radial-gradient(${
    280 * spotlightScale
  }px circle at ${spotX} ${spotY}, oklch(0.51 0.21 25 / 0.12), transparent 70%)`;

  // Glare background — softer white sheen
  const glareBg = useMotionTemplate`radial-gradient(${
    240 * spotlightScale
  }px circle at ${spotX} ${spotY}, rgba(255,255,255,0.18), transparent 60%)`;

  // Check for reduced motion preference
  const prefersReducedMotion = React.useRef(false);
  React.useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || prefersReducedMotion.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mvX.set(x);
    mvY.set(y);
  };

  const handleEnter = () => {
    spotVisible.current = true;
    glareOpacity.set(disableGlare ? 0 : 1);
  };

  const handleLeave = () => {
    spotVisible.current = false;
    mvX.set(0);
    mvY.set(0);
    glareOpacity.set(0);
  };

  // If user prefers reduced motion, render plain wrapper
  if (prefersReducedMotion.current) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      transition={{ type: "spring", stiffness, damping }}
      className={className}
    >
      {/* Spotlight (brand-tinted glow following cursor) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      {/* Glare (white sheen following cursor) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] mix-blend-overlay"
        style={{ background: glareBg, opacity: glareOpacity }}
      />

      {/* Parallax layer for inner content */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          transformStyle: "preserve-3d",
          translateZ: depth > 0 ? 40 : 0,
        }}
        className="relative z-[3]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
