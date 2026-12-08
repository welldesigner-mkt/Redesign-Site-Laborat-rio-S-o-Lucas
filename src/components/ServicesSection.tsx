import React from 'react';
import {
  ArrowUpRight,
  ClipboardCheck,
  CreditCard,
  HeartPulse,
  Home,
  MapPin,
} from 'lucide-react';
import { ModalKind, PageRoute, SERVICE_CARDS, ServiceCard } from '../data/saoLucasData';
import { ParallaxReveal } from './ParallaxReveal';

interface ServicesSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: Exclude<ModalKind, 'unidade'>) => void;
}

function renderCardIcon(icon: ServiceCard['icon']) {
  const props = { className: 'h-5 w-5 text-white', strokeWidth: 2, 'aria-hidden': true as const };
  switch (icon) {
    case 'clipboard':
      return <ClipboardCheck {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'mapPin':
      return <MapPin {...props} />;
    case 'heartPulse':
      return <HeartPulse {...props} />;
    case 'creditCard':
      return <CreditCard {...props} />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate, onOpenModal }) => {
  const handleCardClick = (card: ServiceCard) => {
    if (card.action.type === 'route') {
      onNavigate(card.action.route);
    } else {
      onOpenModal(card.action.modal);
    }
  };

  return (
    <section id="ajuda" className="sl-below-fold relative overflow-x-clip bg-white">
      {/* Dark navy top band matching Figma rounded-top split backdrop */}
      <div className="rounded-t-[32px] bg-[#081130] pt-16 pb-36 lg:rounded-t-[40px] lg:pt-20 lg:pb-44">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <ParallaxReveal direction="up">
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] text-balance">
              <span className="font-normal">Veja como</span> podemos{'\u00A0'}ajudar
            </h2>
          </ParallaxReveal>
        </div>
      </div>

      {/* Cards straddling the dark navy band & white canvas */}
      <div className="relative z-10 mx-auto -mt-24 max-w-[1440px] px-6 pb-8 lg:-mt-32 lg:px-12">
        <div className="sl-service-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICE_CARDS.map((card, index) => (
            <ParallaxReveal key={card.id} direction="up" delay={index * 0.06}>
              <button
                type="button"
                onClick={() => handleCardClick(card)}
                className="sl-service-card group flex h-full w-full cursor-pointer flex-col justify-between rounded-[22px] bg-[#E1F2FE] p-4 text-left active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#2BB0ED] transition-transform duration-300 group-hover:scale-105">
                      {renderCardIcon(card.icon)}
                    </span>
                    <span className="font-display text-[17px] font-bold leading-[1.2] text-[#081536]">
                      {card.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#2BB0ED] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4 overflow-hidden rounded-[14px] bg-white/60">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    width={400}
                    height={260}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block aspect-[16/10] w-full object-cover transition-transform duration-250 group-hover:scale-105"
                  />
                </div>
              </button>
            </ParallaxReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
