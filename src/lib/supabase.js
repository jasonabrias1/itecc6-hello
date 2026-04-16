import { createClient } from '@supabase/supabase-js' 
const supabaseUrl = 'https://vadgifixabzlixgbgpma.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZhZGdpZml4YWJ6bGl4Z2JncG1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzMTczMjcsImV4cCI6MjA5MTg5MzMyN30.yJDyvjvtqJwbpXnNxdWVWG_QoIzKavsEcv9c9kvPgws' 
export const supabase = createClient(supabaseUrl, supabaseKey)