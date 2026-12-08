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
  const isWhite = variant === 'white';
  return (
    <img
      src={isWhite ? LOGO_WHITE : LOGO_DARK}
      alt="Laboratório São Lucas"
      width={isWhite ? 259 : 115}
      height={isWhite ? 154 : 69}
      decoding="async"
      className={className}
    />
  );
};
