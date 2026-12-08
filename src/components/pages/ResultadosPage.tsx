import React from 'react';
import { ArrowRight, ExternalLink, FileCheck2 } from 'lucide-react';
import {
  LISNET_PORTAL_URL,
  PageRoute,
  SHIFT_PORTAL_URL,
  WHATSAPP_RESULTADOS_AJUDA_URL,
} from '../../data/saoLucasData';
import { PageHero } from '../PageHero';
import { ParallaxReveal } from '../ParallaxReveal';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface ResultadosPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const ResultadosPage: React.FC<ResultadosPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      <PageHero
        currentLabel="Resultados"
        onNavigateHome={() => onNavigate('home')}
        title={
          <>
            <span className="font-normal text-white/95">Resultados</span> de{'\u00A0'}exame
          </>
        }
        subtitle={`Acesse seus laudos com segurança, a qualquer\u00A0hora.`}
        imageSrc="/src/assets/sao-lucas/card-unidades.jpg"
        imageAlt="Atendimento do Laboratório São Lucas em Teresópolis"
        imagePositionClass="object-[center_35%]"
      >
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={LISNET_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536]"
            >
              <span>Acessar portal atual</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href={WHATSAPP_RESULTADOS_AJUDA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[14px] border border-white/30 bg-white/10 px-5 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/20"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Recuperar login ou senha</span>
            </a>
          </div>
          <p className="mt-3.5 flex items-center gap-2 text-[14px] text-white/85">
            <FileCheck2 className="h-4 w-4 shrink-0 text-[#7CE0FF]" aria-hidden="true" />
            <span>Tenha em mãos o login e a senha informados no seu comprovante de atendimento.</span>
          </p>
        </div>
      </PageHero>

      {/* Two Result Portals */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <ParallaxReveal direction="up" className="mx-auto max-w-[700px] text-center">
            <h2 className="font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px] text-balance">
              <span className="font-normal">Verifique a data de realização</span> do seu{'\u00A0'}exame
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
              Temos dois portais de resultados. Escolha o que corresponde à data em que você fez a{'\u00A0'}coleta.
            </p>
          </ParallaxReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <ParallaxReveal direction="up">
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-[#D4E3F5] bg-[#F6FAFF] p-8">
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0B74B8] tabular-nums">
                    Mais recente · A partir de 13/03/2025
                  </p>
                  <h3 className="mt-2 font-display text-[26px] font-bold text-[#174B94]">
                    Portal de resultados
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
                    Exames realizados a partir de 13 de março de 2025. Acesse com o login e a senha
                    informados no seu comprovante de{'\u00A0'}atendimento.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={LISNET_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#26347A] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#1C2A6C]"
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
                  <p className="text-[13.5px] font-semibold text-[#54719E] tabular-nums">
                    Histórico · 22/02/2025 a 12/03/2025
                  </p>
                  <h3 className="mt-2 font-display text-[26px] font-bold text-[#174B94]">
                    Portal anterior
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
                    Se você realizou seus exames entre os dias 22/02/2025 e 12/03/2025, os laudos
                    continuam disponíveis no sistema{'\u00A0'}antigo.
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={SHIFT_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#26347A] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#26347A] transition-colors hover:bg-[#EEF5FD]"
                  >
                    <span>Acessar portal anterior</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </ParallaxReveal>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E2ECF7] bg-[#F8FBFF] p-6 text-center">
            <p className="text-[15.5px] font-medium text-[#2B4C7E]">
              Perdeu o comprovante de atendimento ou está com dificuldade para entrar?
            </p>
            <div className="mt-4 flex justify-center">
              <a
                href={WHATSAPP_RESULTADOS_AJUDA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1A9E52] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#158444] active:scale-[0.96]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Solicitar ajuda de acesso no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
