"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * AnimatedCounter — smoothly counts from 0 to `value` when scrolled into view.
 * Renders the formatted value (e.g. "500+", "96%", "4.9★").
 *
 * Props:
 *   value     — numeric target (e.g. 500, 96, 4.9)
 *   suffix    — string appended after the number (e.g. "+", "%", "★")
 *   prefix    — string prepended before the number
 *   decimals  — number of decimal places to render (default 0)
 *   duration  — animation duration in seconds (default 2)
 */
type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  // Motion value that goes from 0 → value when inView
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: duration * 1000, bounce: 0 });
  const [display, setDisplay] = React.useState("0");

  React.useEffect(() => {
    if (inView) {
      mv.set(value);
    }
  }, [inView, value, mv]);

  React.useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(
        latest.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      );
    });
    return () => unsubscribe();
  }, [spring, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
