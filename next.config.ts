import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  // Android only installs a file it recognises as an app package. Serving the
  // APKs as static files (fast, cacheable, works on any host) with these
  // headers makes phones offer "Install" instead of opening a blank page.
  async headers() {
    return [
      {
        source: "/downloads/:file*",
        headers: [
          {
            key: "Content-Type",
            value: "application/vnd.android.package-archive",
          },
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
