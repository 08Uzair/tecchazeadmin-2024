const { withExpo } = require('@expo/next-adapter')

require('dotenv').config({
  path: '../../.env',
})

const env = {}

Object.keys(process.env).forEach((key) => {
  if (key.startsWith('NEXT_PUBLIC_')) {
    env[key] = process.env[key]
  }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // reanimated (and thus, Moti) doesn't work with strict mode currently...
  // https://github.com/nandorojo/moti/issues/224
  // https://github.com/necolas/react-native-web/pull/2330
  // https://github.com/nandorojo/moti/issues/224
  // once that gets fixed, set this back to true
  reactStrictMode: false,
  transpilePackages: [
    'react-native',
    'react-native-web',
    'solito',
    'moti',
    'app',
    'nativewind',
    'react-native-gesture-handler',
    'react-native-css-interop',
    'tailwind-merge',
    'clsx',
    'react-native-reanimated-carousel',
    '@babel/plugin-proposal-export-namespace-from',
    'expo-modules-core',
    'react-native-reanimated/plugin',
    'expo-constants',
    '@react-native-async-storage/async-storage',
    'react-native-reanimated',
    'react-native-draggable-flatlist',
  ],
  images: {
    domains: ['images.pexels.com', 'media1.tenor.com'],
  },
  env: env,
}

// Export configuration wrapped with Expo
module.exports = withExpo(nextConfig)
