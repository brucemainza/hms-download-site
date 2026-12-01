import Image from "next/image";
import { HorizontalScroller } from "@/components/motion/HorizontalScroller";
import { Reveal } from "@/components/motion/Reveal";
import { BracketLabel, PhoneFrame } from "@/components/ui/primitives";
import { screens } from "@/content/site";
import styles from "./sections.module.css";

/** Every screen, on phones, sliding sideways as the page scrolls. */
export function Screens() {
  return (
    <section id="screens" aria-labelledby="screens-title">
      <div className={styles.sectionHead}>
        <Reveal>
          <BracketLabel>{`${screens.length} screens, straight from the phone`}</BracketLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="screens-title" className={styles.sectionTitle}>
            Every <em>screen.</em>
          </h2>
        </Reveal>
      </div>
      <HorizontalScroller>
        {screens.map((screen, i) => (
          <figure key={screen.src} className={styles.screenCard} style={{ margin: 0 }}>
            <PhoneFrame width="clamp(220px, 22vw, 300px)">
              <Image src={screen.src} alt={screen.alt} width={720} height={1607} sizes="300px" />
            </PhoneFrame>
            <figcaption className={styles.screenMeta}>
              <span className={styles.screenIndex}>{String(i + 1).padStart(2, "0")}</span>
              <span>{screen.caption}</span>
            </figcaption>
          </figure>
        ))}
      </HorizontalScroller>
    </section>
  );
}
