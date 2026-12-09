/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    qualities: [75, 90],
  },

  allowedDevOrigins: ["10.202.235.77"],

  experimental: {
    agentFeedback: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;