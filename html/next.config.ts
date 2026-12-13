import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Baseline security headers applied to every response. These raise the
// Lighthouse "Best Practices" score and harden the site without a strict CSP
// (which would need careful allow-listing for the inline scripts/fonts).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // Report-Only first: the browser logs violations without blocking anything.
  // Once the console stays clean in production, rename the key to
  // "Content-Security-Policy" to enforce it. 'unsafe-inline' is needed for the
  // inline theme/JSON-LD scripts and Next.js's streamed RSC payload.
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join("; "),
  },
];

// Files in /public keep the same name when they change, so they get a long but
// not immutable cache (hashed /_next/static assets are already immutable).
const publicAssetCache = {
  key: "Cache-Control",
  value: "public, max-age=2592000, stale-while-revalidate=86400",
};

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    // Remind about (and offer) upgrades only when a security advisory affects
    // the installed Next.js version.
    agentUpgrade: "security",
  },
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  images: {
    // Optimized partner logos change rarely: cache them for 30 days (default 4h).
    minimumCacheTTL: 2592000,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:all*(svg|png|jpg|jpeg|webp|ico)",
        headers: [publicAssetCache],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
