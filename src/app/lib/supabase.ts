import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Ini adalah "mesin" yang bakal kita panggil setiap mau ngirim data
export const supabase = createClient(supabaseUrl, supabaseAnonKey)