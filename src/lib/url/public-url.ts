import { networkInterfaces } from "node:os";

/** What the server knows about the address a visitor used. */
export interface RequestOrigin {
  /** "host:port" from the Host or X-Forwarded-Host header. */
  host: string | null;
  /** "http" or "https", from X-Forwarded-Proto when behind a proxy. */
  protocol: string | null;
}

/**
 * One way of working out the address phones should use to reach this site.
 * Returns null when it does not apply, so the next strategy can try.
 */
export interface PublicUrlStrategy {
  resolve(origin: RequestOrigin): URL | null;
}

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1", "0.0.0.0"]);

function splitHost(host: string): { name: string; port: string } {
  const match = host.match(/^(\[[^\]]+\]|[^:]+)(?::(\d+))?$/);
  return { name: match?.[1] ?? host, port: match?.[2] ?? "" };
}

/** An address set by whoever deploys the site, in SITE_URL. Always wins. */
export class ConfiguredUrlStrategy implements PublicUrlStrategy {
  constructor(private readonly configured: string | undefined) {}

  resolve(): URL | null {
    if (!this.configured) return null;
    try {
      return new URL(this.configured);
    } catch {
      return null;
    }
  }
}

/** The address the visitor typed, as long as other devices can use it too. */
export class RequestHostStrategy implements PublicUrlStrategy {
  resolve({ host, protocol }: RequestOrigin): URL | null {
    if (!host || LOCAL_HOSTS.has(splitHost(host).name)) return null;
    return new URL(`${protocol ?? "http"}://${host}`);
  }
}

/**
 * When the site is opened as "localhost" on the demo laptop, a QR code for
 * localhost would point each phone at itself. Use the laptop's address on the
 * local network instead, so phones on the same Wi-Fi can reach it.
 */
export class LanAddressStrategy implements PublicUrlStrategy {
  constructor(
    private readonly interfaces: () => ReturnType<typeof networkInterfaces> = networkInterfaces,
    private readonly override: string | undefined = undefined,
  ) {}

  resolve({ host }: RequestOrigin): URL | null {
    if (!host) return null;
    const { name, port } = splitHost(host);
    if (!LOCAL_HOSTS.has(name)) return null;
    const lan = this.override ?? this.bestLanAddress();
    if (!lan) return null;
    return new URL(`http://${lan}${port ? `:${port}` : ""}`);
  }

  /** The most likely real network address: Wi-Fi or Ethernet, private range. */
  private bestLanAddress(): string | null {
    let best: { address: string; score: number } | null = null;
    for (const [name, entries] of Object.entries(this.interfaces())) {
      for (const entry of entries ?? []) {
        if (entry.family !== "IPv4" || entry.internal) continue;
        const score = LanAddressStrategy.score(name, entry.address);
        if (score > 0 && (!best || score > best.score)) {
          best = { address: entry.address, score };
        }
      }
    }
    return best?.address ?? null;
  }

  static score(interfaceName: string, address: string): number {
    const lower = interfaceName.toLowerCase();
    // Virtual adapters (VirtualBox, Hyper-V, WSL, Docker, VPNs) are not
    // reachable from phones.
    if (/(virtual|vbox|vmware|vethernet|wsl|docker|hyper-v|loopback|tailscale|zerotier)/.test(lower)) {
      return 0;
    }
    let score = 1;
    if (/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address)) score += 2;
    if (/(wi-?fi|wlan|wireless|^en|^eth|ethernet)/.test(lower)) score += 2;
    if (/^192\.168\.56\./.test(address)) score = 0; // VirtualBox host-only.
    return score;
  }
}

/** Tries each strategy in order: the first answer wins (chain of responsibility). */
export class PublicUrlResolver {
  constructor(
    private readonly strategies: readonly PublicUrlStrategy[],
    private readonly fallback: URL,
  ) {}

  resolve(origin: RequestOrigin): URL {
    for (const strategy of this.strategies) {
      const url = strategy.resolve(origin);
      if (url) return url;
    }
    return this.fallback;
  }
}
