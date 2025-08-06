import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pablpnszxcirqrayotmw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBhYmxwbnN6eGNpcnFyYXlvdG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0NTEzNTIsImV4cCI6MjA3MDAyNzM1Mn0.muGtHgm7IYB0njcYeQl70pcw2QP90Y6MT9b5qKkYrPM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);