import { siteUrl } from "@/lib/site";
export default function robots() {
  const site = siteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/mine", "/boost/", "/login", "/admin"] }],
    sitemap: site + "/sitemap.xml",
  };
}
