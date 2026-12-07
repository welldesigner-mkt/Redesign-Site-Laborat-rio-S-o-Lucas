import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HOME_UNIT_CARDS, LabUnit } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

interface UnitsSectionProps {
  onSelectUnit: (unit: LabUnit) => void;
}

export const UnitsSection: React.FC<UnitsSectionProps> = ({ onSelectUnit }) => {
  return (
    <section id="unidades" className="overflow-x-clip bg-white px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#1C2A6C] px-6 py-12 sm:px-10 lg:rounded-[38px] lg:px-14 lg:py-16">
        <ParallaxReveal direction="up">
          <span className="block text-[14px] font-semibold text-[#7CE0FF]">
            Unidades
          </span>
          <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
            Conheça nossas unidades
          </h2>
        </ParallaxReveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {HOME_UNIT_CARDS.map((unit, index) => (
            <ParallaxReveal key={unit.id} direction="up" delay={index * 0.06}>
              <button
                type="button"
                onClick={() => onSelectUnit(unit)}
                className="sl-unit-card group relative block aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[24px] bg-[#0D163E] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED] sm:aspect-[16/10.5]"
              >
                <img
                  src={unit.imageSrc}
                  alt={unit.imageAlt}
                  width={960}
                  height={640}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081030]/90 via-[#081030]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-7 sm:p-8">
                  <h3 className="font-display text-[32px] font-medium leading-[1.1] text-white sm:text-[38px]">
                    {unit.name}
                  </h3>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 text-[#2BB0ED] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
