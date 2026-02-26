import { createClient } from '@supabase/supabase-js'

// These are read from environment variables — never hardcode credentials.
// Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Matches the submissions table schema in Supabase.
// is_read is optional — if the column doesn't exist in the table it will be undefined.
export type Submission = {
  id: number
  created_at: string
  name: string
  email: string
  subject: string | null
  message: string
  file_url: string | null
  is_read?: boolean   // optional — add this column with ALTER TABLE if you want read tracking
}
