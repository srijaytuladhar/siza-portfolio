import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets devices on the local network load dev assets (hot reload) over this IP.
  allowedDevOrigins: ["192.168.1.52"],
};

export default nextConfig;
