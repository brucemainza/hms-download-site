import { headers } from "next/headers";
import { Reveal } from "@/components/motion/Reveal";
import { BracketLabel, Button } from "@/components/ui/primitives";
import { installSteps } from "@/content/site";
import type { Services } from "@/lib/container";
import { formatBytes, formatDate } from "@/lib/format";
import styles from "./sections.module.css";

/** The static half: heading and install steps. Part of the prerendered page. */
export function DownloadIntro() {
  return (
    <>
      <Reveal>
        <BracketLabel>Get the app</BracketLabel>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 id="download-title" className={styles.sectionTitle}>
          Scan. Install. <em>Move in.</em>
        </h2>
      </Reveal>
    </>
  );
}

export function InstallSteps() {
  return (
    <ol className={styles.steps}>
      {installSteps.map((step) => (
        <li key={step.number} className={styles.step}>
          <span className={styles.stepNumber}>{step.number}</span>
          <div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepBody}>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * The per-visitor half, rendered on the server for every request:
 * the QR code points at the address this visitor's phone can reach (the
 * laptop's Wi-Fi address when the site is opened as localhost), and the
 * layout adapts to Android, iPhone or a computer.
 */
export async function DownloadPanel({ services }: { services: Services }) {
  const request = await headers();
  const base = services.urls.resolve({
    host: request.get("x-forwarded-host") ?? request.get("host"),
    protocol: request.get("x-forwarded-proto"),
  });
  const platform = services.devices.detect(request.get("user-agent"));
  const release = services.releases.current();
  const file = services.releases.recommended();
  const alternatives = services.releases.alternatives();

  // A short URL makes a less dense code, which scans from further away.
  const target = new URL("/get", base).toString();
  const svg = await services.qr.toSvg(target);

  return (
    <div className={`${styles.panel} ${platform === "android" ? styles.phoneFirst : ""}`}>
      <div className={styles.qrCard}>
        {platform === "ios" && (
          <p className={styles.notice}>
            HMS is Android-only for now. Share this page with an Android phone, or scan the code with one.
          </p>
        )}
        <div
          className={styles.qr}
          role="img"
          aria-label={`QR code linking to ${target}`}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <p className={styles.qrUrl}>{target}</p>
        <dl className={styles.meta}>
          <div>
            <dt>Version</dt>
            <dd>{release.version}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{formatBytes(file.sizeBytes)}</dd>
          </div>
          <div>
            <dt>Built</dt>
            <dd>{formatDate(file.builtAt)}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.downloadActions}>
        {platform === "android" && <p className={styles.notice}>You are on Android: tap below to install.</p>}
        <Button
          href={file.path}
          download
          variant="dark"
          arrow="down"
          label={`Download for Android · ${formatBytes(file.sizeBytes)}`}
        />
        {alternatives.map((alt) => (
          <a key={alt.id} href={alt.path} download className={styles.altLink} title={alt.description}>
            Older phone? Get the build for any Android ({formatBytes(alt.sizeBytes)})
          </a>
        ))}
        <p className={styles.stepBody}>
          {file.description} Needs {release.minAndroid}.
        </p>
      </div>
    </div>
  );
}

/** Shown for the instant before the per-visitor half streams in. */
export function DownloadPanelFallback() {
  return (
    <div className={styles.panel}>
      <div className={styles.qrCard} aria-busy="true">
        <div className={styles.skeleton} />
        <p className={styles.qrUrl}>Preparing your QR code…</p>
      </div>
    </div>
  );
}
