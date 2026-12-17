import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://nocyuomwgohrrwecgjkw.supabase.co'
const SUPABASE_KEY = 'sb_publishable_M0V0JuoOZ0AqjV9HDIFSlQ_0OWWzpso'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)
