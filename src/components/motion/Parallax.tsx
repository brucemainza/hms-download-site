"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Moves its content at a different speed from the page as it scrolls past,
 * so layered things seem to float. [speed] is pixels per screen of scroll:
 * positive drifts up faster, negative lags behind.
 */
export function Parallax({
  children,
  speed = 120,
  rotate = 0,
  className,
}: {
  children: ReactNode;
  speed?: number;
  /** Extra rotation, in degrees, added over the same distance. */
  rotate?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const y = useTransform(smooth, [0, 1], [speed, -speed]);
  const r = useTransform(smooth, [0, 1], [-rotate, rotate]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y, rotate: r }}>
      {children}
    </motion.div>
  );
}
