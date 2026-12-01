import type { Release, ReleaseCatalog, ReleaseFile } from "./release-catalog";

/**
 * Reads the builds from the manifest that `npm run release:sync` writes.
 * The manifest is bundled with the site, so this works on any host, with no
 * file system access at request time.
 */
export class ManifestReleaseCatalog implements ReleaseCatalog {
  constructor(
    private readonly release: Release,
    /** Ids of builds, most preferred first. */
    private readonly preference: readonly string[] = ["arm64", "universal"],
  ) {
    if (release.files.length === 0) {
      throw new Error("The release manifest lists no files. Run `npm run release:sync`.");
    }
  }

  current(): Release {
    return this.release;
  }

  recommended(): ReleaseFile {
    for (const id of this.preference) {
      const file = this.release.files.find((f) => f.id === id);
      if (file) return file;
    }
    return this.release.files[0];
  }

  alternatives(): ReleaseFile[] {
    const best = this.recommended();
    return this.release.files.filter((f) => f.id !== best.id);
  }
}
