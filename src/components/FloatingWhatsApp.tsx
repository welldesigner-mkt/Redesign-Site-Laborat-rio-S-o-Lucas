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
      className="nuvem-btn fixed right-5 bottom-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A9E52] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_12px_28px_rgba(26,158,82,0.38)] hover:bg-[#158444] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A9E52]"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span className="whitespace-nowrap">Fale conosco</span>
    </button>
  );
};
