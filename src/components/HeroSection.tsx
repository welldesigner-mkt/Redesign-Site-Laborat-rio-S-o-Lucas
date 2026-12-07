import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE } from '../data/saoLucasData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScheduleClick }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-b-[28px] bg-[#26347A] pt-20 lg:rounded-b-[38px] lg:pt-0"
    >
      <div className="relative mx-auto flex min-h-[540px] max-w-[1440px] flex-col justify-center lg:min-h-[680px]">
        {/* Right-aligned laboratory team image filling 100% of hero height */}
        <div className="pointer-events-none relative order-2 mt-6 h-[320px] w-full overflow-hidden sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:mt-0 lg:h-full lg:w-[61%] xl:w-[60%]">
          <img
            src={HERO_IMAGE}
            alt="Equipe do Laboratório São Lucas reunida em frente à unidade"
            width={1920}
            height={1276}
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full select-none object-cover object-top lg:origin-[0%_25%] lg:scale-[1.05] lg:object-[12%_24%]"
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

        {/* Hero Copy */}
        <div className="relative z-10 px-6 pt-8 pb-6 lg:px-12 lg:pt-28 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[540px]"
          >
            <h1 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[52px] text-balance">
              Qualidade, tecnologia e acolhimento para uma vida mais saudável.
            </h1>

            <p className="mt-4 text-[16px] font-normal leading-[1.55] text-white/90 sm:text-[18px]">
              Cuidando de você e da sua família desde 1980.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onScheduleClick}
                className="nuvem-btn nuvem-btn-cyan inline-flex cursor-pointer items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span className="whitespace-nowrap">Agende sua consulta</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
