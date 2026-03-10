// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── Images ────────────────────────────────────────────────────────────────
  images: {
    // Allow optimisation for images hosted on external domains (add yours here)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      // Add any other external image domains you use, e.g. Cloudinary:
      // { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    // Formats served by the Next.js Image Optimization API
    formats: ["image/avif", "image/webp"],
  },

  // ─── Compiler ──────────────────────────────────────────────────────────────
  compiler: {
    // Remove console.log statements in production builds
    removeConsole: process.env.NODE_ENV === "production",
  },

  // ─── Headers (security + performance) ─────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      // Cache static assets aggressively
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // ─── Redirects ─────────────────────────────────────────────────────────────
  async redirects() {
    return [
      // Example: redirect old /portfolio path to /projects
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
    ];
  },

  // ─── Environment variables exposed to the browser ─────────────────────────
  // (prefix with NEXT_PUBLIC_ to expose automatically; list here for clarity)
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  },

  // ─── Experimental ─────────────────────────────────────────────────────────
  experimental: {
    // Enable optimised package imports for icon sets / large libs
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;