import { createClient } from "@supabase/supabase-js";
import { cleanUrl } from "./site";

let client;

// Browser client. Keeps the login session in the browser so the person stays signed in.
export function supabase() {
  if (!client) {
    client = createClient(
      cleanUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, "http://localhost:54321"),
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing-key"
    );
  }
  return client;
}
