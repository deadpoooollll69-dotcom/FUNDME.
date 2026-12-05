import { createClient } from "@supabase/supabase-js";
import { cleanUrl } from "./site";

const URL = cleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, "http://localhost:54321");
const opts = { auth: { persistSession: false, autoRefreshToken: false } };

// Public read-only access, used to draw pages on the server so Google can read them.
export function anonClient() {
  return createClient(URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing-key", opts);
}

// Full access. Only ever used inside /app/api routes, never sent to the browser.
export function adminClient() {
  return createClient(URL, process.env.SUPABASE_SERVICE_ROLE_KEY || "missing-key", opts);
}
