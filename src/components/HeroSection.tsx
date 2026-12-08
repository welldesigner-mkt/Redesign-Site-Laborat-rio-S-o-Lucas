import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { m } from 'motion/react';
import { HERO_IMAGE } from '../data/saoLucasData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onScheduleClick: () => void;
  onResultsClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScheduleClick, onResultsClick }) => {
  return (
    <section
      id="top"
      className="relative flex flex-col justify-center overflow-hidden rounded-b-[28px] bg-[#26347A] pt-20 lg:block lg:rounded-b-[38px] lg:pt-0"
    >
      {/* Hero Copy */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-center px-6 pt-8 pb-6 lg:min-h-[680px] lg:px-12 lg:pt-28 lg:pb-20">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[560px]"
        >
          <h1 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[52px] text-balance">
            Qualidade, tecnologia{' '}
            <span className="font-normal text-white/95">e acolhimento para uma</span>{' '}
            vida mais{'\u00A0'}saudável.
          </h1>

          <p className="mt-4 text-[16px] font-normal leading-[1.55] text-white/90 sm:text-[18px] text-pretty">
            Cuidando de você e da sua família desde{'\u00A0'}1980.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onScheduleClick}
              className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span className="whitespace-nowrap">Agende sua consulta</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={onResultsClick}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[14px] border border-white/30 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-white/20 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
            >
              <FileText className="h-4 w-4 shrink-0 text-[#7CE0FF]" aria-hidden="true" />
              <span className="whitespace-nowrap">Ver resultados</span>
            </button>
          </div>
        </m.div>
      </div>

      {/* Right-aligned laboratory team image filling 100% of hero height up to viewport right edge */}
      <div className="pointer-events-none relative mt-2 h-[320px] w-full overflow-hidden sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[61%] xl:w-[60%] 2xl:w-[55%]">
        <img
          src={HERO_IMAGE}
          alt="Equipe do Laboratório São Lucas reunida em frente à unidade"
          width={1600}
          height={1063}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full select-none object-cover object-top lg:origin-[0%_25%] lg:scale-[1.05] lg:object-[12%_24%] 2xl:origin-center 2xl:scale-100 2xl:object-[35%_22%]"
        />
        {/* Desktop horizontal royal-indigo blend */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, #26347A 0%, rgba(38, 52, 122, 0.94) 14%, rgba(38, 52, 122, 0.4) 34%, rgba(38, 52, 122, 0) 56%)',
          }}
        />
        {/* Subtle top vignette behind navbar for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 hidden h-28 lg:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(38, 52, 122, 0.65) 0%, rgba(38, 52, 122, 0) 100%)',
          }}
        />
        {/* Mobile top fade into royal-indigo */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 lg:hidden"
          style={{
            background: 'linear-gradient(180deg, #26347A 0%, rgba(38, 52, 122, 0) 100%)',
          }}
        />
      </div>
    </section>
  );
};
