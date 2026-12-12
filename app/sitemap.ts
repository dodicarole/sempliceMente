import type { MetadataRoute } from 'next'

const SITE = 'https://semplicementebimbi.it'

/** Le pagine pubbliche da far conoscere a Google */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE + '/',         lastModified: now, changeFrequency: 'weekly',  priority: 1 },
    { url: SITE + '/scopri',   lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: SITE + '/sostieni', lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ]
}
