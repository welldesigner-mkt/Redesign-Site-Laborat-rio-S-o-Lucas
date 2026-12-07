import React from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import {
  ABOUT_IMAGE,
  COMPANY_VALUES,
  PageRoute,
  VIVIANE_IMAGE,
  WHATSAPP_DEFAULT_URL,
} from '../../data/saoLucasData';
import { ParallaxReveal } from '../ParallaxReveal';
import { WhatsAppIcon } from '../WhatsAppIcon';

interface SobrePageProps {
  onNavigate: (route: PageRoute) => void;
}

export const SobrePage: React.FC<SobrePageProps> = ({ onNavigate }) => {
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
              <span className="text-white">Sobre nós</span>
            </nav>

            <span className="mt-6 block text-[14px] font-semibold text-[#7CE0FF]">
              Sobre nós
            </span>
            <h1 className="mt-2 max-w-[780px] font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[48px] lg:text-[52px] text-balance">
              Desde 1980, referência em medicina diagnóstica
            </h1>
            <p className="mt-4 max-w-[680px] text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
              Nossa trajetória é marcada pela precisão técnica, pela inovação e pelo compromisso de
              cuidar das pessoas com acolhimento e respeito.
            </p>
          </ParallaxReveal>
        </div>
      </section>

      {/* Nossa História */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ParallaxReveal direction="up" className="lg:col-span-7">
              <span className="block text-[14px] font-semibold text-[#0B74B8]">
                Nossa história
              </span>
              <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px]">
                Uma trajetória construída na mesma cidade.
              </h2>
              <p className="mt-6 text-[17px] leading-[1.7] text-[#1E3A6D]">
                O Laboratório São Lucas é referência em medicina diagnóstica em{' '}
                <strong>Teresópolis (RJ)</strong> desde 1980.
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#2B4C7E]">
                Com uma sede técnica (Unidade Matriz) e uma unidade de atendimento no{' '}
                <strong>Várzea Shopping</strong>, além de parcerias com clínicas na cidade e no
                interior, o São Lucas está sempre próximo de seus pacientes, oferecendo conforto e
                praticidade no momento de cuidar da saúde.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <span>Certificação SBAC — Sociedade Brasileira de Análises Clínicas</span>
                </li>
                <li className="flex items-center gap-3 text-[15.5px] font-medium text-[#174B94]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2BB0ED]" aria-hidden="true" />
                  <span>Certificação SBPC — Sociedade Brasileira de Patologia Clínica</span>
                </li>
              </ul>
            </ParallaxReveal>

            <ParallaxReveal direction="right" className="lg:col-span-5">
              <div className="mx-auto max-w-[480px] overflow-hidden rounded-[28px]">
                <img
                  src={ABOUT_IMAGE}
                  alt="Recepção do Laboratório São Lucas, com o selo de mais de 40 anos de experiência"
                  className="block h-auto w-full object-contain"
                />
              </div>
            </ParallaxReveal>
          </div>
        </div>
      </section>

      {/* Missão & Visão */}
      <section className="bg-[#F6FAFF] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
            <ParallaxReveal direction="up">
              <article className="h-full rounded-[24px] border border-[#E2ECF7] bg-white p-8">
                <span className="block text-[14px] font-semibold text-[#0B74B8]">
                  Nossa missão
                </span>
                <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.2] text-[#174B94] sm:text-[30px]">
                  Superar as expectativas de quem confia na gente.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#2B4C7E]">
                  Superar as expectativas de nossos clientes, em um processo contínuo de melhoria e
                  excelência.
                </p>
              </article>
            </ParallaxReveal>

            <ParallaxReveal direction="up" delay={0.06}>
              <article className="h-full rounded-[24px] border border-[#E2ECF7] bg-white p-8">
                <span className="block text-[14px] font-semibold text-[#0B74B8]">
                  Nossa visão
                </span>
                <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.2] text-[#174B94] sm:text-[30px]">
                  Ser referência em medicina diagnóstica.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#2B4C7E]">
                  E motivo de orgulho para nossos colaboradores, contribuindo para uma melhor
                  qualidade de vida das pessoas.
                </p>
              </article>
            </ParallaxReveal>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <ParallaxReveal direction="up" className="text-center">
            <span className="block text-[14px] font-semibold text-[#0B74B8]">
              Nossos valores
            </span>
            <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[40px]">
              O que nos guia todos os dias
            </h2>
          </ParallaxReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_VALUES.map((val, idx) => (
              <ParallaxReveal key={val.title} direction="up" delay={idx * 0.04}>
                <article className="sl-review-card h-full rounded-[22px] border border-[#E2ECF7] bg-[#F8FBFF] p-7">
                  <h3 className="font-display text-[21px] font-bold text-[#174B94]">{val.title}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#2B4C7E]">
                    {val.description}
                  </p>
                </article>
              </ParallaxReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Técnica Responsável */}
      <section id="responsavel-tecnica" className="bg-[#F6FAFF] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <ParallaxReveal direction="up" className="lg:col-span-7">
              <span className="block text-[14px] font-semibold text-[#0B74B8]">
                Técnica responsável
              </span>
              <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.15] text-[#174B94] sm:text-[40px]">
                Viviane Pires Maciel
              </h2>
              <p className="mt-2 text-[16px] font-bold text-[#2BB0ED] tabular-nums">
                CRBio02: 32.743/02
              </p>

              <ul className="mt-6 space-y-4">
                <li className="rounded-2xl border border-[#E2ECF7] bg-white p-5">
                  <strong className="block font-display text-[17px] font-bold text-[#0F244D]">
                    Albert Einstein
                  </strong>
                  <span className="mt-1 block text-[15px] text-[#2B4C7E]">
                    Especialista em Análises Clínicas e Medicina Integrativa
                  </span>
                </li>
                <li className="rounded-2xl border border-[#E2ECF7] bg-white p-5">
                  <strong className="block font-display text-[17px] font-bold text-[#0F244D]">
                    FGV
                  </strong>
                  <span className="mt-1 block text-[15px] text-[#2B4C7E]">
                    MBA em Gestão Empresarial
                  </span>
                </li>
                <li className="rounded-2xl border border-[#E2ECF7] bg-white p-5">
                  <strong className="block font-display text-[17px] font-bold text-[#0F244D]">
                    UFRJ
                  </strong>
                  <span className="mt-1 block text-[15px] text-[#2B4C7E]">Mestre em Saúde</span>
                </li>
              </ul>
            </ParallaxReveal>

            <ParallaxReveal direction="right" className="lg:col-span-5">
              <div className="mx-auto max-w-[400px] overflow-hidden rounded-[28px] bg-[#1F2D6B] shadow-[0_24px_54px_rgba(23,75,148,0.18)]">
                <img
                  src={VIVIANE_IMAGE}
                  alt="Viviane Pires Maciel, técnica responsável do Laboratório São Lucas"
                  className="block aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </ParallaxReveal>
          </div>
        </div>
      </section>

      {/* Bottom Navy CTA */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#174B94] px-6 py-12 text-center text-white lg:rounded-[36px] lg:py-16">
          <h2 className="font-display text-[28px] font-bold sm:text-[36px]">
            Quer agendar um exame?
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[16px] text-white/90 sm:text-[17px]">
            Fale com a nossa equipe pelo WhatsApp e tire suas dúvidas.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nuvem-btn nuvem-btn-cyan inline-flex items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-7 py-3.5 text-[15px] font-semibold text-[#081536]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Falar no WhatsApp</span>
              <span className="nuvem-btn-arrow" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
