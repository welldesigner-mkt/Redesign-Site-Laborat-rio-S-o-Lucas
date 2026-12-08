import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Clock, Copy, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  ContactFieldErrors,
  LabUnit,
  ModalKind,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  buildContactMessageText,
  buildContactWhatsAppUrl,
  validateContactFormFields,
} from '../data/saoLucasData';

interface InteractiveModalProps {
  activeModal: ModalKind | null;
  selectedUnit: LabUnit | null;
  onClose: () => void;
  onSwitchModal: (modal: Exclude<ModalKind, 'unidade'>) => void;
  onNavigate: (route: PageRoute) => void;
}

const MODAL_TITLES: Record<ModalKind, string> = {
  contato: 'Atendimento e Agendamento',
  unidade: 'Detalhes da Unidade',
};

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  activeModal,
  selectedUnit,
  onClose,
  onSwitchModal,
  onNavigate,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [contactForm, setContactForm] = useState({ name: '', contact: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useDialogA11y(activeModal !== null, onClose, dialogRef);

  useEffect(() => {
    setFieldErrors({});
    setSubmittedUrl(null);
    setCopied(false);
  }, [activeModal]);

  const handleFieldChange = (field: keyof typeof contactForm, value: string) => {
    setContactForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateContactFormFields(contactForm);
    if (errors.name || errors.contact || errors.message) {
      setFieldErrors(errors);
      setSubmittedUrl(null);
      return;
    }
    setFieldErrors({});
    setCopied(false);
    setSubmittedUrl(buildContactWhatsAppUrl(contactForm));
  };

  const handleCopyMessage = async () => {
    const text = buildContactMessageText(contactForm);
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }
    setCopied(ok);
    if (ok) {
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081130]/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <m.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[660px] overflow-y-auto overscroll-contain rounded-[24px] border border-[#E2ECF7] bg-white p-6 shadow-2xl focus:outline-none sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E8F0FA] pb-4">
              <h2 id="modal-title" className="font-display text-[24px] font-bold text-[#174B94]">
                {activeModal === 'unidade' && selectedUnit
                  ? `Unidade ${selectedUnit.name}`
                  : MODAL_TITLES[activeModal]}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2ECF7] text-[#355380] transition-colors hover:bg-[#F2F7FF] hover:text-[#174B94]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'contato' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#F4F8FE] p-4 text-[14px] text-[#1E3A6D] sm:grid-cols-2">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">
                      <a href="tel:+552127425684" className="hover:underline">
                        (21) 2742-5684
                      </a>{' '}
                      / (21) 98921-0646
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <span>Seg a Sex: 07h–15h30 · Sáb: 07h–10h20</span>
                  </div>
                </div>

                {submittedUrl ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5 font-display text-[20px] font-bold">
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>Mensagem pronta para envio</span>
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.6] text-pretty">
                      Revise a solicitação de <strong>{contactForm.name}</strong> e escolha como enviar
                      para a nossa{'\u00A0'}equipe:
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-emerald-200 bg-white/85 p-3.5 font-sans text-[13.5px] leading-[1.5] text-emerald-950">
                      {buildContactMessageText(contactForm)}
                    </pre>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#158444] active:scale-[0.96]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Confirmar no WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-[14.5px] font-semibold text-emerald-900 transition-colors duration-150 hover:bg-emerald-100 active:scale-[0.96]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                            <span>Mensagem copiada</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Copiar mensagem</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-[14.5px] font-semibold text-emerald-900 transition-colors duration-150 hover:bg-emerald-100 active:scale-[0.96]"
                      >
                        Editar mensagem
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                    <p className="text-[13px] text-[#47648E]">
                      Todos os campos com <span className="font-semibold text-[#174B94]">*</span> são obrigatórios.
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-[14px] font-semibold text-[#0F244D]">
                          Seu nome *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                          value={contactForm.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Nome completo"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:bg-white focus:outline-none sm:text-[15px] ${
                            fieldErrors.name
                              ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                              : 'border-[#D4E3F5] bg-[#F8FBFF] focus:border-[#2BB0ED]'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p id="contact-name-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-[14px] font-semibold text-[#0F244D]">
                          WhatsApp ou E-mail *
                        </label>
                        <input
                          id="contact-phone"
                          name="contact"
                          type="text"
                          autoComplete="tel"
                          aria-invalid={Boolean(fieldErrors.contact)}
                          aria-describedby={fieldErrors.contact ? 'contact-phone-error' : undefined}
                          value={contactForm.contact}
                          onChange={(e) => handleFieldChange('contact', e.target.value)}
                          placeholder="(21) 98921-0646"
                          className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:bg-white focus:outline-none sm:text-[15px] ${
                            fieldErrors.contact
                              ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                              : 'border-[#D4E3F5] bg-[#F8FBFF] focus:border-[#2BB0ED]'
                          }`}
                        />
                        {fieldErrors.contact && (
                          <p id="contact-phone-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                            {fieldErrors.contact}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-[14px] font-semibold text-[#0F244D]">
                        Como podemos ajudar? *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                        value={contactForm.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Agendamento de exames, orçamento particular, convênios..."
                        className={`mt-1.5 w-full rounded-xl border px-4 py-2.5 text-[16px] text-[#081536] focus:bg-white focus:outline-none sm:text-[15px] ${
                          fieldErrors.message
                            ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600'
                            : 'border-[#D4E3F5] bg-[#F8FBFF] focus:border-[#2BB0ED]'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p id="contact-message-error" role="alert" className="mt-1.5 text-[13px] font-medium text-rose-700">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#2BB0ED] px-6 py-3 text-[15px] font-semibold text-[#081536] active:scale-[0.96]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>Preparar mensagem para WhatsApp</span>
                        <span className="nuvem-btn-arrow" aria-hidden="true">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </button>
                      <a
                        href={WHATSAPP_DEFAULT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-5 py-3 text-[14.5px] font-semibold text-[#174B94] transition-colors duration-150 hover:bg-[#E1F2FE] active:scale-[0.96]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#1A9E52]" />
                        <span>Atendimento direto</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeModal === 'unidade' && selectedUnit && (
              <div className="mt-5 space-y-4">
                <p className="text-[15px] leading-[1.6] text-[#2B4C7E] text-pretty">
                  {selectedUnit.description}
                </p>
                <div className="space-y-3 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-5 text-[15px] text-[#1E3A6D]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <div>
                      <p>{selectedUnit.address}</p>
                      <a
                        href={selectedUnit.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#174B94] underline underline-offset-4 transition-colors hover:text-[#0B74B8]"
                      >
                        <span>Abrir no Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p>{selectedUnit.hoursWeek}</p>
                      <p className="font-semibold text-[#174B94]">{selectedUnit.hoursSat}</p>
                    </div>
                  </div>
                  <p className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <a
                      href="tel:+552127425684"
                      className="tabular-nums font-semibold text-[#174B94] underline underline-offset-4 hover:text-[#0B74B8]"
                    >
                      {selectedUnit.phone}
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="text-[14px] font-semibold text-[#174B94]">
                    Diferenciais da unidade
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-[#2B4C7E]">
                    {selectedUnit.highlights.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('unidades');
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#26347A] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#1C2A6C] active:scale-[0.96]"
                  >
                    <span>Ver página de unidades</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('coleta-domiciliar');
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-[#2BB0ED] px-5 py-2.5 text-[14.5px] font-semibold text-[#081536] transition-colors duration-150 hover:bg-[#1D9FD9] active:scale-[0.96]"
                  >
                    Conhecer coleta domiciliar
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchModal('contato')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#D4E3F5] bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#174B94] transition-colors duration-150 hover:bg-[#F2F7FF] active:scale-[0.96]"
                  >
                    Falar com a recepção
                  </button>
                </div>
              </div>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
};
