// The public address of the site. Forgiving on purpose: a missing "https://", quotes, spaces
// or a trailing slash must never stop the build.
export function siteUrl() {
  let v = String(process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/^["']+|["']+$/g, "").trim();
  if (!v && process.env.VERCEL_PROJECT_PRODUCTION_URL) v = String(process.env.VERCEL_PROJECT_PRODUCTION_URL).trim();
  if (!v) return "http://localhost:3000";
  if (!/^https?:\/\//i.test(v)) v = "https://" + v.replace(/^\/+/, "");
  try {
    return new URL(v).origin;
  } catch (e) {
    return "http://localhost:3000";
  }
}

// Same forgiving clean-up for the database address.
export function cleanUrl(value, fallback) {
  let v = String(value || "").trim().replace(/^["']+|["']+$/g, "").trim();
  if (!v) return fallback;
  if (!/^https?:\/\//i.test(v)) v = "https://" + v.replace(/^\/+/, "");
  try {
    return new URL(v).origin;
  } catch (e) {
    return fallback;
  }
}
