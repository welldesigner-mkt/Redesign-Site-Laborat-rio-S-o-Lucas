import React from 'react';
import { LOGO_DARK, LOGO_WHITE } from '../data/saoLucasData';

interface SaoLucasLogoProps {
  className?: string;
  variant?: 'white' | 'dark';
}

export const SaoLucasLogo: React.FC<SaoLucasLogoProps> = ({
  className = 'h-10 w-auto',
  variant = 'white',
}) => {
  return (
    <img
      src={variant === 'white' ? LOGO_WHITE : LOGO_DARK}
      alt="Laboratório São Lucas"
      decoding="async"
      className={className}
    />
  );
};
