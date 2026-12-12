export type { Course, CourseType } from '@/data/courses';
export { isSupabaseConfigured } from '@/lib/config';

import type { CourseType } from '@/data/courses';

export interface RegistrationInput {
  course_id: string;
  course_type: CourseType;
  course_title: string;
  course_price: number;
  course_duration: string | null;
  name: string;
  email: string;
  phone?: string;
}

export async function sendRegistration(input: RegistrationInput): Promise<void> {
  const functionUrl = `${import.meta.env.V_SUPABASE_URL}/functions/v1/send-registration-email`;
  const response = await fetch(functionUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${import.meta.env.V_SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error('Ocorreu um erro na inscrição. Tente novamente.');
  }
}
