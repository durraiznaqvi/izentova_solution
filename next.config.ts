import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";
// Google Analytics is allowed only when a measurement ID is configured at build time
const ga = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "");

/*
 * Pages are built as static HTML, so scripts cannot carry a per-request nonce;
 * Next.js needs 'unsafe-inline' for its own inline data. Everything else is
 * limited to this origin. Add any new third-party service here.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}${ga ? " https://www.googletagmanager.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${ga ? " https://*.google-analytics.com https://*.googletagmanager.com" : ""}`,
  "font-src 'self'",
  `connect-src 'self'${ga ? " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com" : ""}`,
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // browsers ignore this over plain http; add includeSubDomains only once every subdomain has HTTPS
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // the image optimizer may only read our own artwork
    localPatterns: [{ pathname: "/work/**" }, { pathname: "/brand/**" }, { pathname: "/telecom/**" }],
    remotePatterns: [],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // keep the *.vercel.app copies out of search results
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      // services folded into the four divisions; temporary until management confirms none returns
      { source: "/solutions/artificial-intelligence", destination: "/solutions/software-digital-development", permanent: false },
      { source: "/solutions/it-solutions", destination: "/solutions/software-digital-development", permanent: false },
      { source: "/solutions/cybersecurity", destination: "/solutions", permanent: false },
      { source: "/solutions/consulting", destination: "/solutions", permanent: false },
      { source: "/solutions/technology-consulting", destination: "/solutions", permanent: false },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
    ];
  },
};

export default nextConfig;
