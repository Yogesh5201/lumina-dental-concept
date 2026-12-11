import { MetadataRoute } from 'next'
import { treatments } from "@/lib/data/treatments"
import { dentists } from "@/lib/data/dentists"
import { blogPosts } from "@/lib/data/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

  const routes = [
    "",
    "/about",
    "/contact",
    "/treatments",
    "/dentists",
    "/reviews",
    "/blog",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === "" ? 1 : 0.8,
  }))

  const treatmentRoutes = treatments.map((t) => ({
    url: `${baseUrl}/treatments/${t.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const dentistRoutes = dentists.map((d) => ({
    url: `${baseUrl}/dentists/${d.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const blogRoutes = blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...routes, ...treatmentRoutes, ...dentistRoutes, ...blogRoutes]
}
