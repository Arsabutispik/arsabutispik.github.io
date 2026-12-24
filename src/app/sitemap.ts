import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/projects` },
    { url: `${siteUrl}/blog` },
    ...getAllPosts().map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.date || undefined,
    })),
  ];
}
