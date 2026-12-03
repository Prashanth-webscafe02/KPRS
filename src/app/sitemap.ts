import type { MetadataRoute } from 'next';
import { company, process, products } from '@/content/company';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.officialSite;
  const paths = [
    '', '/about', '/infrastructure', '/certifications', '/standards', '/clients', '/careers',
    '/products', ...products.map(p => `/products/${p.slug}`),
    '/manufacturing', ...process.map(s => `/manufacturing/${s.slug}`),
    '/services', '/installations', '/gallery', '/contact',
  ];
  return paths.map(p => ({ url: `${base}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : .7 }));
}
