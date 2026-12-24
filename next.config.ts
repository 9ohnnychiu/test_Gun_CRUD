import type {NextConfig} from 'next';

// Actions passes an empty secret when no custom Pages relay is configured.
const isPagesDemo = process.env.GITHUB_ACTIONS === 'true' &&
  process.env.GITHUB_WORKFLOW_REF?.startsWith('9ohnnychiu/test_Gun_CRUD/.github/workflows/nextjs.yml@');
const peers = process.env.NEXT_PUBLIC_GUN_PEERS;
const relayPeers = peers === 'off' ? '' : isPagesDemo && !peers ? 'https://peer.wallie.io/gun' : peers;

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_GUN_PEERS: relayPeers ?? '' },
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'export',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
