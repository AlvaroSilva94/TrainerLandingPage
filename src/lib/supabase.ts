import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'placeholder-anon-key';

export const isSupabaseConfigured =
  Boolean(import.meta.env.VITE_SUPABASE_URL) && Boolean(import.meta.env.VITE_SUPABASE_ANON_KEY);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type CourseType = 'formacao' | 'video_aula';

export interface Course {
  id: string;
  title: string;
  description: string;
  type: CourseType;
  price: number;
  duration: string | null;
  image_url: string | null;
  featured: boolean;
  created_at: string;
}

export interface RegistrationInput {
  course_id: string;
  course_type: CourseType;
  name: string;
  email: string;
  phone?: string;
}

export interface Registration extends RegistrationInput {
  id: string;
  created_at: string;
}
