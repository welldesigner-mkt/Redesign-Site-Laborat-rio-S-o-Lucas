import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Phone,
} from 'lucide-react';
import {
  COLETA_IMAGE,
  HomeCollectionFieldErrors,
  PageRoute,
  WHATSAPP_COLETA_URL,
  buildHomeCollectionMessageText,
  buildHomeCollectionWhatsAppUrl,
  formatBrazilPhoneInput,
  validateHomeCollectionFields,
} from '../../data/saoLucasData';
import { PageHero } from '../PageHero';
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
  const [fieldErrors, setFieldErrors] = useState<HomeCollectionFieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof typeof form, value: string) => {
    const nextValue = field === 'phone' ? formatBrazilPhoneInput(value) : value;
    setForm((prev) => ({ ...prev, [field]: nextValue }));
    if (field in fieldErrors && fieldErrors[field as keyof HomeCollectionFieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateHomeCollectionFields(form);
    if (errors.name || errors.phone || errors.email || errors.address) {
      setFieldErrors(errors);
      setSubmittedUrl(null);
      return;
    }
    setFieldErrors({});
    setCopied(false);
    setSubmittedUrl(buildHomeCollectionWhatsAppUrl(form));
  };

  const handleCopyMessage = async () => {
    const text = buildHomeCollectionMessageText(form);
    try {
      await navigator.clipboard?.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        currentLabel="Coleta domiciliar"
        onNavigateHome={() => onNavigate('home')}
        title={
          <>
            <span className="font-normal text-white/95">A gente vai</span> até{'\u00A0'}você.
          </>
        }
        subtitle={`Para facilitar a sua vida, o Laboratório São Lucas leva a coleta até a sua casa — com a mesma equipe técnica e o mesmo rigor das nossas\u00A0unidades.`}
        imageSrc={COLETA_IMAGE}
        imageAlt="Profissional do Laboratório São Lucas ao lado do carro de coleta domiciliar"
        imagePositionClass="object-[65%_25%]"
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={WHATSAPP_COLETA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536]"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>Pedir orçamento</span>
            <span className="nuvem-btn-arrow" aria-hidden="true">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href="#formulario-coleta"
            className="inline-flex min-h-[44px] items-center rounded-[14px] border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/20"
          >
            Preencher formulário
          </a>
        </div>
      </PageHero>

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
              <h2 className="font-display text-[32px] font-bold leading-[1.15] text-[#174B94] sm:text-[40px] text-balance">
                <span className="font-normal">Solicite a sua</span> coleta{'\u00A0'}domiciliar
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-[#2B4C7E] text-pretty">
                Preencha os dados ao lado e a nossa equipe retorna com o orçamento e os horários{'\u00A0'}disponíveis.
              </p>

              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <span>Mesma equipe técnica das unidades</span>
                </li>
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <span>Atendimento em Teresópolis e região</span>
                </li>
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <span>Resultados disponíveis no portal on-line</span>
                </li>
              </ul>
            </ParallaxReveal>

            <ParallaxReveal direction="up" className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#E2ECF7] bg-[#F8FBFF] p-6 sm:p-8">
                {submittedUrl ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5 font-display text-[20px] font-bold">
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>Pedido de coleta pronto para envio</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.6] text-pretty">
                      Revise os dados de <strong>{form.name}</strong> para o endereço{' '}
                      <strong>{form.address}</strong> e envie diretamente pelo{'\u00A0'}WhatsApp:
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-emerald-200 bg-white/85 p-3.5 font-sans text-[13.5px] leading-[1.5] text-emerald-950">
                      {buildHomeCollectionMessageText(form)}
                    </pre>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#158444] active:scale-[0.96]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Confirmar no WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-[14.5px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 active:scale-[0.96]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                            <span>Pedido copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Copiar pedido</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-[14.5px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 active:scale-[0.96]"
                      >
                        Editar dados
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <p className="text-[13px] text-[#47648E]">
                      Campos marcados com <span className="font-semibold text-[#174B94]">*</span> são obrigatórios.
                    </p>

                    <div>
                      <label htmlFor="coleta-nome" className="block text-[14px] font-semibold text-[#0F244D]">
                        Nome completo *
                      </label>
                      <input
                        id="coleta-nome"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'coleta-nome-error' : undefined}
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Nome completo do paciente"
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:outline-none sm:text-[15px] ${
                          fieldErrors.name
                            ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                            : 'border-[#D4E3F5] bg-white focus:border-[#2BB0ED]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="coleta-nome-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="coleta-tel" className="block text-[14px] font-semibold text-[#0F244D]">
                          Telefone / WhatsApp *
                        </label>
                        <input
                          id="coleta-tel"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={fieldErrors.phone ? 'coleta-tel-error' : undefined}
                          value={form.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          placeholder="(21) 99999-9999"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:outline-none sm:text-[15px] ${
                            fieldErrors.phone
                              ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                              : 'border-[#D4E3F5] bg-white focus:border-[#2BB0ED]'
                          }`}
                        />
                        {fieldErrors.phone && (
                          <p id="coleta-tel-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="coleta-email" className="block text-[14px] font-semibold text-[#0F244D]">
                          E-mail <span className="font-normal text-[#54719E]">(opcional)</span>
                        </label>
                        <input
                          id="coleta-email"
                          type="email"
                          autoComplete="email"
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? 'coleta-email-error' : undefined}
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="seu@email.com"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:outline-none sm:text-[15px] ${
                            fieldErrors.email
                              ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                              : 'border-[#D4E3F5] bg-white focus:border-[#2BB0ED]'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p id="coleta-email-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                            {fieldErrors.email}
                          </p>
                        )}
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
                        aria-invalid={Boolean(fieldErrors.address)}
                        aria-describedby={fieldErrors.address ? 'coleta-endereco-error' : undefined}
                        value={form.address}
                        onChange={(e) => handleFieldChange('address', e.target.value)}
                        placeholder="Rua, número, bairro e cidade"
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:outline-none sm:text-[15px] ${
                          fieldErrors.address
                            ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                            : 'border-[#D4E3F5] bg-white focus:border-[#2BB0ED]'
                        }`}
                      />
                      {fieldErrors.address && (
                        <p id="coleta-endereco-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                          {fieldErrors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="coleta-obs" className="block text-[14px] font-semibold text-[#0F244D]">
                        Exames desejados ou observações{' '}
                        <span className="font-normal text-[#54719E]">(opcional)</span>
                      </label>
                      <textarea
                        id="coleta-obs"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => handleFieldChange('notes', e.target.value)}
                        placeholder="Informe os exames do pedido médico ou melhor horário..."
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-white px-4 py-2.5 text-[16px] text-[#081536] focus:border-[#2BB0ED] focus:outline-none sm:text-[15px]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536] active:scale-[0.96]"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>Preparar pedido no WhatsApp</span>
                      <span className="nuvem-btn-arrow" aria-hidden="true">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>

                    <p className="text-center text-[13.5px] text-[#54719E]">
                      Você poderá revisar ou copiar a mensagem antes de enviar pelo WhatsApp.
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
