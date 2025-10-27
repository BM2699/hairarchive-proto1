// Supabase Configuration
// Replace with your actual values from Supabase Dashboard > Settings > API

const SUPABASE_URL = 'https://jxstvjiguceabufyculn.supabase.co'; // e.g., https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4c3R2amlndWNlYWJ1ZnljdWxuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1MjM2MDEsImV4cCI6MjA3NzA5OTYwMX0.4Mmxa8oiPC4j5k7ulMz60NoxpewnAPc8-DKEeOBfMBg'; // Long string from API settings

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('✓ Supabase initialized');
console.log('✓ Project URL:', SUPABASE_URL);