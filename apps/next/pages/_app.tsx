// Import necessary polyfills for React Native web support
import 'raf/polyfill'
import 'setimmediate'

// Import Google Fonts (Poppins)
import { Poppins } from 'next/font/google'
import Head from 'next/head'
import { Metadata } from 'next'
// Import core dependencies
import { Provider } from 'app/provider'
import React from 'react'
import type { AppProps } from 'next/app'
// import 'raf/polyfill'
// Import global styles
import '../global.css'
// Load Poppins font with Next.js optimization
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'], // Add additional weights if needed
})

export const metadata: Metadata = {
  title: 'Solito Example App',
  description: 'Expo + Next.js with Solito. By Fernando Rojo.',
  icons : "/favicon.ico"
}


function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* Head for SEO and Meta tags */}

      {/* Apply Poppins font globally by adding poppins.className */}
      <div
        className={poppins.className}
        style={{
          minHeight: '100vh',
        }}
      >
        {/* Wrap the application with custom Provider */}
        <Provider>
          <Component {...pageProps} />
        </Provider>
      </div>
    </>
  )
}

export default MyApp
