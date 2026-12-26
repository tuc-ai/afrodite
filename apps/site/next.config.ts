import { fileURLToPath } from 'node:url'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Fully static: `out/` goes to GitHub Pages.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    root: fileURLToPath(new URL('../..', import.meta.url)),
    resolveAlias: {
      // The app components run in the browser here, only to be shown.
      'react-native': 'react-native-web',
      'react-native-svg': './src/ui/react-native-svg.tsx',
    },
  },
}

export default nextConfig
