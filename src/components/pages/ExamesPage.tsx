import React, { useCallback, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Check,
  ClipboardList,
  Clock,
  Copy,
  FlaskConical,
  Search,
  TestTube2,
  X,
} from 'lucide-react';
import { EXAMS_MANUAL, ManualExamItem } from '../../data/examsManual';
import {
  EXAM_CATEGORY_FILTERS,
  ExamCategoryFilter,
  POPULAR_EXAM_QUERIES,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  buildExamPrepClipboardText,
  buildExamWhatsAppUrl,
  extractExamPrepSummary,
  filterManualExams,
  normalizeSearchText,
} from '../../data/saoLucasData';
import { useDialogA11y } from '../../hooks/useDialogA11y';
import { PageHero } from '../PageHero';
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
  const [selectedCategory, setSelectedCategory] = useState<ExamCategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const [selectedExam, setSelectedExam] = useState<ManualExamItem | null>(null);
  const [copiedPrep, setCopiedPrep] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const filteredExams = useMemo(
    () => filterManualExams(EXAMS_MANUAL, query, 'Todas', selectedCategory),
    [query, selectedCategory],
  );

  const displayedExams = useMemo(
    () => (query.trim() ? filteredExams : filteredExams.slice(0, visibleLimit)),
    [filteredExams, query, visibleLimit],
  );

  const hasMore = !query.trim() && filteredExams.length > visibleLimit;
  const hasActiveFilter = Boolean(query.trim()) || selectedCategory !== 'all';

  const closeExamModal = useCallback(() => {
    setSelectedExam(null);
    setCopiedPrep(false);
  }, []);

  useDialogA11y(selectedExam !== null, closeExamModal, dialogRef);

  const handleCategorySelect = (category: ExamCategoryFilter) => {
    setSelectedCategory(category);
    setVisibleLimit(PAGE_BATCH_SIZE);
  };

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setVisibleLimit(PAGE_BATCH_SIZE);
  };

  const handleOpenExam = (exam: ManualExamItem) => {
    setCopiedPrep(false);
    setSelectedExam(exam);
  };

  const handleCopyPrep = async (exam: ManualExamItem) => {
    const text = buildExamPrepClipboardText({
      name: formatExamDisplayTitle(exam.name),
      material: exam.material,
      resultado: exam.resultado,
      coleta: exam.coleta,
    });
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
    setCopiedPrep(ok);
    if (ok) {
      window.setTimeout(() => setCopiedPrep(false), 2500);
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        currentLabel="Exames"
        onNavigateHome={() => onNavigate('home')}
        title={
          <>
            <span className="font-normal text-white/95">Exames</span>{'\u00A0'}laboratoriais
          </>
        }
        subtitle={`Pesquise pelo exame desejado ou use os filtros rápidos para conferir material, prazo de entrega e orientações de\u00A0coleta.`}
        imageSrc="/src/assets/sao-lucas/card-exames.jpg"
        imageAlt="Profissional do Laboratório São Lucas preparando amostras em laboratório"
        imagePositionClass="object-[center_22%]"
      >
        <div className="w-full max-w-[580px]">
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
              placeholder="Ex: hemograma, vitamina D..."
              className="h-14 w-full rounded-2xl border border-white/20 bg-white pr-12 pl-12 text-[16px] text-[#081536] placeholder-[#5A759E] shadow-[0_14px_34px_rgba(8,17,48,0.28)] focus:border-[#2BB0ED] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Limpar busca"
                className="absolute right-1.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-[#4D6A96] transition-colors duration-150 hover:bg-[#EEF5FD] hover:text-[#174B94] active:scale-[0.96]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Exames mais buscados">
            <span className="text-[13px] font-medium text-white/75">Mais buscados:</span>
            {POPULAR_EXAM_QUERIES.map((term) => {
              const isSelected = normalizeSearchText(query) === normalizeSearchText(term);
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(isSelected ? '' : term)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 active:scale-[0.96] sm:min-h-[36px] sm:px-3 sm:py-1.5 ${
                    isSelected
                      ? 'bg-[#2BB0ED] text-[#081536]'
                      : 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>
        </div>
      </PageHero>

      {/* Category Filters & Visual Card Grid */}
      <section className="bg-white py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          {/* Quick Prep & Sample Filter Segmented Controls (wrap cleanly on all screen sizes) */}
          <div
            role="group"
            aria-label="Filtrar exames por preparo ou material"
            className="flex flex-wrap items-center gap-2.5 border-b border-[#E2ECF7] pb-5 sm:pb-6"
          >
            {EXAM_CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl px-4 py-2 text-[14px] font-semibold transition-colors sm:min-h-[40px] ${
                    active
                      ? 'bg-[#26347A] text-white'
                      : 'border border-[#D4E3F5] bg-[#F8FBFF] text-[#174B94] hover:bg-[#E1F2FE]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Count Summary */}
          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-[26px] font-bold leading-[1.2] text-[#174B94] sm:text-[32px] text-balance">
              {query.trim() ? (
                <>
                  <span className="font-normal">Resultados para</span> “{query.trim()}”
                </>
              ) : selectedCategory === 'all' ? (
                <>
                  <span className="font-normal">Todos os</span>{'\u00A0'}exames
                </>
              ) : (
                <>
                  <span className="font-normal">Exames ·</span>{' '}
                  {EXAM_CATEGORY_FILTERS.find((c) => c.id === selectedCategory)?.label ?? ''}
                </>
              )}
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <p
                aria-live="polite"
                className="text-[14.5px] font-medium text-[#47648E] tabular-nums"
              >
                {hasActiveFilter
                  ? `Exibindo ${displayedExams.length} de ${filteredExams.length} ${
                      filteredExams.length === 1 ? 'exame encontrado' : 'exames encontrados'
                    }`
                  : `Exibindo ${displayedExams.length} de ${filteredExams.length} exames`}
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer text-[14px] font-semibold text-[#174B94] underline underline-offset-4 transition-colors hover:text-[#0B74B8]"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>

          {/* Visual 3-Column Cards Grid */}
          {filteredExams.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-8">
              <p className="font-display text-[20px] font-bold text-[#174B94]">
                {query.trim()
                  ? `Nenhum exame encontrado para “${query.trim()}”`
                  : 'Nenhum exame encontrado para os filtros selecionados'}
              </p>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#355380]">
                Limpe os filtros ou fale com nossa recepção pelo WhatsApp para confirmar a
                disponibilidade e o preparo necessário.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-[#26347A] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C2A6C] active:scale-[0.96]"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {displayedExams.map((exam) => {
                  const displayTitle = formatExamDisplayTitle(exam.name);
                  const prepSummary = extractExamPrepSummary(exam.coleta);
                  return (
                    <button
                      key={exam.id}
                      type="button"
                      onClick={() => handleOpenExam(exam)}
                      className="sl-review-card group flex h-full w-full cursor-pointer flex-col justify-between rounded-[22px] border border-[#E2ECF7] bg-[#F8FBFF] p-6 text-left active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1F2FE] text-[#174B94]">
                            <FlaskConical className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <h3 className="line-clamp-2 font-display text-[18px] font-bold leading-[1.3] text-[#0F244D] text-balance">
                            {displayTitle}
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

                        {prepSummary && (
                          <p className="mt-3.5 flex items-center gap-2 text-[13.5px] font-medium text-[#2B4C7E]">
                            <ClipboardList className="h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                            <span className="truncate">Preparo: {prepSummary}</span>
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#E6EEF9] pt-4 text-[14.5px] font-semibold text-[#174B94] transition-colors group-hover:text-[#0B74B8]">
                        <span>Ver orientações completas</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_BATCH_SIZE)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-6 py-3 text-[15px] font-semibold text-[#174B94] transition-colors hover:bg-[#E1F2FE] active:scale-[0.96]"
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
          <h2 className="font-display text-[28px] font-bold sm:text-[36px] text-balance">
            <span className="font-normal text-white/95">Precisa confirmar jejum</span> ou{'\u00A0'}preparo?
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[16px] text-white/90 sm:text-[17px] text-pretty">
            Envie seu pedido médico pelo WhatsApp e receba todas as instruções antes da{'\u00A0'}coleta.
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
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2ECF7] text-[#355380] transition-colors hover:bg-[#F2F7FF] hover:text-[#174B94]"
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
                  href={buildExamWhatsAppUrl(formatExamDisplayTitle(selectedExam.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#158444] active:scale-[0.96]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Agendar exame pelo WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyPrep(selectedExam)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] px-4 py-2.5 text-[14.5px] font-semibold text-[#174B94] transition-colors hover:bg-[#E1F2FE] active:scale-[0.96]"
                >
                  {copiedPrep ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>Preparo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Copiar preparo</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeExamModal}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#D4E3F5] bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#174B94] transition-colors hover:bg-[#F2F7FF] active:scale-[0.96]"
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
