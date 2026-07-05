import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isSupabaseConfigured = !!(supabaseUrl && supabaseKey && supabaseUrl !== 'https://your-project.supabase.co');

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: false
      }
    })
  : null;

if (!isSupabaseConfigured) {
  console.log('⚠️ [SUPABASE] Supabase credentials not configured in environment variables or still set to defaults.');
  console.log('⚠️ [SUPABASE] Falling back to local file-based JSON database for seamless preview experience.');
} else {
  console.log('✅ [SUPABASE] Supabase PostgreSQL client initialized successfully.');
}
