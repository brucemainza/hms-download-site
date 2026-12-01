import { userAgentFromString } from "next/server";

export type Platform = "android" | "ios" | "desktop";

/** Works out what kind of device a visitor is on, from the User-Agent. */
export interface DeviceDetector {
  detect(userAgent: string | null): Platform;
}

/** [DeviceDetector] using Next.js's built-in User-Agent parser. */
export class NextDeviceDetector implements DeviceDetector {
  detect(userAgent: string | null): Platform {
    if (!userAgent) return "desktop";
    const name = userAgentFromString(userAgent).os.name?.toLowerCase() ?? "";
    if (name.includes("android")) return "android";
    if (name.includes("ios") || /ipad|iphone|ipod/i.test(userAgent)) return "ios";
    return "desktop";
  }
}
