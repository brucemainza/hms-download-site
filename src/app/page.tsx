import { Suspense } from "react";
import { Footer, Nav, Preloader } from "@/components/layout/Chrome";
import {
  DownloadIntro,
  DownloadPanel,
  DownloadPanelFallback,
  InstallSteps,
} from "@/components/sections/Download";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Screens } from "@/components/sections/Screens";
import { Showcase } from "@/components/sections/Showcase";
import sections from "@/components/sections/sections.module.css";
import { getServices } from "@/lib/container";

/**
 * The whole site is one server-rendered page. Everything except the QR panel
 * is the same for every visitor and is prerendered. The QR panel depends on
 * the request (address and device), so it streams in from the server inside
 * <Suspense>, still as HTML, with no client-side fetching.
 */
export default function Page() {
  const services = getServices();
  const release = services.releases.current();
  const recommended = services.releases.recommended();

  return (
    <>
      <Preloader />
      <Nav />
      <main id="main">
        <Hero release={release} file={recommended} />
        <Marquee />
        <Showcase />
        <Screens />
        <section id="download" className={sections.download} aria-labelledby="download-title">
          <DownloadIntro />
          <div className={sections.downloadGrid}>
            <InstallSteps />
            <Suspense fallback={<DownloadPanelFallback />}>
              <DownloadPanel services={services} />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer recommendedPath={recommended.path} minAndroid={release.minAndroid} />
    </>
  );
}
