/**
 * Author: Matthew Scarrott
 * Date: 2026-11-27
 * Description: This file creates and exports the single Supabase client used
 * across the whole IMR Movie Rental Portal. It takes in the project URL and
 * anonymous public key from the NEXT_PUBLIC_ environment variables defined in
 * .env.local. It validates that both values exist and throws a clear error if
 * either is missing, then passes them to createClient. Other files import this
 * client to read movies from the database and to handle admin login and logout.
 */

import { createClient } from "@supabase/supabase-js";

// Read connection settings from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Fail early with a readable message if the keys are missing
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Check .env.local or Vercel settings."
  );
}

// Shared client used by the whole app
export const supabase = createClient(supabaseUrl, supabaseAnonKey);