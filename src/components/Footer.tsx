import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import {
  INSTAGRAM_URL,
  PageRoute,
  WHATSAPP_DEFAULT_URL,
  YOUTUBE_URL,
} from '../data/saoLucasData';
import { SaoLucasLogo } from './SaoLucasLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="rounded-t-[32px] bg-[#141F48] text-white lg:rounded-t-[40px]">
      <div className="mx-auto max-w-[1440px] px-6 pt-14 pb-10 lg:px-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Socials */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Laboratório São Lucas — página inicial"
              className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2BB0ED]"
            >
              <SaoLucasLogo className="h-11 w-auto" variant="white" />
            </button>
            <p className="mt-4 max-w-[360px] text-[14.5px] leading-[1.6] text-white/80 text-pretty">
              Cuidando da qualidade técnica de seus exames, com atenção no atendimento ao cliente e
              valorização de seus{'\u00A0'}colaboradores.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Laboratório São Lucas"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#2BB0ED] hover:text-[#081536] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube do Laboratório São Lucas"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#2BB0ED] hover:text-[#081536] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp do Laboratório São Lucas"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-[#1A9E52] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navegação */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold text-white/80">
              Navegação
            </h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sobre')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Sobre nós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('unidades')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Unidades
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('exames')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Exames
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('coleta-domiciliar')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Coleta domiciliar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('convenios')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Convênios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resultados')}
                  className="cursor-pointer text-white/85 transition-colors hover:text-[#7CE0FF]"
                >
                  Resultados
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contato */}
          <div className="md:col-span-4">
            <h3 className="text-[13px] font-semibold text-white/80">
              Contato
            </h3>
            <div className="mt-4 space-y-2 text-[15px] text-white/85 tabular-nums">
              <p>
                <a href="tel:+552127425684" className="transition-colors hover:text-[#7CE0FF]">
                  (21) 2742-5684
                </a>
              </p>
              <p>
                <a
                  href={WHATSAPP_DEFAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#7CE0FF]"
                >
                  (21) 98921-0646
                </a>
              </p>
            </div>

            <div className="mt-5 space-y-3 text-[14.5px] leading-[1.55] text-white/75">
              <div>
                <p className="font-semibold text-white/95">Matriz e Shopping</p>
                <p>Segunda a sexta: 07h às 15h30</p>
              </div>
              <div>
                <p className="font-semibold text-white/95">Shopping</p>
                <p>Sábado: 07h às 10h20</p>
              </div>
            </div>
          </div>
        </div>

        <hr className="mt-12 border-t border-white/10" />

        <div className="mt-6 text-[13.5px] text-white/75 text-pretty">
          © 2026 Laboratório São Lucas — Todos os direitos{'\u00A0'}reservados.
        </div>
      </div>
    </footer>
  );
};
