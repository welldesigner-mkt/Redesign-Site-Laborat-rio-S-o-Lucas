import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  LabUnit,
  ModalKind,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  validateContactForm,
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
  const [contactForm, setContactForm] = useState({ name: '', contact: '', message: '' });
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModal, onClose]);

  useEffect(() => {
    setContactError(null);
    setContactSent(false);
  }, [activeModal]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateContactForm(contactForm);
    if (error) {
      setContactError(error);
      return;
    }
    setContactError(null);
    setContactSent(true);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081130]/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[660px] overflow-y-auto overscroll-contain rounded-[24px] border border-[#E2ECF7] bg-white p-6 shadow-2xl sm:p-8"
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
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2ECF7] text-[#355380] transition-colors hover:bg-[#F2F7FF] hover:text-[#174B94]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'contato' && (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-3 rounded-2xl bg-[#F4F8FE] p-4 text-[14px] text-[#1E3A6D] sm:grid-cols-2">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">(21) 2742-5684 / (21) 98921-0646</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                    <span>Seg a Sex: 07h–15h30 · Sáb: 07h–10h20</span>
                  </div>
                </div>

                {contactSent ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-center gap-2.5 font-display text-[20px] font-bold">
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden="true" />
                      <span>Mensagem enviada com sucesso</span>
                    </div>
                    <p className="mt-2 text-[15px]">
                      Obrigado, <strong>{contactForm.name}</strong>. Nossa equipe responderá em
                      breve pelo contato informado.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-[14px] font-semibold text-[#0F244D]">
                          Seu nome
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Nome completo"
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[16px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[15px]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-[14px] font-semibold text-[#0F244D]">
                          WhatsApp ou E-mail
                        </label>
                        <input
                          id="contact-phone"
                          type="text"
                          value={contactForm.contact}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, contact: e.target.value })
                          }
                          placeholder="(21) 98921-0646"
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[16px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[15px]"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-[14px] font-semibold text-[#0F244D]">
                        Como podemos ajudar?
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                        placeholder="Agendamento de exames, orçamento particular, convênios..."
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[16px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[15px]"
                      />
                    </div>
                    {contactError && (
                      <p role="alert" className="rounded-xl bg-rose-50 px-4 py-2.5 text-[14px] font-medium text-rose-700">
                        {contactError}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl bg-[#2BB0ED] px-6 py-3 text-[15px] font-semibold text-[#081536] transition-colors hover:bg-[#1D9FD9]"
                      >
                        Enviar solicitação
                      </button>
                      <a
                        href={WHATSAPP_DEFAULT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#158444]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        Abrir WhatsApp direto
                      </a>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeModal === 'unidade' && selectedUnit && (
              <div className="mt-5 space-y-4">
                <p className="text-[15px] leading-[1.6] text-[#2B4C7E]">{selectedUnit.description}</p>
                <div className="space-y-2.5 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-5 text-[15px] text-[#1E3A6D]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                    <span>{selectedUnit.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                    <span>
                      {selectedUnit.hoursWeek} · {selectedUnit.hoursSat}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">{selectedUnit.phone}</span>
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
                      onNavigate('coleta-domiciliar');
                    }}
                    className="cursor-pointer rounded-xl bg-[#2BB0ED] px-5 py-2.5 text-[14.5px] font-semibold text-[#081536] transition-colors hover:bg-[#1D9FD9]"
                  >
                    Conhecer coleta domiciliar
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchModal('contato')}
                    className="cursor-pointer rounded-xl border border-[#D4E3F5] bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#174B94] transition-colors hover:bg-[#F2F7FF]"
                  >
                    Falar com a recepção
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
