import { siteUrl } from "@/lib/site";
import { getStartups } from "@/lib/data";

export const revalidate = 3600;

// Google reads this list to find every page. It updates itself as startups are added.
export default async function sitemap() {
  const site = siteUrl();
  const startups = await getStartups();
  return [
    { url: site + "/", changeFrequency: "weekly", priority: 1 },
    { url: site + "/browse", changeFrequency: "daily", priority: 0.9 },
    { url: site + "/top", changeFrequency: "daily", priority: 0.7 },
    { url: site + "/list", changeFrequency: "monthly", priority: 0.6 },
    ...startups.map((s) => ({
      url: `${site}/startup/${s.id}`,
      lastModified: s.created_at,
      changeFrequency: "daily",
      priority: 0.8,
    })),
  ];
}
