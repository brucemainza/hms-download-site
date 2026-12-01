// Collects the newest HMS release APKs from the Flutter project and records
// their details in src/content/release-manifest.json, which the site reads.
//
// Build the APKs first, in the Flutter project:
//   flutter build apk --release                  (universal, every phone)
//   flutter build apk --release --split-per-abi  (smaller arm64 file)
//
// Then, here, either:
//   npm run release:publish   Upload them to a GitHub Release and link the
//                             site to it (what a deployed site should use).
//   npm run release:sync      Serve them from this site's public/downloads
//                             (handy for an offline demo on a laptop).
//
// The GitHub repo comes from "release.githubRepo" in package.json (or
// GITHUB_REPO), the tag is v<version from pubspec.yaml>. Publishing needs the
// GitHub CLI (gh), signed in with permission to the repo.
//
// The Flutter project is found at FLUTTER_PROJECT, or next to this site in
// ../HMS/mobile-application or ../HMS/Frontend-app.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { copyFile, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publish = process.argv.includes("--publish");

const packageJson = JSON.parse(await readFile(path.join(siteRoot, "package.json"), "utf8"));
const githubRepo = process.env.GITHUB_REPO ?? packageJson.release?.githubRepo;
if (publish && !githubRepo) {
  console.error('Set "release.githubRepo" in package.json (e.g. "owner/repo") or GITHUB_REPO.');
  process.exit(1);
}

const candidates = [
  process.env.FLUTTER_PROJECT,
  path.join(siteRoot, "..", "HMS", "mobile-application"),
  path.join(siteRoot, "..", "HMS", "Frontend-app"),
].filter(Boolean);

const flutterProject = candidates.find((dir) => existsSync(path.join(dir, "pubspec.yaml")));
if (!flutterProject) {
  console.error("Could not find the Flutter project. Set FLUTTER_PROJECT.");
  process.exit(1);
}

const apkDir = path.join(flutterProject, "build", "app", "outputs", "flutter-apk");

/** The builds the site offers, best first. */
const variants = [
  {
    id: "arm64",
    source: "app-arm64-v8a-release.apk",
    label: "Android (most phones)",
    description: "For 64-bit Android phones: almost every phone from the last six years.",
  },
  {
    id: "universal",
    source: "app-release.apk",
    label: "Android (any phone)",
    description: "Works on every Android phone, including older 32-bit ones. Larger download.",
  },
];

const pubspec = await readFile(path.join(flutterProject, "pubspec.yaml"), "utf8");
const version = pubspec.match(/^version:\s*([^\s+]+)/m)?.[1] ?? "1.0.0";
const tag = `v${version}`;

function sha256(file) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    createReadStream(file)
      .on("data", (chunk) => hash.update(chunk))
      .on("end", () => resolve(hash.digest("hex")))
      .on("error", reject);
  });
}

async function emptyApks(dir) {
  await mkdir(dir, { recursive: true });
  for (const name of await readdir(dir)) {
    if (name.endsWith(".apk")) await rm(path.join(dir, name));
  }
}

// Builds are staged under release/ (ignored by git). When serving locally they
// are also copied into public/downloads; when publishing they are not, so the
// deployed site stays small.
const stageDir = path.join(siteRoot, "release");
const downloadsDir = path.join(siteRoot, "public", "downloads");
await emptyApks(stageDir);
await emptyApks(downloadsDir);

const files = [];
for (const variant of variants) {
  const source = path.join(apkDir, variant.source);
  if (!existsSync(source)) {
    console.warn(`Skipping ${variant.id}: ${source} not found.`);
    continue;
  }
  const fileName = `hms-${version}-${variant.id}.apk`;
  const staged = path.join(stageDir, fileName);
  await copyFile(source, staged);
  if (!publish) await copyFile(staged, path.join(downloadsDir, fileName));

  const info = await stat(staged);
  files.push({
    id: variant.id,
    label: variant.label,
    description: variant.description,
    fileName,
    path: publish
      ? `https://github.com/${githubRepo}/releases/download/${tag}/${fileName}`
      : `/downloads/${fileName}`,
    sizeBytes: info.size,
    sha256: await sha256(staged),
    builtAt: (await stat(source)).mtime.toISOString(),
  });
  console.log(`Staged ${fileName} (${(info.size / 1048576).toFixed(1)} MB)`);
}

if (files.length === 0) {
  console.error(`No APKs found in ${apkDir}. Build them first.`);
  process.exit(1);
}

if (publish) {
  const gh = (...args) => execFileSync("gh", args, { stdio: "inherit", cwd: siteRoot });
  const assets = files.map((f) => path.join(stageDir, f.fileName));
  let exists = true;
  try {
    execFileSync("gh", ["release", "view", tag, "--repo", githubRepo], { stdio: "ignore" });
  } catch {
    exists = false;
  }
  if (exists) {
    console.log(`Replacing the files on release ${tag}…`);
    gh("release", "upload", tag, ...assets, "--repo", githubRepo, "--clobber");
  } else {
    console.log(`Creating release ${tag} on ${githubRepo}…`);
    const notes = [
      `HMS ${version} for Android (${files.length} builds).`,
      "",
      ...files.map((f) => `- **${f.fileName}**: ${f.description} SHA-256 \`${f.sha256}\``),
      "",
      "Install: open the file on an Android phone and allow installs from your browser when asked.",
    ].join("\n");
    gh("release", "create", tag, ...assets, "--repo", githubRepo, "--title", `HMS ${version}`, "--notes", notes);
  }
}

const manifest = {
  appName: "HMS",
  packageName: "com.example.hms",
  version,
  minAndroid: "Android 7.0 or newer",
  source: publish ? { type: "github", repo: githubRepo, tag } : { type: "local" },
  files,
};

await writeFile(
  path.join(siteRoot, "src", "content", "release-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(
  publish
    ? `Linked the site to github.com/${githubRepo}/releases/tag/${tag}.`
    : `Serving HMS ${version} from public/downloads.`,
);
