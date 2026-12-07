import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Clock, MapPin, Phone } from 'lucide-react';
import { OFFICIAL_UNITS, PageRoute, WHATSAPP_DEFAULT_URL } from '../../data/saoLucasData';
import { ParallaxReveal } from '../ParallaxReveal';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface UnidadesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const UnidadesPage: React.FC<UnidadesPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState(OFFICIAL_UNITS[0].id);
  const currentUnit = OFFICIAL_UNITS.find((u) => u.id === selectedId) ?? OFFICIAL_UNITS[0];

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="rounded-b-[28px] bg-[#26347A] pt-28 pb-16 text-white lg:rounded-b-[38px] lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <ParallaxReveal direction="up">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[14px] text-white/75">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="cursor-pointer transition-colors hover:text-[#7CE0FF]"
              >
                Início
              </button>
              <ChevronRight className="h-4 w-4 text-white/50" aria-hidden="true" />
              <span className="text-white">Unidades</span>
            </nav>

            <span className="mt-6 block text-[14px] font-semibold text-[#7CE0FF]">
              Onde estamos
            </span>
            <h1 className="mt-2 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px]">
              Nossas unidades
            </h1>
            <p className="mt-4 max-w-[660px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
              Dois pontos de atendimento em Teresópolis, com a mesma qualidade técnica.
            </p>
          </ParallaxReveal>
        </div>
      </section>

      {/* Tabs & Unit Detail */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div role="tablist" aria-label="Unidades do Laboratório São Lucas" className="flex flex-wrap gap-3">
            {OFFICIAL_UNITS.map((unit) => {
              const active = unit.id === currentUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(unit.id)}
                  className={`cursor-pointer rounded-xl px-6 py-3 text-[15px] font-semibold transition-colors ${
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
            role="tabpanel"
            className="mt-8 grid grid-cols-1 items-center gap-10 rounded-[28px] border border-[#E2ECF7] bg-[#F8FBFF] p-6 sm:p-10 lg:grid-cols-12"
          >
            <div className="overflow-hidden rounded-[22px] bg-[#141F48] lg:col-span-6">
              <img
                src={currentUnit.imageSrc}
                alt={currentUnit.imageAlt}
                className="block aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-[30px] font-bold text-[#174B94] sm:text-[34px]">
                {currentUnit.name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#2B4C7E]">
                {currentUnit.description}
              </p>

              <dl className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Endereço
                    </dt>
                    <dd className="text-[15.5px] font-semibold text-[#0F244D]">
                      {currentUnit.address}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Atendimento
                    </dt>
                    <dd className="text-[15.5px] font-semibold text-[#0F244D]">
                      {currentUnit.hoursWeek}
                      {currentUnit.id === 'shopping-varzea' && (
                        <>
                          <br />
                          {currentUnit.hoursSat}
                        </>
                      )}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#54719E]">
                      Telefone
                    </dt>
                    <dd className="tabular-nums text-[15.5px] font-semibold text-[#174B94]">
                      <a href="tel:+552127425684" className="hover:underline">
                        {currentUnit.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8">
                <a
                  href={WHATSAPP_DEFAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuvem-btn nuvem-btn-cyan inline-flex items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Falar com esta unidade</span>
                  <span className="nuvem-btn-arrow" aria-hidden="true">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coleta Domiciliar CTA */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#174B94] px-6 py-12 text-center text-white lg:rounded-[36px] lg:py-16">
          <h2 className="font-display text-[28px] font-bold sm:text-[36px]">
            Prefere receber a coleta em casa?
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[16px] text-white/90 sm:text-[17px]">
            Nossa equipe vai até você, com a mesma qualidade técnica das unidades.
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
