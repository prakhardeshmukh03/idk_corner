import type { MetadataRoute } from 'next';
import { neonProducts } from '@/lib/catalog';
import { collections } from '@/lib/brand';
export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://idk.store'; return [{ url: base, lastModified: new Date() }, { url: `${base}/shop`, lastModified: new Date() }, { url: `${base}/custom-neon`, lastModified: new Date() }, { url: `${base}/custom-logo`, lastModified: new Date() }, ...neonProducts.map((p) => ({ url: `${base}/shop/${p.slug}`, lastModified: new Date() })), ...collections.map((c) => ({ url: `${base}/collections/${c.slug}`, lastModified: new Date() }))]; }
