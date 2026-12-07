import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Phone,
} from 'lucide-react';
import {
  COLETA_IMAGE,
  PageRoute,
  WHATSAPP_COLETA_URL,
  buildHomeCollectionWhatsAppUrl,
  validateHomeCollection,
} from '../../data/saoLucasData';
import { ParallaxReveal } from '../ParallaxReveal';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface ColetaPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ColetaPage: React.FC<ColetaPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateHomeCollection(form);
    if (validationError) {
      setError(validationError);
      setSubmittedUrl(null);
      return;
    }
    setError(null);
    setSubmittedUrl(buildHomeCollectionWhatsAppUrl(form));
  };

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="rounded-b-[28px] bg-[#26347A] pt-28 pb-16 text-white lg:rounded-b-[38px] lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ParallaxReveal direction="left" className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[14px] text-white/75">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-[#7CE0FF]"
                >
                  Início
                </button>
                <ChevronRight className="h-4 w-4 text-white/50" aria-hidden="true" />
                <span className="text-white">Coleta domiciliar</span>
              </nav>

              <span className="mt-6 block text-[14px] font-semibold text-[#7CE0FF]">
                Coleta domiciliar
              </span>
              <h1 className="mt-2 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px]">
                A gente vai até você.
              </h1>
              <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
                Para facilitar a sua vida, o Laboratório São Lucas leva a coleta até a sua casa —
                com a mesma equipe técnica e o mesmo rigor das nossas unidades.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_COLETA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuvem-btn nuvem-btn-cyan inline-flex items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Pedir orçamento</span>
                  <span className="nuvem-btn-arrow" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
                <a
                  href="#formulario-coleta"
                  className="inline-flex items-center rounded-[14px] border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Preencher formulário
                </a>
              </div>
            </ParallaxReveal>

            <ParallaxReveal direction="right" className="lg:col-span-5">
              <div className="overflow-hidden rounded-[24px] bg-[#141F48] shadow-[0_24px_50px_rgba(8,17,48,0.4)]">
                <img
                  src={COLETA_IMAGE}
                  alt="Profissional do Laboratório São Lucas ao lado do carro de coleta domiciliar"
                  className="block aspect-[16/10] w-full object-cover"
                />
              </div>
            </ParallaxReveal>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="bg-[#F6FAFF] py-12">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-2xl border border-[#E2ECF7] bg-white p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FE] text-[#174B94]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-[13.5px] font-semibold text-[#54719E]">
                  Telefone
                </strong>
                <a
                  href="tel:+552127425684"
                  className="mt-1 block tabular-nums text-[17px] font-bold text-[#174B94] hover:underline"
                >
                  (21) 2742-5684
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#E2ECF7] bg-white p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FE] text-[#1A9E52]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div>
                <strong className="block text-[13.5px] font-semibold text-[#54719E]">
                  WhatsApp
                </strong>
                <a
                  href={WHATSAPP_COLETA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block tabular-nums text-[17px] font-bold text-[#174B94] hover:underline"
                >
                  (21) 98921-0646
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[#E2ECF7] bg-white p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FE] text-[#174B94]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-[13.5px] font-semibold text-[#54719E]">
                  Horário
                </strong>
                <p className="mt-1 text-[15px] font-semibold text-[#0F244D]">
                  Seg. a sex: 7h às 17h
                  <br />
                  Sábado: 7h às 10h30
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Budget Request Form */}
      <section id="formulario-coleta" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <ParallaxReveal direction="up" className="lg:col-span-5">
              <span className="block text-[14px] font-semibold text-[#0B74B8]">
                Orçamento
              </span>
              <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.15] text-[#174B94] sm:text-[40px]">
                Solicite a sua coleta domiciliar
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-[#2B4C7E]">
                Preencha os dados ao lado e a nossa equipe retorna com o orçamento e os horários
                disponíveis.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <span>Mesma equipe técnica das unidades</span>
                </li>
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <span>Atendimento em Teresópolis e região</span>
                </li>
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <span>Resultados disponíveis no portal on-line</span>
                </li>
              </ul>
            </ParallaxReveal>

            <ParallaxReveal direction="up" className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#E2ECF7] bg-[#F8FBFF] p-6 sm:p-8">
                {submittedUrl ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5 font-display text-[20px] font-bold">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden="true" />
                      <span>Pedido de coleta pronto para envio</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.6]">
                      Confirmamos os dados de <strong>{form.name}</strong> para o endereço{' '}
                      <strong>{form.address}</strong>. Clique abaixo para concluir pelo WhatsApp ou
                      edite seus dados se desejar.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#158444]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Confirmar no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="cursor-pointer rounded-xl border border-emerald-300 bg-white px-5 py-3 text-[14.5px] font-semibold text-emerald-900 hover:bg-emerald-100"
                      >
                        Fazer outro pedido
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="coleta-nome" className="block text-[14px] font-semibold text-[#0F244D]">
                        Nome completo *
                      </label>
                      <input
                        id="coleta-nome"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Nome completo do paciente"
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="coleta-tel" className="block text-[14px] font-semibold text-[#0F244D]">
                          Telefone / WhatsApp *
                        </label>
                        <input
                          id="coleta-tel"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(21) 99999-9999"
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="coleta-email" className="block text-[14px] font-semibold text-[#0F244D]">
                          E-mail
                        </label>
                        <input
                          id="coleta-email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="seu@email.com"
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="coleta-endereco" className="block text-[14px] font-semibold text-[#0F244D]">
                        Endereço da coleta *
                      </label>
                      <input
                        id="coleta-endereco"
                        type="text"
                        autoComplete="street-address"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Rua, número, bairro e cidade"
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="coleta-obs" className="block text-[14px] font-semibold text-[#0F244D]">
                        Exames desejados ou observações
                      </label>
                      <textarea
                        id="coleta-obs"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Informe os exames do pedido médico ou melhor horário..."
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="rounded-xl bg-rose-50 px-4 py-2.5 text-[14px] font-medium text-rose-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="nuvem-btn nuvem-btn-cyan inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536]"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>Enviar pedido pelo WhatsApp</span>
                      <span className="nuvem-btn-arrow" aria-hidden="true">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>

                    <p className="text-center text-[13.5px] text-[#54719E]">
                      Ao enviar, preparamos seu pedido para confirmação imediata no WhatsApp.
                    </p>
                  </form>
                )}
              </div>
            </ParallaxReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
