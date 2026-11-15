import { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle, Award, Users, Clock, BookOpen, CheckCircle2, Star } from 'lucide-react';
import type { Route } from '@/lib/router';
import { useFeaturedCourses } from '@/lib/hooks';

interface HomePageProps {
  navigate: (r: Route) => void;
}

export default function HomePage({ navigate }: HomePageProps) {
  const { courses, loading } = useFeaturedCourses();

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900 to-slate-800" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-sm font-medium mb-6 animate-fade-in-up">
              <Star size={14} fill="currentColor" />
              Formação profissional certificada
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Invista no seu <span className="text-teal-400">conhecimento</span>, transforme o seu futuro
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Cursos de formação ao vivo e vídeo-aulas flexíveis, lecionados por um formador experiente.
              Aprenda competências reais com certificado de conclusão.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => navigate({ name: 'formacao' })}
                className="px-8 py-4 rounded-xl bg-teal-500 text-white font-semibold shadow-xl shadow-teal-500/30 hover:bg-teal-400 hover:shadow-teal-500/40 transition-all flex items-center justify-center gap-2 group"
              >
                Ver Formações
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate({ name: 'video-aula' })}
                className="px-8 py-4 rounded-xl bg-white/10 backdrop-blur text-white font-semibold border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle size={20} />
                Vídeo Aulas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
            {[
              { icon: Users, value: '500+', label: 'Formandos' },
              { icon: BookOpen, value: '6', label: 'Cursos disponíveis' },
              { icon: Award, value: '100%', label: 'Certificado' },
              { icon: Clock, value: '10+ anos', label: 'Experiência' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <stat.icon size={22} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Cursos em Destaque</h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              Escolha entre as nossas formações ao vivo ou vídeo-aulas e comece a aprender hoje mesmo.
            </p>
          </div>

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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} navigate={navigate} />
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <div className="inline-flex gap-3">
              <button
                onClick={() => navigate({ name: 'formacao' })}
                className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:border-teal-400 hover:text-teal-600 transition-all"
              >
                Todas as Formações
              </button>
              <button
                onClick={() => navigate({ name: 'video-aula' })}
                className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:border-teal-400 hover:text-teal-600 transition-all"
              >
                Todas as Vídeo Aulas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Porquê escolher a FormarPro?</h2>
            <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
              Uma experiência de aprendizagem profissional, flexível e certificada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: 'Certificado de Conclusão', desc: 'Todos os nossos cursos incluem certificado de participação reconhecido.' },
              { icon: Users, title: 'Acompanhamento Personalizado', desc: 'Suporte directo com o formador durante todo o período de formação.' },
              { icon: Clock, title: 'Flexibilidade Total', desc: 'Aprenda ao seu ritmo com vídeo-aulas ou participe em sessões ao vivo.' },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:border-teal-200 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon size={26} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-teal-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
            Inscreva-se num curso hoje e dê o próximo passo na sua carreira profissional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate({ name: 'formacao' })}
              className="px-8 py-4 rounded-xl bg-white text-teal-700 font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Inscrever em Formação
            </button>
            <button
              onClick={() => navigate({ name: 'video-aula' })}
              className="px-8 py-4 rounded-xl bg-teal-800 text-white font-semibold border border-teal-500 hover:bg-teal-900 transition-all"
            >
              Ver Vídeo Aulas
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function CourseCard({ course, navigate }: { course: import('@/lib/supabase').Course; navigate: (r: Route) => void }) {
  const isFormacao = course.type === 'formacao';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image_url || ''}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isFormacao ? 'bg-teal-600 text-white' : 'bg-sky-600 text-white'
          }`}>
            {isFormacao ? 'Formação' : 'Vídeo Aula'}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-slate-700 backdrop-blur">
            €{course.price.toFixed(2).replace('.', ',')}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <Clock size={14} />
          <span>{course.duration}</span>
        </div>
        <h3 className="font-semibold text-slate-800 text-lg leading-snug mb-2">{course.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">{course.description}</p>
        <button
          onClick={() => navigate({ name: 'register', courseId: course.id, courseType: course.type })}
          className="w-full px-4 py-2.5 rounded-xl bg-teal-50 text-teal-700 font-semibold text-sm hover:bg-teal-600 hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
        >
          Inscrever-se
          <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
