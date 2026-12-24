import type { Metadata, Viewport } from 'next'
import { Poppins, Libre_Baskerville, IBM_Plex_Mono, Fredoka } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import { ThemeProvider } from '../components/ThemeProvider'
import KatanaTransition from '@/components/KatanaTransition'
import Navigation from '@/components/Navigation'
import Analytics from '@/components/Analytics'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const libreBaskerville = Libre_Baskerville({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

// Rounded, bubbly display face for the homepage headlines — matches the soft
// sky + neon-dusk mood far better than the techy mono.
const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})
//this is just to be able to meta data
export const metadata: Metadata = {
  title: 'Aamir Tinwala | Developer & IB Student',
  description: 'Portfolio of Aamir Tinwala, a Grade 12 IB student building software, hardware and robots: FIRST Tech Challenge, a drone water rescue system, an 81% smaller surveillance codec, and more.',
  keywords: ['Full-Stack Developer', 'React', 'Next.js', 'TypeScript', 'ESP32', 'FIRST Tech Challenge', 'Student Developer'],
  authors: [{ name: 'Aamir Tinwala' }],
  openGraph: {
    title: 'Aamir Tinwala | Developer & IB Student',
    description: 'Software, hardware and robots built by a Grade 12 IB student.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: the fonts-loaded script and theme toggling
    // mutate <html> classes before React hydrates.
    // data-scroll-behavior lets Next jump to the top on navigation instead of
    // smooth-scrolling the whole new page past the visitor.
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning className={`${poppins.variable} ${libreBaskerville.variable} ${ibmPlexMono.variable} ${fredoka.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Add font-display swap for better loading */}
        <style dangerouslySetInnerHTML={{
          __html: `
            @font-face {
              font-family: 'Poppins-fallback';
              src: local('Arial'), local('Helvetica'), local('sans-serif');
              ascent-override: 92%;
              descent-override: 22%;
              line-gap-override: 0%;
              size-adjust: 105%;
            }
            
            /* Prevent layout shifts during font loading */
            body {
              font-family: 'Poppins-fallback', system-ui, -apple-system, sans-serif;
            }
            
            .fonts-loaded body {
              font-family: var(--font-sans), 'Poppins-fallback', system-ui, -apple-system, sans-serif;
            }
          `
        }} />
      </head>
      <body className={poppins.className}>
        <div className="global-pcb-grid"></div>
        <ThemeProvider>
          <Navigation />
          <KatanaTransition>
            {children}
          </KatanaTransition>
        </ThemeProvider>

        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        
        {/* Add script to detect when fonts are loaded */}
        <script dangerouslySetInnerHTML={{
          __html: `
            if ('fonts' in document) {
              document.fonts.ready.then(() => {
                document.documentElement.classList.add('fonts-loaded');
              });
            }
          `
        }} />
      </body>
    </html>
  )
}