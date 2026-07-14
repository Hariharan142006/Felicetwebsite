import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://felicet.com';

  const routes = [
    '',
    '/about-us',
    '/contact',
    '/gallery',
    '/our-businesses',
    '/our-businesses/av-multimedia',
    '/our-businesses/construction',
    '/our-businesses/construction-management',
    '/our-businesses/data-centers',
    '/our-businesses/it-infrastructure',
    '/our-businesses/wind-energy',
    '/our-work',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return [...routes];
}
