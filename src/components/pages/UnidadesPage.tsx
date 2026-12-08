import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { OFFICIAL_UNITS, PageRoute, WHATSAPP_DEFAULT_URL } from '../../data/saoLucasData';
import { PageHero } from '../PageHero';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface UnidadesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const UnidadesPage: React.FC<UnidadesPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState(OFFICIAL_UNITS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentUnit = OFFICIAL_UNITS.find((u) => u.id === selectedId) ?? OFFICIAL_UNITS[0];

  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % OFFICIAL_UNITS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + OFFICIAL_UNITS.length) % OFFICIAL_UNITS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = OFFICIAL_UNITS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const targetUnit = OFFICIAL_UNITS[nextIndex];
      setSelectedId(targetUnit.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="bg-white">
      <PageHero
        currentLabel="Unidades"
        onNavigateHome={() => onNavigate('home')}
        title={
          <>
            <span className="font-normal text-white/95">Nossas</span>{'\u00A0'}unidades
          </>
        }
        subtitle={`Dois pontos de atendimento em Teresópolis, com a mesma qualidade\u00A0técnica.`}
        imageSrc="/src/assets/sao-lucas/unidades/matriz.jpg"
        imageAlt="Unidade Matriz do Laboratório São Lucas em Teresópolis"
        imagePositionClass="object-[center_45%]"
      />

      {/* Tabs & Unit Detail */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div role="tablist" aria-label="Unidades do Laboratório São Lucas" className="flex flex-wrap gap-3">
            {OFFICIAL_UNITS.map((unit, index) => {
              const active = unit.id === currentUnit.id;
              return (
                <button
                  key={unit.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`unit-tab-${unit.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls={`unit-panel-${unit.id}`}
                  onClick={() => setSelectedId(unit.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`min-h-[44px] cursor-pointer rounded-xl px-6 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED] ${
                    active
                      ? 'bg-[#26347A] text-white shadow-[0_8px_20px_rgba(38,52,122,0.28)]'
                      : 'border border-[#D4E3F5] bg-[#F6FAFF] text-[#174B94] hover:bg-[#E1F2FE]'
                  }`}
                >
                  {unit.name}
                </button>
              );
            })}
          </div>

          <div
            id={`unit-panel-${currentUnit.id}`}
            role="tabpanel"
            aria-labelledby={`unit-tab-${currentUnit.id}`}
            className="mt-8 grid grid-cols-1 items-center gap-10 rounded-[28px] border border-[#E2ECF7] bg-[#F8FBFF] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-[22px] bg-[#141F48] lg:col-span-6">
              <img
                src={currentUnit.imageSrc}
                alt={currentUnit.imageAlt}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="block aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-[30px] font-bold text-[#174B94] sm:text-[34px] text-balance">
                {currentUnit.name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
                {currentUnit.description}
              </p>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Endereço
                    </dt>
                    <dd className="text-[15.5px] font-semibold text-[#0F244D]">
                      {currentUnit.address}
                    </dd>
                    <a
                      href={currentUnit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#174B94] underline underline-offset-4 transition-colors hover:text-[#0B74B8]"
                    >
                      <span>Abrir no Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Atendimento
                    </dt>
                    <dd className="space-y-0.5 text-[15.5px] font-semibold text-[#0F244D]">
                      <p>{currentUnit.hoursWeek}</p>
                      <p className="text-[#174B94]">{currentUnit.hoursSat}</p>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Telefone
                    </dt>
                    <dd className="tabular-nums text-[15.5px] font-semibold text-[#174B94]">
                      <a href="tel:+552127425684" className="underline underline-offset-4 hover:text-[#0B74B8]">
                        {currentUnit.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <ul className="mt-6 space-y-2 border-t border-[#E2ECF7] pt-5">
                {currentUnit.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#1E3A6D]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_DEFAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536] active:scale-[0.96]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Falar com esta unidade</span>
                  <span className="nuvem-btn-arrow" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
                <a
                  href={currentUnit.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[14px] border border-[#D4E3F5] bg-white px-5 py-3.5 text-[14.5px] font-semibold text-[#174B94] transition-colors hover:bg-[#E1F2FE] active:scale-[0.96]"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#0B74B8]" aria-hidden="true" />
                  <span>Como chegar no Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coleta Domiciliar CTA */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#174B94] px-6 py-12 text-center text-white lg:rounded-[36px] lg:py-16">
          <h2 className="font-display text-[28px] font-bold sm:text-[36px] text-balance">
            <span className="font-normal text-white/95">Prefere receber a coleta</span> em{'\u00A0'}casa?
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[16px] text-white/90 sm:text-[17px] text-pretty">
            Nossa equipe vai até você, com a mesma qualidade técnica das{'\u00A0'}unidades.
          </p>
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('coleta-domiciliar')}
              className="nuvem-btn nuvem-btn-cyan inline-flex cursor-pointer items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536]"
            >
              <span>Conhecer a coleta domiciliar</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
