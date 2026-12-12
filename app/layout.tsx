import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import UpdateBanner from '@/components/UpdateBanner'
import ReadingPrefs from '@/components/ReadingPrefs'
import { I18nProvider } from '@/lib/i18n'
import { ChildrenProvider } from '@/lib/children'
import './globals.css'

const SITE = 'https://semplicementebimbi.it'
const DESC = 'App gratuita per bambini: supporto visivo passo-passo per la giornata e la scuola. Routine con immagini chiare, tempi visivi, storie sociali e lettura, senza pubblicità e senza suoni invasivi.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'SempliceMente Bimbi · la giornata e la scuola, un passo alla volta', template: '%s · SempliceMente Bimbi' },
  description: DESC,
  applicationName: 'SempliceMente Bimbi',
  keywords: ['routine visiva bambini', 'agenda visiva', 'timer visivo', 'storie sociali', 'supporto visivo', 'bisogni educativi speciali', 'neurodivergenza', 'leggere e capire', 'autonomia bambini', 'app gratuita bambini'],
  manifest: '/manifest.json',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'it_IT', url: SITE, siteName: 'SempliceMente Bimbi', title: 'SempliceMente Bimbi · la giornata e la scuola, un passo alla volta', description: DESC },
  twitter: { card: 'summary_large_image', title: 'SempliceMente Bimbi', description: DESC },
  // il codice di Google Search Console (metodo «tag HTML»): su Vercel, variabile NEXT_PUBLIC_GOOGLE_VERIFICATION
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'SempliceMente Bimbi' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#5468D8',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <I18nProvider>
          <ChildrenProvider>
            <ReadingPrefs />
            {children}
          </ChildrenProvider>
          <UpdateBanner />
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  )
}
