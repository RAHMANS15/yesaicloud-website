import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
 const base='https://yesaicloud.com';
 return ['','/cloud-services','/microsoft-365-security','/ai-solutions','/it-infrastructure','/solutions','/about','/contact','/privacy'].map(path=>({url:base+path,changeFrequency:path?'monthly':'weekly',priority:path?0.7:1}));
}
