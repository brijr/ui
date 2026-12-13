import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["shadcn"],
  outputFileTracingIncludes: {
    "/r/*": [
      "./registry.json",
      "./components.json",
      "./components/ui/**/*",
      "./components/lab/screens/*.tsx",
      "./lib/**/*",
      "./hooks/**/*",
      "./lint/**/*",
    ],
  },
  async redirects() {
    return [{ source: "/lab", destination: "/", permanent: true }]
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)application/vnd\\.shadcn\\.v1\\+json(.*)",
            },
          ],
          destination: "/r/base.json",
        },
        {
          source: "/",
          has: [
            {
              type: "header",
              key: "user-agent",
              value: "shadcn",
            },
          ],
          destination: "/r/base.json",
        },
        {
          source: "/",
          has: [
            {
              type: "header",
              key: "accept",
              value: "(.*)text/(markdown|plain)(.*)",
            },
          ],
          destination: "/llms.txt",
        },
      ],
    }
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [{ key: "Vary", value: "Accept, User-Agent" }],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
        ],
      },
      {
        source: "/r/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
        ],
      },
    ]
  },
}

export default nextConfig
