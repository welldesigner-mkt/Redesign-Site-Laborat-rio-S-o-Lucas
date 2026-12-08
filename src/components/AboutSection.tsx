import React from 'react';
import { ABOUT_HOME_IMAGE } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="sl-below-fold overflow-x-clip bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Reception photo with crisp HTML/CSS/SVG L-notched corner and "+40 anos de experiência" tile */}
          <ParallaxReveal direction="up" className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[476px]">
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="about-photo-notch" clipPathUnits="objectBoundingBox">
                    <path d="M 0.085,0 L 0.915,0 A 0.085,0.085 0 0 1 1,0.085 L 1,0.505 A 0.085,0.085 0 0 1 0.915,0.59 L 0.675,0.59 A 0.085,0.085 0 0 0 0.59,0.675 L 0.59,0.915 A 0.085,0.085 0 0 1 0.505,1 L 0.085,1 A 0.085,0.085 0 0 1 0,0.915 L 0,0.085 A 0.085,0.085 0 0 1 0.085,0 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div
                className="h-full w-full overflow-hidden bg-[#1F2D6B]"
                style={{ clipPath: 'url(#about-photo-notch)' }}
              >
                <img
                  src={ABOUT_HOME_IMAGE}
                  alt="Recepção do Laboratório São Lucas com placas institucionais"
                  width={1064}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover object-center"
                />
              </div>

              <div className="absolute right-0 bottom-0 flex h-[38%] w-[38%] flex-col items-center justify-center rounded-[28px] bg-[#21306E] p-4 text-center text-white sm:rounded-[34px]">
                <p className="font-display text-[40px] font-bold leading-none tracking-[-0.03em] text-[#D3E6FC] tabular-nums sm:text-[48px]">
                  +40
                </p>
                <p className="mt-2 font-display text-[15px] font-bold leading-[1.2] text-white sm:text-[18px]">
                  anos de{' '}
                  <br />
                  experiência
                </p>
              </div>
            </div>
          </ParallaxReveal>

          {/* Right Column: Institutional Story */}
          <ParallaxReveal direction="up" className="lg:col-span-7">
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[42px] text-balance">
              <span className="font-normal">Um pouco da</span> nossa{'\u00A0'}história
            </h2>

            <div className="mt-6 max-w-[65ch] space-y-5 text-[16px] leading-[1.7] text-[#2B4C7E] sm:text-[17px]">
              <p className="text-pretty">
                Criado em 1980, o Laboratório São Lucas tem seu compromisso com a medicina
                diagnóstica, cuidando da qualidade técnica de seus exames, com atenção no
                atendimento ao cliente e valorização de seus colaboradores. Se consolidou como uma
                empresa altamente reconhecida na cidade de{'\u00A0'}Teresópolis/RJ.
              </p>
              <p className="text-pretty">
                O Laboratório São Lucas possui uma sede técnica – Unidade Matriz e uma unidade de
                atendimento ao cliente no Várzea Shopping além de parcerias em clínicas na cidade e
                no{'\u00A0'}interior.
              </p>
              <p className="text-pretty">
                Está inscrito nos programas de qualidade da SBAC: Sociedade Brasileira de Análises
                Clínicas e SBPC: Sociedade Brasileira de Patologia{'\u00A0'}Clínica.
              </p>
            </div>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
