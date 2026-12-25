import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app is fully client-side, so it ships as static files (no Next.js server in production).
  // Security headers live in vercel.json because static exports ignore `headers()` here.
  output: "export",
  // Both options stop `next dev` from writing its own instructions into AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
