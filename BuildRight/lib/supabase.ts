import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Replace with your actual Supabase credentials from your Supabase Project Settings
const supabaseUrl = 'https://lfrkssdfxudrazfxxgrv.supabase.co/';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxmcmtzc2RmeHVkcmF6Znh4Z3J2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNzcyMjUsImV4cCI6MjA4NzY1MzIyNX0.B-RRt7GbbBAdxp5t9uGN7tYwU8tXkaUkLioATXDQoNg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
