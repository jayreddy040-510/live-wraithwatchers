import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types based on our schema
export interface DatabaseSighting {
  id: number;
  sighting_date: string;
  latitude: number;
  longitude: number;
  city: string | null;
  state: string | null;
  notes: string | null;
  time_of_day: string | null;
  apparition_tag: string | null;
  image_url: string | null;
  inserted_at: string;
}
