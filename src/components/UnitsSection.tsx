import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HOME_UNIT_CARDS, LabUnit } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

interface UnitsSectionProps {
  onSelectUnit: (unit: LabUnit) => void;
}

export const UnitsSection: React.FC<UnitsSectionProps> = ({ onSelectUnit }) => {
  return (
    <section id="unidades" className="sl-below-fold overflow-x-clip bg-white px-3 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#1C2A6C] px-5 py-10 sm:px-8 lg:rounded-[38px] lg:px-10 lg:py-14">
        <ParallaxReveal direction="up">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
            <span className="font-normal">Conheça nossas</span>{'\u00A0'}unidades
          </h2>
        </ParallaxReveal>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {HOME_UNIT_CARDS.map((unit, index) => (
            <ParallaxReveal key={unit.id} direction="up" delay={index * 0.06}>
              <button
                type="button"
                onClick={() => onSelectUnit(unit)}
                className="sl-unit-card group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#0D163E] text-left transition-transform duration-150 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED] sm:aspect-[16/12] lg:min-h-[440px]"
              >
                <img
                  src={unit.imageSrc}
                  alt={unit.imageAlt}
                  width={960}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081030]/90 via-[#081030]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div className="min-w-0">
                    <h3 className="font-segoe-light text-[24px] font-light leading-[1.15] tracking-[-0.01em] text-white sm:text-[26px] lg:text-[28px]">
                      {unit.name}
                    </h3>
                    <p className="mt-1 truncate text-[13.5px] font-normal text-white/80">
                      {unit.id === 'matriz'
                        ? 'Rua Tenente Luiz Meireles, 170 · Várzea'
                        : 'Av. Lúcio Meira, 670, Sala 9 · Várzea'}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mb-1 h-6 w-6 shrink-0 text-[#2BB0ED] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
              </button>
            </ParallaxReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
