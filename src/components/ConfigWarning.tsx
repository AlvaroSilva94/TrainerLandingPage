import { AlertTriangle } from 'lucide-react';

export default function ConfigWarning() {
  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm z-[60] bg-amber-50 border border-amber-300 rounded-2xl shadow-xl p-5 animate-fade-in">
      <div className="flex gap-3">
        <AlertTriangle size={22} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-900 text-sm">Configuração em falta</p>
          <p className="text-amber-800 text-sm mt-1 leading-relaxed">
            Os cursos e inscrições não vão funcionar. Crie um ficheiro{' '}
            <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono">.env</code> na
            raiz do projeto com as chaves <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono">VITE_SUPABASE_URL</code>{' '}
            e <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono">VITE_SUPABASE_ANON_KEY</code>{' '}
            (veja o ficheiro <code className="bg-amber-100 px-1.5 py-0.5 rounded text-xs font-mono">.env.example</code>).
          </p>
        </div>
      </div>
    </div>
  );
}
