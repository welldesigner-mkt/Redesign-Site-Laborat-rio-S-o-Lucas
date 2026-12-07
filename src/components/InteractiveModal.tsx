import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  EXAMS_CATALOG,
  ExamItem,
  HEALTH_TIPS,
  LabUnit,
  ModalKind,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  filterExams,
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
  exames: 'Guia de Exames e Preparo',
  dicas: 'Dicas de Saúde e Orientações',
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
  const [examQuery, setExamQuery] = useState('');
  const [examCategory, setExamCategory] = useState<'Todos' | ExamItem['category']>('Todos');

  const [contactForm, setContactForm] = useState({ name: '', contact: '', message: '' });
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  useEffect(() => {
    setContactError(null);
    setContactSent(false);
  }, [activeModal]);

  const filteredExams = filterExams(EXAMS_CATALOG, examQuery, examCategory);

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
            className="max-h-[88vh] w-full max-w-[660px] overflow-y-auto rounded-[24px] border border-[#E2ECF7] bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E8F0FA] pb-4">
              <div>
                <span className="text-[13px] font-semibold text-[#0B74B8]">
                  Laboratório São Lucas
                </span>
                <h2 id="modal-title" className="mt-0.5 font-display text-[24px] font-bold text-[#174B94]">
                  {activeModal === 'unidade' && selectedUnit
                    ? `Unidade ${selectedUnit.name}`
                    : MODAL_TITLES[activeModal]}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2ECF7] text-[#355380] transition-colors hover:bg-[#F2F7FF] hover:text-[#174B94]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'exames' && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D6A96]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={examQuery}
                      onChange={(e) => setExamQuery(e.target.value)}
                      placeholder="Buscar exame (ex: hemograma, glicemia, TSH)..."
                      aria-label="Buscar exame"
                      className="w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-[16px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[14px]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['Todos', 'Rotina', 'Hormonal', 'Cardiologia', 'Preventivo'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setExamCategory(cat)}
                          className={`cursor-pointer rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors ${
                            examCategory === cat
                              ? 'bg-[#174B94] text-white'
                              : 'bg-[#EEF5FD] text-[#2B4C7E] hover:bg-[#DFECFB]'
                          }`}
                        >
                          {cat}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredExams.length === 0 ? (
                    <p className="rounded-xl bg-[#F8FBFF] p-4 text-[14px] text-[#355380]">
                      Nenhum exame encontrado para "{examQuery}".
                    </p>
                  ) : (
                    filteredExams.map((exam) => (
                      <article
                        key={exam.id}
                        className="rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-[17px] font-bold text-[#0F244D]">
                            {exam.name}
                          </h3>
                          <span className="text-[13px] font-semibold text-[#2BB0ED]">
                            {exam.category} · Entrega: {exam.turnaround}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14px] font-medium text-[#174B94]">
                          {exam.fasting}
                        </p>
                        <p className="mt-1 text-[13.5px] text-[#47648E]">{exam.prepTip}</p>
                      </article>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeModal === 'dicas' && (
              <div className="mt-5 space-y-4">
                {HEALTH_TIPS.map((tip) => (
                  <article
                    key={tip.id}
                    className="rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-5"
                  >
                    <h3 className="font-display text-[18px] font-bold text-[#174B94]">
                      {tip.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-semibold text-[#2B4C7E]">{tip.summary}</p>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#47648E]">{tip.guidance}</p>
                  </article>
                ))}
              </div>
            )}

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
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none"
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
                          className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none"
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
                        className="mt-1.5 w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[15px] text-[#081536] focus:border-[#2BB0ED] focus:bg-white focus:outline-none"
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
