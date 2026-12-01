import { InViewVideo } from "@/components/motion/InViewVideo";
import { Reveal } from "@/components/motion/Reveal";
import { BracketLabel, PhoneFrame } from "@/components/ui/primitives";
import { features } from "@/content/site";
import styles from "./sections.module.css";

/** A real screen recording of the app, pinned beside the four things it does. */
export function Showcase() {
  return (
    <section id="app" aria-labelledby="app-title">
      <div className={styles.sectionHead}>
        <Reveal>
          <BracketLabel>The app, recorded live</BracketLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="app-title" className={styles.sectionTitle}>
            See it <em>move.</em>
          </h2>
        </Reveal>
      </div>
      <div className={styles.showcase}>
        <div className={styles.stage}>
          <PhoneFrame width="min(340px, 72vw)">
            <InViewVideo
              src="/media/hms-scroll.mp4"
              poster="/media/screens/home.webp"
              label="Screen recording: scrolling through listings on the HMS home screen, then opening the map"
            />
          </PhoneFrame>
        </div>
        <ol className={styles.featureList}>
          {features.map((feature) => (
            <li key={feature.number} className={styles.feature}>
              <Reveal>
                <span className={styles.featureNumber}>
                  {feature.number} / {feature.title}
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
              </Reveal>
              <Reveal delay={0.12}>
                <p className={styles.featureBody}>{feature.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
