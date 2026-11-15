import { CheckCircle2, CreditCard, Mail, Phone, Building, ArrowRight, Video, Calendar, Copy } from 'lucide-react';
import { useState } from 'react';
import type { Route } from '@/lib/router';

interface PaymentPageProps {
  courseType: 'formacao' | 'video_aula';
  userName: string;
  navigate: (r: Route) => void;
}

export default function PaymentPage({ courseType, userName, navigate }: PaymentPageProps) {
  const [copied, setCopied] = useState(false);
  const isFormacao = courseType === 'formacao';

  const iban = 'PT50 0002 0123 1234 5678 9015 4';
  const paypalEmail = 'formador@formarpro.pt';

  const handleCopy = () => {
    navigator.clipboard.writeText(iban.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fade-in min-h-screen bg-slate-50 pt-16">
      {/* Success banner */}
      <div className={`relative overflow-hidden ${isFormacao ? 'bg-gradient-to-br from-teal-600 to-teal-800' : 'bg-gradient-to-br from-sky-600 to-sky-800'}`}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur mb-6 animate-fade-in">
            <CheckCircle2 size={44} className="text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Inscrição confirmada{userName ? `, ${userName}` : ''}!
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            A sua inscrição foi registada com sucesso e o formador foi notificado.
            Para concluir, efetue o pagamento abaixo.
          </p>
        </div>
      </div>

      {/* Payment details */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Payment methods */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-1">Informações de Pagamento</h2>
            <p className="text-sm text-slate-500 mb-6">Escolha um dos métodos abaixo para efetuar o pagamento da inscrição.</p>

            {/* Bank transfer */}
            <div className="p-5 rounded-xl border-2 border-slate-100 hover:border-teal-300 transition-colors mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Building size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Transferência Bancária</h3>
                  <p className="text-xs text-slate-500">Multibanco / Home Banking</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Titular:</span>
                  <span className="font-medium text-slate-800">FormarPro - Formação Profissional</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 flex-shrink-0">IBAN:</span>
                  <span className="font-mono font-medium text-slate-800 text-right">{iban}</span>
                  <button
                    onClick={handleCopy}
                    className="flex-shrink-0 p-1.5 rounded-lg hover:bg-teal-100 text-teal-600 transition-colors"
                    aria-label="Copiar IBAN"
                  >
                    {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
              {copied && <p className="text-xs text-teal-600 mt-2">IBAN copiado!</p>}
            </div>

            {/* PayPal */}
            <div className="p-5 rounded-xl border-2 border-slate-100 hover:border-teal-300 transition-colors mb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                  <CreditCard size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">PayPal</h3>
                  <p className="text-xs text-slate-500">Pagamento online seguro</p>
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Email PayPal:</span>
                  <span className="font-medium text-slate-800">{paypalEmail}</span>
                </div>
              </div>
            </div>

            {/* MB Way */}
            <div className="p-5 rounded-xl border-2 border-slate-100 hover:border-teal-300 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">MB WAY</h3>
                  <p className="text-xs text-slate-500">Pagamento via telemóvel</p>
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Número MB WAY:</span>
                  <span className="font-medium text-slate-800">+351 912 345 678</span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
              <p className="text-sm text-amber-800">
                <strong>Importante:</strong> Após efetuar o pagamento, envie o comprovativo para
                <a href="mailto:formador@formarpro.pt" className="font-semibold underline ml-1">formador@formarpro.pt</a>
                com o assunto "Pagamento - {isFormacao ? 'Formação' : 'Vídeo Aula'}".
              </p>
            </div>
          </div>

          {/* What happens next */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
              <h2 className="text-lg font-bold text-slate-800 mb-5">O que acontece a seguir?</h2>

              {isFormacao ? (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">1. Efetue o pagamento</p>
                      <p className="text-xs text-slate-500 mt-1">Use qualquer um dos métodos ao lado.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">2. Envie o comprovativo</p>
                      <p className="text-xs text-slate-500 mt-1">Por email para o formador.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                      <Video size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">3. Receba o convite Teams</p>
                      <p className="text-xs text-slate-500 mt-1">Após o pagamento, o formador enviar-lhe-á um convite para a sessão no Microsoft Teams.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">1. Efetue o pagamento</p>
                      <p className="text-xs text-slate-500 mt-1">Use qualquer um dos métodos ao lado.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">2. Envie o comprovativo</p>
                      <p className="text-xs text-slate-500 mt-1">Por email para o formador.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                      <Video size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">3. Receba os vídeos</p>
                      <p className="text-xs text-slate-500 mt-1">Após o pagamento, o formador enviar-lhe-á os vídeos do curso.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Highlighted message */}
            <div className={`rounded-2xl shadow-xl p-6 ${isFormacao ? 'bg-teal-600' : 'bg-sky-600'}`}>
              <div className="flex items-start gap-3">
                <Calendar size={24} className="text-white flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-semibold text-sm leading-relaxed">
                    {isFormacao
                      ? 'Após o pagamento, o formador enviar-lhe-á um convite para a sessão no Microsoft Teams.'
                      : 'Após o pagamento, o formador enviar-lhe-á os vídeos do curso.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Back to courses */}
            <button
              onClick={() => navigate({ name: isFormacao ? 'formacao' : 'video-aula' })}
              className="w-full px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:border-teal-400 hover:text-teal-600 transition-all flex items-center justify-center gap-2 group"
            >
              Ver outros cursos
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
