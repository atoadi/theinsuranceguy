import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';
import { MAJOR_CITY_META, toCitySlug } from '@/lib/city-seo-data';
import { STATIC_RESOURCES } from '@/lib/static-resources';
import { ON_ROAD_MODELS, ON_ROAD_CITIES } from '@/lib/on-road-data';

function isValidCityName(city: string): boolean {
  const c = city.trim();
  if (c.length < 3) return false;
  // Filter obvious street-fragment / punctuation typos like "a. c lane" or "a.i .area"
  if (c.includes('.')) return false;
  if (/\b(lane|road|marg|area|nagar|sector|phase|block)\b/i.test(c)) return false;
  return true;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.theinsuranceguy.in';

  // 1. SUPABASE CONNECTION
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  
  const { data: cities } = await supabase.from('garages').select('c');
  
  // Clean up: unique, lowercase, valid city names only
  const uniqueCities = Array.from(
    new Set(cities?.map((item) => item.c?.toLowerCase().trim()).filter((c): c is string => Boolean(c && isValidCityName(c))))
  );

  // 2. GARAGE CITY URL GENERATION
  const cityUrls = uniqueCities.map((city) => ({
    url: `${baseUrl}/garages/${encodeURIComponent(city!)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // 3. PROGRAMMATIC INSURANCE CITY PAGES
  const insuranceCitySlugs = Array.from(
    new Set([...Object.keys(MAJOR_CITY_META), ...uniqueCities.map((c) => toCitySlug(c!))])
  );
  const insuranceCityUrls = insuranceCitySlugs.map((slug) => ({
    url: `${baseUrl}/insurance/${encodeURIComponent(slug)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 3B. ON-ROAD PRICE MATRIX URLS
  const onRoadUrls: MetadataRoute.Sitemap = [];
  for (const m of ON_ROAD_MODELS) {
    for (const c of ON_ROAD_CITIES) {
      onRoadUrls.push({
        url: `${baseUrl}/on-road-price/${m.slug}/${c.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  const { data: blogs } = await supabase.from('blogs').select('slug, updated_at').eq('is_published', true);

  // 4. BLOG URL GENERATION
  const blogMap = new Map<string, string>();
  for (const p of STATIC_RESOURCES) {
    blogMap.set(p.slug, p.updated_at || new Date().toISOString());
  }
  for (const post of blogs || []) {
    blogMap.set(post.slug, post.updated_at || new Date().toISOString());
  }
  const blogUrls = Array.from(blogMap.entries()).map(([slug, updated]) => ({
    url: `${baseUrl}/resources/${slug}`,
    lastModified: new Date(updated),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // 5. CORE PAGES
  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/tp-insurance`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/new-car-audit`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/calculator`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/on-road-price`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/insurance`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/garages`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/emergency`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/resources`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/private-car`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/warranty`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ];

  return [...corePages, ...onRoadUrls, ...insuranceCityUrls, ...blogUrls, ...cityUrls];
}