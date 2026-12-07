import React, { useEffect, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ModalKind, NAV_ITEMS, NavItem, PageRoute, ROUTE_PATHS } from '../data/saoLucasData';
import { SaoLucasLogo } from './SaoLucasLogo';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: Exclude<ModalKind, 'unidade'>) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate, onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileOpen(false);
    if (item.action.type === 'route') {
      onNavigate(item.action.route);
    } else {
      onOpenModal(item.action.modal);
    }
  };

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#253274]/88 shadow-[0_8px_30px_rgba(8,17,48,0.28)] backdrop-blur-md border-b border-white/15'
          : activeRoute === 'home'
            ? 'bg-[#26347A]/55 backdrop-blur-md border-b border-white/10'
            : 'bg-[#26347A] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3.5 lg:px-12">
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('home');
          }}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2BB0ED]"
          aria-label="Laboratório São Lucas — página inicial"
        >
          <SaoLucasLogo className="h-9 w-auto sm:h-10" variant="white" />
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = item.action.type === 'route' && item.action.route === activeRoute;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer whitespace-nowrap shrink-0 text-[15px] font-medium tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2BB0ED] ${
                  isActive ? 'text-[#7CE0FF]' : 'text-white/90 hover:text-[#7CE0FF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal('contato');
            }}
            aria-label="Contato e agendamento"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-white transition-colors duration-200 hover:bg-white/15 hover:text-[#7CE0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
          >
            <Mail className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2BB0ED]"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/15 bg-[#1B2763]/95 px-6 py-4 shadow-2xl backdrop-blur-lg lg:hidden"
          >
            <nav className="mx-auto flex max-w-[1440px] flex-col gap-1" aria-label="Navegação móvel">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('home');
                }}
                aria-current={activeRoute === 'home' ? 'page' : undefined}
                className={`w-full cursor-pointer rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors hover:bg-white/10 hover:text-[#7CE0FF] ${
                  activeRoute === 'home' ? 'bg-white/10 text-[#7CE0FF]' : 'text-white/90'
                }`}
              >
                Início
              </button>
              {NAV_ITEMS.map((item) => {
                const isActive = item.action.type === 'route' && item.action.route === activeRoute;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full cursor-pointer rounded-xl px-4 py-3 text-left text-[15px] font-medium transition-colors hover:bg-white/10 hover:text-[#7CE0FF] ${
                      isActive ? 'bg-white/10 text-[#7CE0FF]' : 'text-white/90'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('contato');
                }}
                className="mt-2 w-full cursor-pointer rounded-xl bg-[#2BB0ED] px-5 py-3 text-center text-[15px] font-semibold text-[#081536] transition-colors hover:bg-[#49C0F5]"
              >
                Agende sua consulta
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
