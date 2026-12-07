import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { EXAMS_MANUAL, EXAM_LETTERS } from '../../data/examsManual';
import { PageRoute, WHATSAPP_DEFAULT_URL, filterManualExams } from '../../data/saoLucasData';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface ExamesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ExamesPage: React.FC<ExamesPageProps> = ({ onNavigate }) => {
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(EXAMS_MANUAL[0]?.id ?? null);

  const visibleExams = useMemo(
    () => filterManualExams(EXAMS_MANUAL, query, selectedLetter),
    [query, selectedLetter],
  );

  const handleLetterSelect = (letter: string) => {
    setQuery('');
    setSelectedLetter(letter);
    const firstForLetter =
      letter === 'Todas'
        ? EXAMS_MANUAL[0]?.id
        : EXAMS_MANUAL.find((e) => e.letter === letter)?.id;
    setExpandedId(firstForLetter ?? null);
  };

  return (
    <div className="bg-white">
      {/* Page Hero */}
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

          <span className="mt-6 block text-[14px] font-semibold text-[#7CE0FF]">
            Guia de procedimentos
          </span>
          <h1 className="mt-2 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px] text-balance">
            Exames laboratoriais
          </h1>
          <p className="mt-4 max-w-[680px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
            Consulte material de coleta, metodologia, prazo de entrega, orientações de preparo e
            interpretação clínica dos exames disponíveis nas unidades do Laboratório São Lucas.
          </p>
        </div>
      </section>

      {/* Alphabet Index + Search + Directory */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E2ECF7] pb-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[28px] font-bold leading-[1.2] text-[#174B94] sm:text-[34px]">
                {query.trim()
                  ? `Resultados da busca (${visibleExams.length})`
                  : selectedLetter === 'Todas'
                    ? `Todos os exames (${visibleExams.length})`
                    : `Exames — ${selectedLetter}`}
              </h2>
              <p className="mt-2 text-[15px] text-[#355380] tabular-nums">
                Catálogo completo com {EXAMS_MANUAL.length} exames de A a V. Selecione uma letra ou
                digite o nome do exame para ver detalhes.
              </p>
            </div>

            <div className="w-full max-w-[360px]">
              <label htmlFor="exames-search" className="sr-only">
                Pesquisar exame por nome, sinônimo ou material
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D6A96]"
                  aria-hidden="true"
                />
                <input
                  id="exames-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar exame, sinônimo ou material..."
                  className="w-full rounded-xl border border-[#D4E3F5] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-[16px] text-[#081536] placeholder-[#5A759E] transition-colors focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[14.5px]"
                />
              </div>
            </div>
          </div>

          {/* A-V Alphabet Filter Bar */}
          <nav
            aria-label="Índice alfabético de exames"
            className="mt-6 flex flex-wrap items-center gap-1.5"
          >
            {EXAM_LETTERS.map((letter) => {
              const active = !query.trim() && selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleLetterSelect(letter)}
                  aria-current={active ? 'true' : undefined}
                  className={`inline-flex h-10 min-w-[40px] cursor-pointer items-center justify-center rounded-lg px-2.5 text-[14px] font-semibold transition-colors ${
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
              aria-current={!query.trim() && selectedLetter === 'Todas' ? 'true' : undefined}
              className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-lg px-3.5 text-[14px] font-semibold transition-colors ${
                !query.trim() && selectedLetter === 'Todas'
                  ? 'bg-[#26347A] text-white'
                  : 'border border-[#E2ECF7] bg-[#F8FBFF] text-[#174B94] hover:bg-[#E1F2FE]'
              }`}
            >
              Todos
            </button>
          </nav>

          {/* Exam Entries */}
          {visibleExams.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-8">
              <p className="font-display text-[19px] font-bold text-[#174B94]">
                Nenhum exame encontrado para “{query}”
              </p>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#355380]">
                Verifique a grafia ou fale diretamente com a nossa equipe pelo WhatsApp para confirmar
                a disponibilidade e o preparo do exame solicitado.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 cursor-pointer rounded-xl bg-[#26347A] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C2A6C]"
              >
                Limpar busca
              </button>
            </div>
          ) : (
            <div className="mt-8 divide-y divide-[#E2ECF7] rounded-2xl border border-[#E2ECF7] bg-white">
              {visibleExams.map((exam) => {
                const isOpen = expandedId === exam.id;
                const metadataParts = [
                  exam.material ? `Material: ${exam.material}` : null,
                  exam.resultado ? `Resultado: ${exam.resultado}` : null,
                  exam.metodo ? `Método: ${exam.metodo}` : null,
                ].filter(Boolean);

                return (
                  <article key={exam.id} className="px-5 py-4 sm:px-7">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : exam.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
                    >
                      <div className="min-w-0">
                        <h3 className="font-display text-[17px] font-bold leading-[1.35] text-[#0F244D] sm:text-[18px]">
                          {exam.name}
                        </h3>
                        {metadataParts.length > 0 && (
                          <p className="mt-1 text-[13.5px] text-[#47648E]">
                            {metadataParts.join(' · ')}
                          </p>
                        )}
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#26347A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-[#EEF4FB] pt-4 text-[14.5px] leading-[1.6] text-[#2B4C7E] md:grid-cols-2">
                        {exam.material && (
                          <div>
                            <dt className="font-semibold text-[#174B94]">Material</dt>
                            <dd className="mt-0.5 whitespace-pre-line">{exam.material}</dd>
                          </div>
                        )}
                        {exam.sinonimo && (
                          <div>
                            <dt className="font-semibold text-[#174B94]">Sinônimo</dt>
                            <dd className="mt-0.5 whitespace-pre-line">{exam.sinonimo}</dd>
                          </div>
                        )}
                        {exam.metodo && (
                          <div>
                            <dt className="font-semibold text-[#174B94]">Método</dt>
                            <dd className="mt-0.5 whitespace-pre-line">{exam.metodo}</dd>
                          </div>
                        )}
                        {exam.resultado && (
                          <div>
                            <dt className="font-semibold text-[#174B94]">Prazo de resultado</dt>
                            <dd className="mt-0.5 tabular-nums whitespace-pre-line">
                              {exam.resultado}
                            </dd>
                          </div>
                        )}
                        {exam.coleta && (
                          <div className="md:col-span-2">
                            <dt className="font-semibold text-[#174B94]">Orientação de coleta</dt>
                            <dd className="mt-0.5 max-w-[75ch] whitespace-pre-line">{exam.coleta}</dd>
                          </div>
                        )}
                        {exam.interpretacao && (
                          <div className="md:col-span-2">
                            <dt className="font-semibold text-[#174B94]">Interpretação</dt>
                            <dd className="mt-0.5 max-w-[75ch] whitespace-pre-line">
                              {exam.interpretacao}
                            </dd>
                          </div>
                        )}
                        {exam.referencia && (
                          <div className="md:col-span-2">
                            <dt className="font-semibold text-[#174B94]">Valores de referência</dt>
                            <dd className="mt-0.5 max-w-[75ch] whitespace-pre-line tabular-nums">
                              {exam.referencia}
                            </dd>
                          </div>
                        )}
                      </dl>
                    )}
                  </article>
                );
              })}
            </div>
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
    </div>
  );
};
