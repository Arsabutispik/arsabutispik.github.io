import type { Metadata } from 'next';

export const siteUrl = 'https://ispik.dev';

const image = {
  url: '/android-chrome-512x512.png',
  width: 512,
  height: 512,
  alt: "İspik's Avatar",
};

// Next.js replaces nested openGraph/twitter objects instead of merging them,
// so each page has to provide the complete set.
export function pageMetadata({ title, description, path, publishedTime }: {
  title: string;
  description: string;
  path: string;
  publishedTime?: string;
}): Metadata {
  const shared = { url: path, siteName: "İspik's Portfolio", locale: 'en_GB', title, description, images: [image] };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: 'article', publishedTime }
      : { ...shared, type: 'website' },
    twitter: { card: 'summary', title, description, images: [image.url] },
  };
}
