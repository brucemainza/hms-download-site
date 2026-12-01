import { getServices } from "@/lib/container";

/**
 * The short link inside the QR code. Sends phones straight to the
 * recommended APK, so scanning starts the download at once. Which file that
 * is lives in one place (the release catalog), so it can change without
 * reprinting a single QR code.
 */
export function GET() {
  const file = getServices().releases.recommended();
  return new Response(null, {
    status: 307,
    headers: { Location: file.path, "Cache-Control": "no-store" },
  });
}
