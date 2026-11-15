import { useEffect, useState } from 'react';
import { supabase, type Course } from '@/lib/supabase';

export function useCourses(type: 'formacao' | 'video_aula') {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('type', type)
        .order('created_at', { ascending: true });

      if (!cancelled && !error) {
        setCourses(data as Course[]);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [type]);

  return { courses, loading };
}

export function useFeaturedCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .order('created_at', { ascending: true });

      if (!cancelled && !error) {
        setCourses((data as Course[]).slice(0, 6));
      }
      if (!cancelled) setLoading(false);
    })();
    return () => { cancelled = true; };
  }, []);

  return { courses, loading };
}
