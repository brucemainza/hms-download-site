import manifest from "@/content/release-manifest.json";
import { NextDeviceDetector, type DeviceDetector } from "./device/device-detector";
import { QrCodeSvgGenerator, type QrGenerator } from "./qr/qr-generator";
import { ManifestReleaseCatalog } from "./release/manifest-release-catalog";
import type { Release, ReleaseCatalog } from "./release/release-catalog";
import {
  ConfiguredUrlStrategy,
  LanAddressStrategy,
  PublicUrlResolver,
  RequestHostStrategy,
} from "./url/public-url";

/** Everything the pages need, behind interfaces. */
export interface Services {
  releases: ReleaseCatalog;
  qr: QrGenerator;
  urls: PublicUrlResolver;
  devices: DeviceDetector;
}

/**
 * The composition root: the only place that picks concrete classes. Pages and
 * components ask for [Services] and never construct dependencies themselves,
 * so any piece can be replaced (or faked) here alone.
 */
function createServices(): Services {
  return {
    releases: new ManifestReleaseCatalog(manifest as Release),
    qr: new QrCodeSvgGenerator(),
    urls: new PublicUrlResolver(
      [
        new ConfiguredUrlStrategy(process.env.SITE_URL),
        new RequestHostStrategy(),
        new LanAddressStrategy(undefined, process.env.LAN_HOST),
      ],
      new URL("http://localhost:3000"),
    ),
    devices: new NextDeviceDetector(),
  };
}

let services: Services | undefined;

export function getServices(): Services {
  services ??= createServices();
  return services;
}
