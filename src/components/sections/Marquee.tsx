import { Fragment } from "react";
import { marquee } from "@/content/site";
import styles from "./sections.module.css";

/** An endless ticker. Two identical tracks loop seamlessly with CSS alone. */
export function Marquee() {
  const track = (hidden: boolean) => (
    <div className={styles.marqueeTrack} aria-hidden={hidden || undefined}>
      {marquee.map((word) => (
        <Fragment key={word}>
          <span className={styles.marqueeItem}>{word}</span>
          <span className={styles.marqueeStar}>✦</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={styles.marquee}>
      {track(false)}
      {track(true)}
    </div>
  );
}
