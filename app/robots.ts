import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/wpdev/',
    },
    sitemap: 'https://felicet.com/sitemap.xml',
  };
}
