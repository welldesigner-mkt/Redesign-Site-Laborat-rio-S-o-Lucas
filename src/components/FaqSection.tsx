import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { FAQ_ITEMS, WHATSAPP_DEFAULT_URL } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="perguntas-frequentes"
      className="sl-below-fold overflow-x-clip bg-white pt-4 pb-20 lg:pt-6 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <ParallaxReveal direction="up" className="lg:col-span-5">
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#174B94] sm:text-[42px] text-balance">
              <span className="font-normal">Dúvidas</span>{'\u00A0'}frequentes
            </h2>
            <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.65] text-[#2B4C7E] text-pretty">
              Orientações rápidas sobre agendamento, jejum, atendimento aos sábados e acesso aos{' '}
              laudos.
            </p>
            <div className="mt-7">
              <a
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nuvem-btn nuvem-btn-cyan inline-flex min-h-[44px] items-center gap-2.5 rounded-[14px] bg-[#2BB0ED] px-6 py-3.5 text-[15px] font-semibold text-[#081536] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B94]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">Tirar dúvida no WhatsApp</span>
                <span className="nuvem-btn-arrow" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </ParallaxReveal>

          <ParallaxReveal direction="up" delay={0.05} className="lg:col-span-7">
            <div className="divide-y divide-[#E2ECF7] rounded-[24px] border border-[#E2ECF7] bg-[#F8FBFF]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-[#F1F7FE] focus-visible:rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2BB0ED] sm:px-7"
                      >
                        <span className="font-display text-[16.5px] font-bold leading-[1.35] text-[#0F244D] sm:text-[17.5px]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0B74B8]' : 'text-[#47648E]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className="px-6 pb-6 sm:px-7"
                        >
                          <p className="max-w-[65ch] text-[15px] leading-[1.65] text-[#2B4C7E] text-pretty">
                            {item.answer}
                          </p>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ParallaxReveal>
        </div>
      </div>
    </section>
  );
};
