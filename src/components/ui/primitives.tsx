import type { ComponentProps, CSSProperties, ReactNode } from "react";
import styles from "./ui.module.css";

/** "[ Like this ]": a small uppercase label in mono. */
export function BracketLabel({ children }: { children: ReactNode }) {
  return <span className={styles.bracket}>{children}</span>;
}

/**
 * Text that rolls up on hover of the link or button around it, a copy sliding
 * in from below. Pure CSS: rendered on the server, no JavaScript.
 */
export function RollText({ children }: { children: string }) {
  return (
    <span className={styles.roll}>
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

function Arrow({ direction }: { direction: "right" | "down" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      {direction === "right" ? (
        <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.8" />
      ) : (
        <path d="M8 2v11M3.5 9 8 13.5 12.5 9" stroke="currentColor" strokeWidth="1.8" />
      )}
    </svg>
  );
}

type ButtonProps = Omit<ComponentProps<"a">, "children"> & {
  label: string;
  variant?: "primary" | "ghost" | "dark";
  arrow?: "right" | "down";
};

/** A pill link with a rolling label and an arrow that swaps on hover. */
export function Button({ label, variant = "primary", arrow = "right", className, ...rest }: ButtonProps) {
  return (
    <a className={`${styles.button} ${styles[variant]} ${className ?? ""}`} {...rest}>
      <RollText>{label}</RollText>
      <span className={styles.icon}>
        <Arrow direction={arrow} />
        <Arrow direction={arrow} />
      </span>
    </a>
  );
}

/** A phone outline around a screenshot or a video. Width sets everything. */
export function PhoneFrame({
  children,
  width = 300,
  className,
  style,
}: {
  children: ReactNode;
  width?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`${styles.phone} ${className ?? ""}`}
      style={{ "--phone-width": typeof width === "number" ? `${width}px` : width, ...style } as CSSProperties}
    >
      <div className={styles.screen}>{children}</div>
    </div>
  );
}

/**
 * A headline whose letters rise one after another once the preloader lifts.
 * Pure CSS animation on server-rendered spans; screen readers get the plain
 * text through the label.
 */
export function SplitHeadline({
  lines,
  as: Tag = "h1",
  className,
}: {
  lines: { text: string; accent?: boolean }[];
  as?: "h1" | "h2";
  className?: string;
}) {
  let index = 0;
  return (
    <Tag className={className} aria-label={lines.map((l) => l.text).join(" ")}>
      {lines.map((line) => (
        <span key={line.text} className={`${styles.line} ${line.accent ? styles.accent : ""}`} aria-hidden>
          {Array.from(line.text).map((char, i) => (
            <span
              key={i}
              className={styles.letter}
              style={{ "--i": index++ } as CSSProperties}
            >
              {char === " " ? " " : char}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
