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
 * TiltCard — minimal, premium cursor-driven tilt card.
 *
 * Design principles (intentionally subtle):
 *  1. Very small 3D rotation (max ±3deg) — barely-perceptible physical feel
 *  2. Soft radial spotlight that follows the cursor (brand-tinted, low alpha)
 *  3. NO glare / sheen overlay (kept getting in the way of readability)
 *  4. NO parallax depth layer (keeps content stable and crisp)
 *  5. Heavy spring damping for smooth, slow, deliberate motion
 *  6. Respects prefers-reduced-motion — falls back to plain wrapper
 *
 * Usage:
 *   <TiltCard><Card className="...">...</Card></TiltCard>
 *
 * The wrapped card should have `relative overflow-hidden` for the spotlight
 * to clip correctly.
 */
type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees on each axis. Default: 3 (very subtle) */
  maxTilt?: number;
  /** Spring stiffness. Higher = snappier. Default: 150 (slow, deliberate) */
  stiffness?: number;
  /** Spring damping. Higher = less bounce. Default: 18 (smooth) */
  damping?: number;
  /** Disable the spotlight. Default: false */
  disableSpotlight?: boolean;
};

export function TiltCard({
  children,
  className,
  maxTilt = 3,
  stiffness = 150,
  damping = 18,
  disableSpotlight = false,
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  // Raw mouse position (-0.5 to 0.5 on each axis, relative to card center)
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);

  // Smoothed (springs) — heavy damping for slow, deliberate motion
  const sx = useSpring(mvX, { stiffness, damping, mass: 0.6 });
  const sy = useSpring(mvY, { stiffness, damping, mass: 0.6 });

  // Rotation transforms — small range for subtle feel
  const rotateY = useTransform(sx, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // Spotlight position (0% to 100% — used in CSS radial-gradient)
  const spotX = useTransform(mvX, [-0.5, 0.5], ["0%", "100%"]);
  const spotY = useTransform(mvY, [-0.5, 0.5], ["0%", "100%"]);

  // Spotlight background — soft, low-alpha brand tint
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX} ${spotY}, oklch(0.51 0.21 25 / 0.06), transparent 70%)`;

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

  const handleLeave = () => {
    mvX.set(0);
    mvY.set(0);
  };

  // If user prefers reduced motion, render plain wrapper
  if (prefersReducedMotion.current) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1400,
      }}
      transition={{ type: "spring", stiffness, damping }}
      className={className}
    >
      {/* Soft spotlight (brand-tinted, very low alpha) */}
      {!disableSpotlight && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Children stay flat — no parallax depth, keeps content crisp */}
      <div className="relative z-[2]">{children}</div>
    </motion.div>
  );
}
