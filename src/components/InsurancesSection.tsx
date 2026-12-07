import React from 'react';
import { INSURANCES } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

export const InsurancesSection: React.FC = () => {
  return (
    <section id="convenios" className="overflow-x-clip bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <ParallaxReveal direction="up">
          <div className="max-w-[740px]">
            <span className="block text-[14px] font-semibold text-[#0B74B8]">
              Convênios
            </span>
            <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px] text-balance">
              Conheça os convênios aceitos nas unidades do Laboratório São Lucas.
            </h2>
          </div>
        </ParallaxReveal>

        <div
          role="region"
          aria-label="Convênios aceitos"
          className="relative mt-12 overflow-hidden py-4"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div className="flex w-max items-center gap-14 animate-marquee">
            {[...INSURANCES, ...INSURANCES].map((partner, idx) => (
              <div
                key={`${partner.id}-${idx}`}
                className="flex h-20 min-w-[156px] shrink-0 items-center justify-center bg-white px-3"
                title={partner.name}
              >
                <img
                  src={partner.logoSrc}
                  alt={partner.name}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-16 w-auto max-w-[164px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
