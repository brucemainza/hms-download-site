import Image from "next/image";
import type { CSSProperties } from "react";
import { Parallax } from "@/components/motion/Parallax";
import { BracketLabel, Button, PhoneFrame, SplitHeadline } from "@/components/ui/primitives";
import { heroIntro, heroLines, site } from "@/content/site";
import { formatBytes } from "@/lib/format";
import type { Release, ReleaseFile } from "@/lib/release/release-catalog";
import styles from "./sections.module.css";

function delay(seconds: number): CSSProperties {
  return { "--d": `${seconds}s` } as CSSProperties;
}

export function Hero({ release, file }: { release: Release; file: ReleaseFile }) {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.heroText}>
        <div className={styles.fadeIn} style={delay(0.1)}>
          <BracketLabel>{site.kicker}</BracketLabel>
        </div>
        <span className={`${styles.status} ${styles.fadeIn}`} style={delay(0.2)}>
          Demo build ready · v{release.version}
        </span>
        <SplitHeadline lines={heroLines} className={styles.headline} />
        <p className={`${styles.intro} ${styles.fadeIn}`} style={delay(0.7)}>
          {heroIntro}
        </p>
        <div className={`${styles.actions} ${styles.fadeIn}`} style={delay(0.85)}>
          <Button href={file.path} download label={`Download APK · ${formatBytes(file.sizeBytes)}`} arrow="down" />
          <Button href="#download" variant="ghost" label="Scan the QR code" />
        </div>
      </div>

      <div className={`${styles.collage} ${styles.fadeIn}`} style={delay(0.4)} aria-hidden>
        <Parallax speed={60} rotate={2} className={styles.collageBack}>
          <PhoneFrame width="clamp(150px, 16vw, 230px)">
            <Image src="/media/screens/onboarding1.webp" alt="" width={720} height={1607} sizes="230px" priority />
          </PhoneFrame>
        </Parallax>
        <Parallax speed={140} className={styles.collageFront}>
          <PhoneFrame width="clamp(190px, 21vw, 300px)">
            <Image src="/media/screens/home.webp" alt="" width={720} height={1607} sizes="300px" priority />
          </PhoneFrame>
        </Parallax>
        <Parallax speed={220} rotate={-3} className={styles.collageSide}>
          <PhoneFrame width="clamp(150px, 15vw, 220px)">
            <Image src="/media/screens/map.webp" alt="" width={720} height={1607} sizes="220px" priority />
          </PhoneFrame>
        </Parallax>
      </div>

      <div className={styles.scrollCue} aria-hidden>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        Scroll more
      </div>
    </section>
  );
}
