"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./HorizontalScroller.module.css";

/**
 * On wide screens, scrolling down slides the track sideways while the section
 * stays pinned. On phones, or with reduced motion, it is a normal swipeable
 * row instead, because pinned scrolling feels wrong under a thumb.
 */
export function HorizontalScroller({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(min-width: 900px)");
    const measure = () => {
      const wide = media.matches && !reduce;
      setPinned(wide);
      const t = track.current;
      setDistance(t && wide ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <div
      ref={section}
      className={styles.section}
      // Tall enough to scroll the whole track past while pinned.
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? styles.sticky : styles.static}>
        <motion.div
          ref={track}
          className={pinned ? styles.track : styles.swipeTrack}
          style={pinned ? { x } : undefined}
          data-lenis-prevent-touch={pinned ? undefined : true}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
