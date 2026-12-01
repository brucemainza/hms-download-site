# HMS download site

A one-page, server-rendered Next.js site for demonstrating the HMS Android app. It shows phone mockups and a real screen recording of the app, and gives visitors a QR code and a download link for the APK.

## Run it for a demo

```bash
npm install
npm run build
npm run start
```

1. Open http://localhost:3000 on the laptop.
2. Phones on the **same Wi-Fi** scan the QR code. The code points to the laptop's network address (for example `http://192.168.1.219:3000/get`), not to `localhost`, so phones can reach it.
3. The first time, Windows may ask whether Node.js can use the network. Allow it on **private networks**.

Scanning starts the download straight away. Android then asks once to allow installs from the browser.

## Update the app

The app files are published as **GitHub Releases** of this repo, not deployed with the site. GitHub hosts files of any size for free, and the site stays small and quick to deploy.

After changing the Flutter app:

```bash
# In the Flutter project. Raise `version:` in pubspec.yaml for a new release.
flutter build apk --release
flutter build apk --release --split-per-abi

# Here
npm run release:publish   # uploads to GitHub Release v<version>, rewrites the links
git commit -am "Release HMS <version>" && git push   # Netlify redeploys
```

- **What `release:publish` does:** creates the release, or replaces its files if the version already exists. It writes each file's download link, size, SHA-256 and date to `src/content/release-manifest.json`. The buttons and the QR code (`/get`) follow that file.
- **Where it publishes:** the repo is set in `package.json` under `"release": { "githubRepo": ... }`. Publishing needs the GitHub CLI, signed in with access to that repo.
- **Finding the Flutter project:** it looks next to this folder (`../HMS/mobile-application` or `../HMS/Frontend-app`), or wherever `FLUTTER_PROJECT` points.
- **Offline demo:** to serve the files from the laptop instead, run `npm run release:sync`, which copies them into `public/downloads/`.

| Build | Size | For |
|---|---|---|
| arm64 (recommended; QR code and main button) | about 21 MB | Almost every phone from the last six years |
| universal (fallback link) | about 80 MB | Any Android phone, including older 32-bit ones |

## Update the screenshots and video

- **Screenshots:** take full-resolution PNGs from a phone or emulator, then run `npm run media:prepare -- <folder>`. Each one becomes a 720 px WebP in `public/media/screens/`.
- **Video:** `public/media/hms-scroll.mp4` is a screen recording, made with `adb shell screenrecord --size 720x1600`.

## How it is built

- **Rendering:** the page is a Partial Prerender.
  - Everything that is the same for every visitor is prerendered HTML.
  - The download panel depends on the request, so the server renders it for each visit and streams it in, inside `<Suspense>`. It works out the address to put in the QR code, draws the code as SVG, and adapts to Android, iPhone or a computer.
- **Animation:** most of it is pure CSS on server-rendered markup. That includes the preloader counter (`@property`), the letter-by-letter headline, the marquee and the hover text roll, so it starts before any JavaScript loads. Small client components add the effects that need scroll position:
  - Lenis smooth scrolling
  - scroll reveals
  - parallax phones
  - the pinned sideways screen gallery
  - a video that plays only while on screen
- **Reduced motion:** visitors who ask for less motion get none of it.

### Design principles (SOLID)

| Principle | Where |
|---|---|
| Single responsibility | `ReleaseCatalog` (which builds exist), `QrGenerator` (drawing codes), `PublicUrlResolver` (the address phones can reach), `DeviceDetector` (the visitor's platform), each in its own module under `src/lib/` |
| Open/closed | Address strategies form a chain (`ConfiguredUrlStrategy` → `RequestHostStrategy` → `LanAddressStrategy`). A new way of finding the address is a new class, with no edits to the others. |
| Liskov substitution | Any `ReleaseCatalog`, `QrGenerator` or `PublicUrlStrategy` implementation can replace another |
| Interface segregation | Each interface has only the one or two methods its callers use |
| Dependency inversion | Components receive `Services` (interfaces). Only `src/lib/container.ts`, the composition root, picks concrete classes. |

All wording lives in `src/content/site.ts`, so copy changes never touch components.

## Deploying to Netlify

1. In Netlify, choose **Add new site → Import an existing project**, then pick this GitHub repo. `netlify.toml` already sets the build, and Netlify's Next.js adapter is used automatically.
2. Optional: under **Site configuration → Environment variables**, set `SITE_URL` to the final address (for example `https://hms-demo.netlify.app`). Link previews then use it.
3. Deploy. The QR code uses the site's own address automatically.

Every push to `main` redeploys. The app files are already on GitHub Releases, so nothing large is uploaded. To force a particular LAN address in a laptop demo, set `LAN_HOST=192.168.x.y`.
