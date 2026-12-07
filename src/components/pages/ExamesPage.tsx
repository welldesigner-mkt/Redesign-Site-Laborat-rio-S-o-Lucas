import React, { useCallback, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  FlaskConical,
  Search,
  TestTube2,
  X,
} from 'lucide-react';
import { EXAMS_MANUAL, EXAM_LETTERS, ManualExamItem } from '../../data/examsManual';
import { PageRoute, WHATSAPP_DEFAULT_URL, filterManualExams } from '../../data/saoLucasData';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface ExamesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PAGE_BATCH_SIZE = 24;

function formatExamDisplayTitle(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  // Preserve short acronyms or alphanumeric codes, format long uppercase strings cleanly
  const words = cleaned.split(/\s+/);
  const keepUpper = new Set([
    'DNA',
    'RNA',
    'HIV',
    'TSH',
    'T3',
    'T4',
    'FSH',
    'LH',
    'PSA',
    'VHS',
    'VDRL',
    'HCG',
    'PTH',
    'IGF',
    'HLA',
    'GGT',
    'TGO',
    'TGP',
    'LDH',
    'CPK',
    'FAN',
    'FR',
    'ASO',
    'PCR',
    'B12',
    'B6',
    'B1',
    'B2',
    'EAS',
    'HB',
    'HT',
    'HDL',
    'LDL',
    'VLDL',
    'CA',
    'CEA',
    'AFP',
    'IGE',
    'IGG',
    'IGM',
    'IGA',
    'DHEA',
    'ACTH',
    'ADH',
    'GH',
    'PT',
    'TTPA',
    'TAP',
    'INR',
  ]);
  const lowercaseWords = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'ou', 'com', 'sem', 'para', 'por', 'a', 'o']);

  return words
    .map((word, index) => {
      const bare = word.replace(/[^A-Z0-9À-Ü]/gi, '');
      if (keepUpper.has(bare.toUpperCase()) || /^[0-9]+[A-Z]*$/.test(bare)) {
        return word.toUpperCase();
      }
      const lower = word.toLowerCase();
      if (index > 0 && lowercaseWords.has(lower)) {
        return lower;
      }
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export const ExamesPage: React.FC<ExamesPageProps> = ({ onNavigate }) => {
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const [selectedExam, setSelectedExam] = useState<ManualExamItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const filteredExams = useMemo(
    () => filterManualExams(EXAMS_MANUAL, query, selectedLetter),
    [query, selectedLetter],
  );

  const displayedExams = useMemo(
    () => (query.trim() ? filteredExams : filteredExams.slice(0, visibleLimit)),
    [filteredExams, query, visibleLimit],
  );

  const hasMore = !query.trim() && filteredExams.length > visibleLimit;
  const closeExamModal = useCallback(() => setSelectedExam(null), []);

  useDialogA11y(selectedExam !== null, closeExamModal, dialogRef);

  const handleLetterSelect = (letter: string) => {
    setQuery('');
    setSelectedLetter(letter);
    setVisibleLimit(PAGE_BATCH_SIZE);
  };

  return (
    <div className="bg-white">
      {/* Page Hero with integrated prominent search bar */}
      <section className="rounded-b-[28px] bg-[#26347A] pt-28 pb-16 text-white lg:rounded-b-[38px] lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[14px] text-white/75">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors hover:text-[#7CE0FF]"
            >
              Início
            </button>
            <ChevronRight className="h-4 w-4 text-white/50" aria-hidden="true" />
            <span className="text-white">Exames</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px] text-balance">
                Exames laboratoriais
              </h1>
              <p className="mt-4 max-w-[620px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
                Pesquise pelo exame desejado ou navegue por letra para conferir material, prazo de
                entrega e orientações de coleta.
              </p>
            </div>

            {/* Prominent Exam Search Input */}
            <div className="w-full max-w-[520px]">
              <label htmlFor="exames-search" className="mb-2 block text-[14px] font-medium text-white/85">
                Buscar exame
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4D6A96]"
                  aria-hidden="true"
                />
                <input
                  id="exames-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex: hemograma, vitamina D, TSH..."
                  className="h-14 w-full rounded-2xl border border-white/20 bg-white pr-12 pl-12 text-[16px] text-[#081536] placeholder-[#5A759E] shadow-[0_14px_34px_rgba(8,17,48,0.28)] focus:border-[#2BB0ED] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpar busca"
                    className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#4D6A96] transition-colors hover:bg-[#EEF5FD] hover:text-[#174B94]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alphabet Index & Visual Card Grid */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* A-V Filter Bar */}
          <nav
            aria-label="Índice alfabético de exames"
            className="flex flex-wrap items-center gap-1.5 border-b border-[#E2ECF7] pb-6"
          >
            {EXAM_LETTERS.map((letter) => {
              const active = !query.trim() && selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleLetterSelect(letter)}
                  aria-pressed={active}
                  className={`inline-flex h-10 min-w-[40px] cursor-pointer items-center justify-center rounded-xl px-2.5 text-[14px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#26347A] text-white'
                      : 'border border-[#E2ECF7] bg-[#F8FBFF] text-[#174B94] hover:bg-[#E1F2FE]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLetterSelect('Todas')}
              aria-pressed={!query.trim() && selectedLetter === 'Todas'}
              className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-4 text-[14px] font-semibold transition-colors ${
                !query.trim() && selectedLetter === 'Todas'
                  ? 'bg-[#26347A] text-white'
                  : 'border border-[#E2ECF7] bg-[#F8FBFF] text-[#174B94] hover:bg-[#E1F2FE]'
              }`}
            >
              Todos
            </button>
          </nav>

          {/* Count Summary */}
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[26px] font-bold leading-[1.2] text-[#174B94] sm:text-[32px]">
              {query.trim()
                ? `Resultados para “${query.trim()}”`
                : selectedLetter === 'Todas'
                  ? 'Todos os exames'
                  : `Exames com a letra ${selectedLetter}`}
            </h2>
            <p className="text-[14.5px] font-medium text-[#47648E] tabular-nums">
              {query.trim()
                ? `${filteredExams.length} ${filteredExams.length === 1 ? 'exame encontrado' : 'exames encontrados'}`
                : `Exibindo ${displayedExams.length} de ${filteredExams.length} exames`}
            </p>
          </div>

          {/* Visual 3-Column Cards Grid */}
          {filteredExams.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-8">
              <p className="font-display text-[20px] font-bold text-[#174B94]">
                Nenhum exame encontrado para “{query}”
              </p>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#355380]">
                Verifique o nome ou fale com nossa recepção pelo WhatsApp para confirmar a
                disponibilidade e o preparo necessário.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 cursor-pointer rounded-xl bg-[#26347A] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C2A6C]"
              >
                Limpar busca
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {displayedExams.map((exam) => (
                  <article
                    key={exam.id}
                    className="sl-review-card group flex flex-col justify-between rounded-[22px] border border-[#E2ECF7] bg-[#F8FBFF] p-6"
                  >
                    <div>
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FE] text-[#174B94]">
                          <FlaskConical className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="line-clamp-2 font-display text-[18px] font-bold leading-[1.3] text-[#0F244D]">
                          {formatExamDisplayTitle(exam.name)}
                        </h3>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-white p-3.5 text-[13.5px]">
                        <div className="min-w-0">
                          <span className="flex items-center gap-1.5 font-medium text-[#54719E]">
                            <TestTube2 className="h-3.5 w-3.5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                            <span>Material</span>
                          </span>
                          <p className="mt-1 truncate font-semibold text-[#173068]" title={exam.material}>
                            {exam.material || 'Consultar recepção'}
                          </p>
                        </div>

                        <div className="min-w-0">
                          <span className="flex items-center gap-1.5 font-medium text-[#54719E]">
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                            <span>Resultado</span>
                          </span>
                          <p className="mt-1 truncate font-semibold text-[#173068] tabular-nums">
                            {exam.resultado || 'Sob consulta'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E6EEF9] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedExam(exam)}
                        className="inline-flex w-full cursor-pointer items-center justify-between text-[14.5px] font-semibold text-[#174B94] transition-colors hover:text-[#0B74B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
                      >
                        <span>Ver orientações completas</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_BATCH_SIZE)}
                    className="cursor-pointer rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-6 py-3 text-[15px] font-semibold text-[#174B94] transition-colors hover:bg-[#E1F2FE]"
                  >
                    Mostrar mais exames ({filteredExams.length - visibleLimit} restantes)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Bottom Guidance CTA */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#174B94] px-6 py-12 text-center text-white lg:rounded-[36px] lg:py-16">
          <h2 className="font-display text-[28px] font-bold sm:text-[36px]">
            Precisa confirmar jejum ou preparo?
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[16px] text-white/90 sm:text-[17px]">
            Envie seu pedido médico pelo WhatsApp e receba todas as instruções antes da coleta.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nuvem-btn nuvem-btn-cyan inline-flex items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Tirar dúvidas no WhatsApp</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Exam Details Modal rendered outside #app-shell for proper inert background */}
      {selectedExam &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081130]/70 p-4 backdrop-blur-sm"
            onClick={closeExamModal}
          >
            <div
              ref={dialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="exam-detail-title"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-[720px] overflow-y-auto overscroll-contain rounded-[24px] border border-[#E2ECF7] bg-white p-6 shadow-2xl focus:outline-none sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E8F0FA] pb-4">
                <h2 id="exam-detail-title" className="font-display text-[22px] font-bold leading-[1.25] text-[#174B94] sm:text-[26px]">
                  {formatExamDisplayTitle(selectedExam.name)}
                </h2>
                <button
                  type="button"
                  onClick={closeExamModal}
                  aria-label="Fechar detalhes do exame"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2ECF7] text-[#355380] transition-colors hover:bg-[#F2F7FF] hover:text-[#174B94]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {selectedExam.material && (
                  <div className="rounded-xl bg-[#F8FBFF] p-4">
                    <span className="block text-[13px] font-semibold text-[#47648E]">Material</span>
                    <p className="mt-1 text-[15px] font-semibold text-[#0F244D]">{selectedExam.material}</p>
                  </div>
                )}
                {selectedExam.resultado && (
                  <div className="rounded-xl bg-[#F8FBFF] p-4">
                    <span className="block text-[13px] font-semibold text-[#47648E]">Prazo de resultado</span>
                    <p className="mt-1 text-[15px] font-semibold text-[#0F244D] tabular-nums">
                      {selectedExam.resultado}
                    </p>
                  </div>
                )}
                {selectedExam.sinonimo && (
                  <div className="rounded-xl bg-[#F8FBFF] p-4">
                    <span className="block text-[13px] font-semibold text-[#47648E]">Sinônimo</span>
                    <p className="mt-1 text-[15px] font-semibold text-[#0F244D]">{selectedExam.sinonimo}</p>
                  </div>
                )}
                {selectedExam.metodo && (
                  <div className="rounded-xl bg-[#F8FBFF] p-4">
                    <span className="block text-[13px] font-semibold text-[#47648E]">Método</span>
                    <p className="mt-1 text-[15px] font-semibold text-[#0F244D]">{selectedExam.metodo}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-5 text-[15px] leading-[1.65] text-[#2B4C7E]">
                {selectedExam.coleta && (
                  <div className="rounded-2xl border border-[#D4E3F5] bg-[#F4F9FF] p-5">
                    <h3 className="font-display text-[16px] font-bold text-[#174B94]">
                      Orientações de coleta e preparo
                    </h3>
                    <p className="mt-1.5 whitespace-pre-line">{selectedExam.coleta}</p>
                  </div>
                )}

                {selectedExam.referencia && (
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-[#174B94]">
                      Valores de referência
                    </h3>
                    <p className="mt-1.5 whitespace-pre-line tabular-nums">{selectedExam.referencia}</p>
                  </div>
                )}

                {selectedExam.interpretacao && (
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-[#174B94]">
                      Interpretação clínica
                    </h3>
                    <p className="mt-1.5 whitespace-pre-line">{selectedExam.interpretacao}</p>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E8F0FA] pt-5">
                <a
                  href={WHATSAPP_DEFAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#158444]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Agendar exame pelo WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={closeExamModal}
                  className="cursor-pointer rounded-xl border border-[#D4E3F5] bg-white px-5 py-3 text-[14.5px] font-semibold text-[#174B94] transition-colors hover:bg-[#F2F7FF]"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
