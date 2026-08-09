import "server-only";
import { createClient } from "@supabase/supabase-js";

// Server-only client — uses the service role key, bypasses RLS.
// Never import this file from a Client Component or expose SUPABASE_SERVICE_ROLE_KEY
// to the browser (no NEXT_PUBLIC_ prefix). See bao-mat-CHUAN-OWASP.md RULE-01/02.
export function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error("Missing Supabase env vars (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
  }
  return createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
