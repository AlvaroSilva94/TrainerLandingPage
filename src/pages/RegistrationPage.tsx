import { useEffect, useState } from 'react';
import { ArrowLeft, User, Mail, Phone, Loader2, CheckCircle2, AlertCircle, Clock, Tag } from 'lucide-react';
import type { Route } from '@/lib/router';
import { supabase, type Course } from '@/lib/supabase';

interface RegistrationPageProps {
  courseId: string;
  courseType: 'formacao' | 'video_aula';
  navigate: (r: Route) => void;
}

export default function RegistrationPage({ courseId, courseType, navigate }: RegistrationPageProps) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .maybeSingle();

      if (!cancelled) {
        if (error || !data) {
          setError('Curso não encontrado.');
        } else {
          setCourse(data as Course);
        }
        setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [courseId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Por favor, preencha o nome e o email.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const functionUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-registration-email`;
      const response = await fetch(functionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          course_id: courseId,
          course_type: courseType,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error('Ocorreu um erro na inscrição. Tente novamente.');
      }

      navigate({
        name: 'payment',
        courseType,
        userName: form.name.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const isFormacao = courseType === 'formacao';
  const heroGradient = isFormacao
    ? 'from-teal-600 via-teal-700 to-slate-800'
    : 'from-sky-600 via-sky-700 to-slate-800';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-16">
        <Loader2 size={32} className="animate-spin text-teal-600" />
      </div>
    );
  }

  if (error && !course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-16">
        <div className="text-center">
          <AlertCircle size={40} className="text-red-500 mx-auto mb-4" />
          <p className="text-slate-600">{error}</p>
          <button
            onClick={() => navigate({ name: isFormacao ? 'formacao' : 'video-aula' })}
            className="mt-4 text-teal-600 font-semibold hover:underline"
          >
            Voltar aos cursos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in min-h-screen bg-slate-50">
      {/* Hero */}
      <section className={`relative pt-28 pb-12 bg-gradient-to-br ${heroGradient}`}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate({ name: isFormacao ? 'formacao' : 'video-aula' })}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium mb-6"
          >
            <ArrowLeft size={18} />
            Voltar aos cursos
          </button>
          <div className="flex items-center gap-4">
            {course?.image_url && (
              <img
                src={course.image_url}
                alt={course.title}
                className="w-20 h-20 rounded-2xl object-cover shadow-lg hidden sm:block"
              />
            )}
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                isFormacao ? 'bg-teal-400/30 text-teal-100' : 'bg-sky-400/30 text-sky-100'
              }`}>
                {isFormacao ? 'Formação' : 'Vídeo Aula'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">{course?.title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            {/* Course summary */}
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h2 className="font-semibold text-slate-800 mb-3">Resumo do curso</h2>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock size={16} className="text-slate-400" />
                  <span>{course?.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Tag size={16} className="text-slate-400" />
                  <span className="font-semibold">€{course ? course.price.toFixed(2).replace('.', ',') : ''}</span>
                </div>
              </div>
            </div>

            {/* Form fields */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <h2 className="font-semibold text-slate-800 text-lg mb-1">Inscrição</h2>
                <p className="text-sm text-slate-500 mb-5">Preencha os seus dados para se inscrever no curso.</p>
              </div>

              {error && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm animate-fade-in">
                  <AlertCircle size={18} className="flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Nome completo <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-slate-800"
                    placeholder="O seu nome"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-slate-800"
                    placeholder="o.seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Telefone <span className="text-slate-400 font-normal">(opcional)</span>
                </label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-slate-800"
                    placeholder="+351 912 345 678"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full px-6 py-4 rounded-xl bg-teal-600 text-white font-semibold shadow-lg shadow-teal-600/30 hover:bg-teal-700 hover:shadow-teal-600/40 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      A processar inscrição...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={20} />
                      Confirmar Inscrição
                    </>
                  )}
                </button>
                <p className="text-xs text-slate-400 text-center mt-3">
                  Ao inscrever-se, receberá informações de pagamento por email.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
