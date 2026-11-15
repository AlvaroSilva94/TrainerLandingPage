import { ArrowRight, Clock, Tag } from 'lucide-react';
import type { Route } from '@/lib/router';
import { useCourses } from '@/lib/hooks';
import type { Course } from '@/lib/supabase';

interface CourseListPageProps {
  type: 'formacao' | 'video_aula';
  navigate: (r: Route) => void;
}

export default function CourseListPage({ type, navigate }: CourseListPageProps) {
  const { courses, loading } = useCourses(type);

  const isFormacao = type === 'formacao';
  const title = isFormacao ? 'Formações' : 'Vídeo Aulas';
  const subtitle = isFormacao
    ? 'Sessões de formação ao vivo com certificado de conclusão. Aprenda interagindo diretamente com o formador.'
    : 'Cursos completos em vídeo, disponíveis para ver no seu ritmo. Aprenda quando e onde quiser.';
  const accentColor = isFormacao ? 'teal' : 'sky';
  const heroGradient = isFormacao
    ? 'from-teal-600 via-teal-700 to-slate-800'
    : 'from-sky-600 via-sky-700 to-slate-800';

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className={`relative pt-28 pb-16 bg-gradient-to-br ${heroGradient}`}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-white">{title}</h1>
            <p className="mt-4 text-lg text-white/80 leading-relaxed">{subtitle}</p>
          </div>
        </div>
      </section>

      {/* Course grid */}
      <section className="py-16 bg-slate-50 min-h-[400px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-pulse">
                  <div className="h-48 bg-slate-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-20" />
                    <div className="h-6 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400 text-lg">Nenhum curso disponível de momento.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} navigate={navigate} accentColor={accentColor} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function CourseCard({
  course,
  navigate,
  accentColor,
}: {
  course: Course;
  navigate: (r: Route) => void;
  accentColor: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
      <div className="relative h-52 overflow-hidden">
        <img
          src={course.image_url || ''}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/90 text-slate-800 backdrop-blur flex items-center gap-1">
            <Tag size={12} />
            €{course.price.toFixed(2).replace('.', ',')}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
          <Clock size={14} />
          <span>{course.duration}</span>
        </div>
        <h3 className="font-semibold text-slate-800 text-lg leading-snug mb-2">{course.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-1">{course.description}</p>
        <button
          onClick={() => navigate({ name: 'register', courseId: course.id, courseType: course.type })}
          className={`w-full px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 group/btn ${
            accentColor === 'teal'
              ? 'bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white'
              : 'bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white'
          }`}
        >
          Inscrever-se
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
