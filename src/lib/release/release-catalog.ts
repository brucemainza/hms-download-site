/** One downloadable build of the app. */
export interface ReleaseFile {
  id: string;
  label: string;
  description: string;
  fileName: string;
  /**
   * Where to download it: a GitHub Release URL when published, or a path on
   * this site (e.g. "/downloads/hms-1.0.0-arm64.apk") for a local demo.
   */
  path: string;
  sizeBytes: number;
  sha256: string;
  builtAt: string;
}

/** A version of the app and every build of it. */
export interface Release {
  appName: string;
  packageName: string;
  version: string;
  minAndroid: string;
  /** Where the files live. */
  source?: { type: "github"; repo: string; tag: string } | { type: "local" };
  files: ReleaseFile[];
}

/** Where the site learns which app builds it can offer. */
export interface ReleaseCatalog {
  current(): Release;
  /** The build to give most visitors (and the QR code). */
  recommended(): ReleaseFile;
  /** Every other build, for visitors the recommended one does not suit. */
  alternatives(): ReleaseFile[];
}
