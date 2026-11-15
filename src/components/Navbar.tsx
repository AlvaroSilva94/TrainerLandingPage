import { useEffect, useRef, useState } from 'react';
import { GraduationCap, ChevronDown, Menu, X } from 'lucide-react';
import type { Route } from '@/lib/router';

interface NavbarProps {
  route: Route;
  navigate: (r: Route) => void;
}

export default function Navbar({ route, navigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCoursesOpen(false);
  }, [route]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isHome = route.name === 'home';
  const navBg = scrolled || !isHome
    ? 'bg-white shadow-md'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-slate-800' : 'text-white';
  const linkHover = scrolled || !isHome ? 'hover:text-teal-600' : 'hover:text-teal-300';

  const isActive = (name: string) => {
    if (route.name === name) return 'text-teal-600 font-semibold';
    return textColor;
  };

  const goTo = (r: Route) => {
    navigate(r);
    setMobileOpen(false);
    setCoursesOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => goTo({ name: 'home' })}
            className={`flex items-center gap-2 font-bold text-lg transition-colors ${textColor}`}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-600 text-white shadow-lg shadow-teal-600/30">
              <GraduationCap size={22} />
            </div>
            <span className="hidden sm:block">Formar<span className="text-teal-500">Pro</span></span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => goTo({ name: 'home' })}
              className={`transition-colors text-sm font-medium ${isActive('home')} ${linkHover}`}
            >
              Início
            </button>

            {/* Courses dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setCoursesOpen(!coursesOpen)}
                onMouseEnter={() => setCoursesOpen(true)}
                className={`flex items-center gap-1 transition-colors text-sm font-medium ${textColor} ${linkHover}`}
              >
                Cursos
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${coursesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                onMouseLeave={() => setCoursesOpen(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-2xl shadow-xl ring-1 ring-slate-200/60 overflow-hidden transition-all duration-200 ${
                  coursesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                }`}
              >
                <div className="p-2">
                  <button
                    onClick={() => goTo({ name: 'formacao' })}
                    className="w-full text-left p-3 rounded-xl hover:bg-teal-50 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                        <GraduationCap size={18} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">Formação</p>
                        <p className="text-xs text-slate-500 mt-0.5">Sessões ao vivo com certificado</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => goTo({ name: 'video-aula' })}
                    className="w-full text-left p-3 rounded-xl hover:bg-teal-50 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">Vídeo Aula</p>
                        <p className="text-xs text-slate-500 mt-0.5">Cursos em vídeo, no seu ritmo</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => goTo({ name: 'home' })}
              className={`transition-colors text-sm font-medium ${textColor} ${linkHover}`}
            >
              Sobre
            </button>
            <button
              onClick={() => goTo({ name: 'home' })}
              className={`transition-colors text-sm font-medium ${textColor} ${linkHover}`}
            >
              Contactos
            </button>

            <button
              onClick={() => goTo({ name: 'formacao' })}
              className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold shadow-lg shadow-teal-600/30 hover:bg-teal-700 hover:shadow-teal-600/40 transition-all"
            >
              Inscrever-se
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden ${textColor}`}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            <button
              onClick={() => goTo({ name: 'home' })}
              className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-teal-50 font-medium"
            >
              Início
            </button>
            <div className="px-4 py-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Cursos</p>
            </div>
            <button
              onClick={() => goTo({ name: 'formacao' })}
              className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-teal-50 font-medium"
            >
              <GraduationCap size={18} className="text-teal-600" />
              Formação
            </button>
            <button
              onClick={() => goTo({ name: 'video-aula' })}
              className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl text-slate-50 bg-slate-700 hover:bg-slate-600 font-medium rounded-xl"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Vídeo Aula
            </button>
            <button
              onClick={() => goTo({ name: 'home' })}
              className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-teal-50 font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => goTo({ name: 'home' })}
              className="block w-full text-left px-4 py-3 rounded-xl text-slate-700 hover:bg-teal-50 font-medium"
            >
              Contactos
            </button>
            <button
              onClick={() => goTo({ name: 'formacao' })}
              className="block w-full text-center px-4 py-3 rounded-xl bg-teal-600 text-white font-semibold mt-2"
            >
              Inscrever-se
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
