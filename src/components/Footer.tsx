import { GraduationCap, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import type { Route } from '@/lib/router';

interface FooterProps {
  navigate: (r: Route) => void;
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-teal-600">
                <GraduationCap size={22} />
              </div>
              Formar<span className="text-teal-400">Pro</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Formação profissional certificada e vídeo-aulas para impulsionar a sua carreira. Aprenda com um formador experiente, no seu ritmo.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Cursos</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => navigate({ name: 'formacao' })}
                  className="hover:text-teal-400 transition-colors"
                >
                  Formação (ao vivo)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate({ name: 'video-aula' })}
                  className="hover:text-teal-400 transition-colors"
                >
                  Vídeo Aula (online)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate({ name: 'home' })}
                  className="hover:text-teal-400 transition-colors"
                >
                  Início
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contactos</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-teal-400 flex-shrink-0" />
                <span>formador@formarpro.pt</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-teal-400 flex-shrink-0" />
                <span>+351 912 345 678</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-teal-400 flex-shrink-0" />
                <span>Lisboa, Portugal</span>
              </li>
              <li className="flex items-center gap-3">
                <Linkedin size={18} className="text-teal-400 flex-shrink-0" />
                <span>/in/formadorpro</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} FormarPro. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
