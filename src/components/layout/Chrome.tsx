import { CurrentYear, LusakaClock } from "@/components/motion/LusakaClock";
import { RollText } from "@/components/ui/primitives";
import { nav, site } from "@/content/site";
import styles from "./layout.module.css";

/** The opening curtain. Rendered in the first HTML, animated by CSS alone. */
export function Preloader() {
  return (
    <div className={styles.preloader} aria-hidden>
      <div className={styles.preloaderWord}>
        <span>H</span>
        <span>M</span>
        <span>S</span>
      </div>
      <div className={styles.preloaderMeta}>
        <span>{site.kicker}</span>
        <span className={styles.counter} />
      </div>
    </div>
  );
}

export function Nav() {
  return (
    <header className={styles.nav}>
      <a href="#top" className={styles.logo} aria-label="HMS, back to top">
        HMS
      </a>
      <nav aria-label="Sections">
        <ul className={styles.links} style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                <RollText>{item.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a href="#download" className={styles.cta}>
        <RollText>Get the app</RollText>
      </a>
    </header>
  );
}

export function Footer({ recommendedPath, minAndroid }: { recommendedPath: string; minAndroid: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <h2 className={styles.footerHeading}>Pages</h2>
          <ul className={styles.footerList}>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={styles.footerHeading}>Get the app</h2>
          <ul className={styles.footerList}>
            <li>
              <a href={recommendedPath} download>
                Download the APK
              </a>
            </li>
            <li>
              <a href="#download">Scan the QR code</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={styles.footerHeading}>The app</h2>
          <ul className={styles.footerList}>
            <li>Boarding houses</li>
            <li>Rentals and sales</li>
            <li>{minAndroid}</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBar}>
        <span>
          © <CurrentYear /> HMS
        </span>
        <LusakaClock />
        <a href="#top">Back to top ↑</a>
      </div>
      <p className={styles.wordmark} aria-hidden>
        HMS
      </p>
    </footer>
  );
}
