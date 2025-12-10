import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY não definido no .env')
  throw new Error('Supabase env vars missing')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Também exporta default para compatibilidade com imports "import supabase from '../supabase'"
export default supabase
