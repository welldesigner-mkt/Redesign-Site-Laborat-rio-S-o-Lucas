import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="nuvem-btn fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#1A9E52] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_12px_28px_rgba(26,158,82,0.38)] hover:bg-[#158444] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A9E52] sm:right-5 sm:bottom-5 sm:px-5 sm:py-3 sm:text-[14px]"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span className="whitespace-nowrap">Fale conosco</span>
    </button>
  );
};
