import type { MetadataRoute } from 'next'

/** Cosa può leggere Google: le pagine pubbliche sì, le API no */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: 'https://semplicementebimbi.it/sitemap.xml',
    host: 'https://semplicementebimbi.it',
  }
}
