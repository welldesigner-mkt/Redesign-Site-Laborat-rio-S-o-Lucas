import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INSURANCES, InsurancePartner, PageRoute } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

interface InsurancesSectionProps {
  onNavigate?: (route: PageRoute) => void;
}

const renderPartnerTile = (partner: InsurancePartner, keyPrefix: string) => (
  <div
    key={`${keyPrefix}-${partner.id}`}
    className="flex h-16 shrink-0 items-center justify-center bg-white sm:h-20"
    title={partner.name}
  >
    <img
      src={partner.logoSrc}
      alt={partner.name}
      width={136}
      height={56}
      loading="eager"
      decoding="sync"
      referrerPolicy="no-referrer"
      className="block h-12 w-auto max-w-[132px] object-contain sm:h-14 sm:max-w-[138px]"
    />
  </div>
);

export const InsurancesSection: React.FC<InsurancesSectionProps> = ({ onNavigate }) => {
  return (
    <section id="convenios" className="overflow-x-clip bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <ParallaxReveal direction="up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[740px]">
              <h2 className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px] text-balance">
                <span className="font-normal">Conheça os</span> convênios aceitos{' '}
                <span className="font-normal">nas unidades do Laboratório São{'\u00A0'}Lucas.</span>
              </h2>
            </div>

            {onNavigate && (
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('convenios')}
                  className="nuvem-btn inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#26347A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1C2A6C] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
                >
                  <span className="whitespace-nowrap">Ver todos os convênios</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </ParallaxReveal>

        <div
          role="region"
          aria-label="Convênios aceitos"
          className="marquee-container relative mt-10 overflow-hidden bg-white py-4"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
          />

          <div className="animate-marquee flex w-max items-center">
            <div className="marquee-group flex shrink-0 items-center gap-1 pr-1 sm:gap-2 sm:pr-2">
              {INSURANCES.map((partner) => renderPartnerTile(partner, 'primary'))}
            </div>
            <div
              aria-hidden="true"
              className="marquee-group flex shrink-0 items-center gap-1 pr-1 sm:gap-2 sm:pr-2"
            >
              {INSURANCES.map((partner) => renderPartnerTile(partner, 'clone'))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
