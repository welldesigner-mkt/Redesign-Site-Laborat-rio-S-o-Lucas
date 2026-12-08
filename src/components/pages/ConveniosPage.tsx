import React, { useState } from 'react';
import { Clock, Phone, Search, X } from 'lucide-react';
import {
  INSURANCES,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  filterInsurances,
} from '../../data/saoLucasData';
import { PageHero } from '../PageHero';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface ConveniosPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ConveniosPage: React.FC<ConveniosPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const filtered = filterInsurances(INSURANCES, query);

  return (
    <div className="bg-white">
      <PageHero
        currentLabel="Convênios"
        onNavigateHome={() => onNavigate('home')}
        title={
          <>
            <span className="font-normal text-white/95">Convênios</span>{'\u00A0'}atendidos
          </>
        }
        subtitle={`Veja se o seu plano está na lista antes de\u00A0agendar.`}
        imageSrc="/src/assets/sao-lucas/card-convenios.jpg"
        imageAlt="Atendimento acolhedor com convênios médicos no Laboratório São Lucas"
        imagePositionClass="object-[center_22%]"
      />

      {/* Complete Grid of 15 Official Insurances */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[720px]">
              <h2 className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px] text-balance">
                <span className="font-normal">Quinze convênios</span> nas duas{'\u00A0'}unidades
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
                A cobertura pode variar conforme o plano e o exame solicitado. Antes de agendar,
                confirme com a nossa equipe quais exames estão cobertos no seu{'\u00A0'}caso.
              </p>
            </div>

            <div className="w-full max-w-[320px]">
              <label htmlFor="convenios-page-search" className="sr-only">
                Filtrar convênio
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D6A96]"
                  aria-hidden="true"
                />
                <input
                  id="convenios-page-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filtrar convênio..."
                  className="min-h-[44px] w-full rounded-xl border border-[#D4E3F5] bg-[#F6FAFF] py-2.5 pl-10 pr-12 text-[16px] text-[#081536] placeholder-[#6482AD] focus:border-[#2BB0ED] focus:bg-white focus:outline-none sm:text-[14px]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Limpar filtro de convênios"
                    className="absolute right-0.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-[#4D6A96] transition-colors duration-150 hover:bg-[#E1F2FE] hover:text-[#174B94] active:scale-[0.96] sm:h-9 sm:w-9 sm:right-1.5"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <p aria-live="polite" className="mt-2 text-[13px] font-medium text-[#47648E] tabular-nums">
                {query.trim()
                  ? `${filtered.length} ${filtered.length === 1 ? 'convênio encontrado' : 'convênios encontrados'}`
                  : `${INSURANCES.length} convênios atendidos`}
              </p>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-7">
              <p className="font-display text-[19px] font-bold text-[#174B94]">
                Nenhum convênio encontrado para “{query}”
              </p>
              <p className="mt-1.5 text-[15px] text-[#355380] text-pretty">
                Verifique o nome digitado ou limpe o filtro para visualizar todos os planos{'\u00A0'}atendidos.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-[#26347A] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#1C2A6C] active:scale-[0.96]"
              >
                Limpar filtro
              </button>
            </div>
          ) : (
            <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filtered.map((partner) => (
                <li
                  key={partner.id}
                  className="sl-review-card flex min-h-[130px] flex-col items-center justify-center rounded-2xl border border-[#E2ECF7] bg-white p-5 text-center"
                >
                  <img
                    src={partner.logoSrc}
                    alt={partner.name}
                    width={150}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-14 w-auto max-w-[150px] object-contain"
                  />
                  <span className="mt-3 text-[13px] font-semibold text-[#174B94]">
                    {partner.name}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Didn't find your plan? */}
      <section className="bg-[#F6FAFF] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="text-center">
            <h2 className="font-display text-[28px] font-bold text-[#174B94] sm:text-[36px] text-balance">
              <span className="font-normal">Não encontrou</span> o seu{'\u00A0'}convênio?
            </h2>
            <p className="mx-auto mt-3 max-w-[580px] text-[16.5px] text-[#2B4C7E] text-pretty">
              Fale com a gente — também atendemos particular, com valores{'\u00A0'}acessíveis.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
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
                  href={WHATSAPP_DEFAULT_URL}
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
                  Seg. a sex: 07h às 15h30
                  <br />
                  Sábado: 07h às 10h20
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
