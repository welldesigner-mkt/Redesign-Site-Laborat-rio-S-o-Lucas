import React from 'react';
import { ChevronRight } from 'lucide-react';
import { m } from 'motion/react';

interface PageHeroProps {
  currentLabel: string;
  onNavigateHome: () => void;
  title: React.ReactNode;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  currentLabel,
  onNavigateHome,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  imagePositionClass = 'object-center',
  children,
}) => {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden rounded-b-[28px] bg-[#26347A] pt-20 text-white lg:block lg:rounded-b-[38px] lg:pt-0">
      {/* Copy Column */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-center px-6 pt-8 pb-6 lg:min-h-[460px] lg:px-12 lg:pt-32 lg:pb-16">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[600px]"
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[14px] text-white/75">
            <button
              type="button"
              onClick={onNavigateHome}
              className="cursor-pointer transition-colors hover:text-[#7CE0FF]"
            >
              Início
            </button>
            <ChevronRight className="h-4 w-4 text-white/50" aria-hidden="true" />
            <span className="text-white">{currentLabel}</span>
          </nav>

          <h1 className="mt-5 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[52px] text-balance">
            {title}
          </h1>

          <p className="mt-4 max-w-[540px] text-[16px] leading-[1.6] text-white/90 sm:text-[18px] text-pretty">
            {subtitle}
          </p>

          {children && <div className="mt-7">{children}</div>}
        </m.div>
      </div>

      {/* Right-aligned full-height atmospheric photo matching Home Hero style */}
      <div className="pointer-events-none relative mt-2 h-[240px] w-full overflow-hidden sm:h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[60%] xl:w-[59%] 2xl:w-[55%]">
        <img
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`h-full w-full select-none object-cover ${imagePositionClass}`}
        />
        {/* Desktop horizontal royal-indigo blend */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, #26347A 0%, rgba(38, 52, 122, 0.94) 14%, rgba(38, 52, 122, 0.42) 34%, rgba(38, 52, 122, 0) 58%)',
          }}
        />
        {/* Subtle top vignette behind fixed navbar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 hidden h-28 lg:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(38, 52, 122, 0.72) 0%, rgba(38, 52, 122, 0) 100%)',
          }}
        />
        {/* Mobile top fade into royal-indigo */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 lg:hidden"
          style={{
            background: 'linear-gradient(180deg, #26347A 0%, rgba(38, 52, 122, 0) 100%)',
          }}
        />
      </div>
    </section>
  );
};
