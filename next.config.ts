import type { NextConfig } from 'next'
import { FIRE_TV_APK_URL, FIRE_TV_PATH } from './lib/constants'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Temporary (307) on purpose: the target changes with every Fire TV release.
  redirects: async () => [{ source: FIRE_TV_PATH, destination: FIRE_TV_APK_URL, permanent: false }],
}

export default nextConfig
