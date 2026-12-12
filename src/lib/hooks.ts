import { getCoursesByType, courses, type CourseType, type Course } from '@/data/courses';

export function useCourses(type: CourseType): { courses: Course[]; loading: boolean } {
  return { courses: getCoursesByType(type), loading: false };
}

export function useFeaturedCourses(): { courses: Course[]; loading: boolean } {
  return { courses: courses.slice(0, 6), loading: false };
}
