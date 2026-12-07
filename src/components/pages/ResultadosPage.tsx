import React from 'react';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import {
  LISNET_PORTAL_URL,
  PageRoute,
  SHIFT_PORTAL_URL,
  WHATSAPP_DEFAULT_URL,
} from '../../data/saoLucasData';
import { ParallaxReveal } from '../ParallaxReveal';

interface ResultadosPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ResultadosPage: React.FC<ResultadosPageProps> = ({ onNavigate }) => {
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
              <span className="text-white">Resultados</span>
            </nav>

            <span className="mt-6 block text-[14px] font-semibold text-[#7CE0FF]">
              Laudos on-line
            </span>
            <h1 className="mt-2 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px]">
              Resultados de exame
            </h1>
            <p className="mt-4 max-w-[600px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
              Acesse seus laudos com segurança, a qualquer hora.
            </p>

            <div className="mt-8">
              <a
                href={LISNET_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nuvem-btn nuvem-btn-cyan inline-flex items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536]"
              >
                <span>Acessar resultados</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </ParallaxReveal>
        </div>
      </section>

      {/* Two Result Portals */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <ParallaxReveal direction="up" className="mx-auto max-w-[700px] text-center">
            <span className="block text-[14px] font-semibold text-[#0B74B8]">
              Atenção
            </span>
            <h2 className="mt-2 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px] text-balance">
              Verifique a data de realização do seu exame
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E]">
              Temos dois portais de resultados. Escolha o que corresponde à data em que você fez a
              coleta.
            </p>
          </ParallaxReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <ParallaxReveal direction="up">
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#D4E3F5] bg-[#F6FAFF] p-8">
                <div>
                  <span className="block text-[13.5px] font-semibold text-[#0B74B8]">
                    A partir de 13/03/2025
                  </span>
                  <h3 className="mt-2 font-display text-[26px] font-bold text-[#174B94]">
                    Portal de resultados
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E]">
                    Exames realizados a partir de 13 de março de 2025. Acesse com o login e a senha
                    informados no seu comprovante de atendimento.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={LISNET_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nuvem-btn nuvem-btn-cyan inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#26347A] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#1C2A6C]"
                  >
                    <span>Acessar resultados</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ParallaxReveal>

            <ParallaxReveal direction="up" delay={0.06}>
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#E2ECF7] bg-white p-8">
                <div>
                  <span className="block text-[13.5px] font-semibold text-[#54719E]">
                    Entre 22/02 e 12/03/2025
                  </span>
                  <h3 className="mt-2 font-display text-[26px] font-bold text-[#174B94]">
                    Portal anterior
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E]">
                    Se você realizou seus exames entre os dias 22/02/2025 e 12/03/2025, os laudos
                    continuam disponíveis no sistema antigo.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={SHIFT_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#26347A] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#26347A] transition-colors hover:bg-[#EEF5FD]"
                  >
                    <span>Acessar portal anterior</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ParallaxReveal>
          </div>

          <p className="mt-10 text-center text-[15.5px] text-[#2B4C7E]">
            Problemas para acessar?{' '}
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#174B94] underline underline-offset-4 hover:text-[#2BB0ED]"
            >
              Fale com a gente no WhatsApp
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
};
