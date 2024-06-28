// next.config.mjs

/** @type {import('next').NextConfig} */

// Import the next-pwa module
import withPWA from "next-pwa";

// Configuration options for Next.js
const nextConfig = {
  reactStrictMode: true, // Enable React strict mode for improved error handling
  swcMinify: true, // Enable SWC minification for improved performance
  compiler: {
    // removeConsole: process.env.NEXT_PUBLIC_NODE_ENV !== "development", // Remove console.log in production
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

// Configuration object tells the next-pwa plugin
const pwaConfig = {
  dest: "public", // Destination directory for the PWA files
  // disable: process.env.NEXT_PUBLIC_NODE_ENV === "development", // Disable PWA in development mode
  disable: false,
  register: true, // Register the PWA service worker
  skipWaiting: true, // Skip waiting for service worker activation
};

// Export the combined configuration for Next.js with PWA support
export default withPWA(pwaConfig)(nextConfig);
