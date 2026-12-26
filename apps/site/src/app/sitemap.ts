import type { MetadataRoute } from 'next'
import { entries } from '@/catalog'
import { pages } from '@/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...pages.map(([href]) => href), ...entries.map(({ slug }) => `/componentes/${slug}/`)].map(
    (path) => ({
      url: `https://afrodite.socialapp.site${path}`,
    }),
  )
}
