import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsurancesSection } from './components/InsurancesSection';
import { InteractiveModal } from './components/InteractiveModal';
import { Navbar } from './components/Navbar';
import { ColetaPage } from './components/pages/ColetaPage';
import { ConveniosPage } from './components/pages/ConveniosPage';
import { ResultadosPage } from './components/pages/ResultadosPage';
import { SobrePage } from './components/pages/SobrePage';
import { UnidadesPage } from './components/pages/UnidadesPage';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UnitsSection } from './components/UnitsSection';
import {
  LabUnit,
  ModalKind,
  PageRoute,
  ROUTE_PATHS,
  parseRouteFromPath,
} from './data/saoLucasData';

const ExamesPage = lazy(() =>
  import('./components/pages/ExamesPage').then((mod) => ({ default: mod.ExamesPage })),
);

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    parseRouteFromPath(window.location.pathname),
  );
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<LabUnit | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setActiveRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((route: PageRoute) => {
    const nextPath = ROUTE_PATHS[route];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route }, '', nextPath);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = useCallback((modal: Exclude<ModalKind, 'unidade'>) => {
    setSelectedUnit(null);
    setActiveModal(modal);
  }, []);

  const openUnitModal = useCallback((unit: LabUnit) => {
    setSelectedUnit(unit);
    setActiveModal('unidade');
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#173068]">
        <div id="app-shell">
          <Navbar
            activeRoute={activeRoute}
            onNavigate={navigateTo}
            onOpenModal={openModal}
          />

          <main>
            {activeRoute === 'home' && (
              <>
                <HeroSection onScheduleClick={() => openModal('contato')} />
                <AboutSection />
                <ServicesSection onNavigate={navigateTo} onOpenModal={openModal} />
                <InsurancesSection />
                <UnitsSection onSelectUnit={openUnitModal} />
                <TestimonialsSection />
              </>
            )}
            {activeRoute === 'sobre' && <SobrePage onNavigate={navigateTo} />}
            {activeRoute === 'unidades' && <UnidadesPage onNavigate={navigateTo} />}
            {activeRoute === 'exames' && (
              <Suspense
                fallback={
                  <div className="flex min-h-[60vh] items-center justify-center pt-28 text-[16px] font-medium text-[#174B94]">
                    Carregando catálogo de exames...
                  </div>
                }
              >
                <ExamesPage onNavigate={navigateTo} />
              </Suspense>
            )}
            {activeRoute === 'coleta-domiciliar' && <ColetaPage onNavigate={navigateTo} />}
            {activeRoute === 'convenios' && <ConveniosPage onNavigate={navigateTo} />}
            {activeRoute === 'resultados' && <ResultadosPage onNavigate={navigateTo} />}
          </main>

          <Footer onNavigate={navigateTo} />
          <FloatingWhatsApp onClick={() => openModal('contato')} />
        </div>

        <InteractiveModal
          activeModal={activeModal}
          selectedUnit={selectedUnit}
          onClose={closeModal}
          onSwitchModal={openModal}
          onNavigate={navigateTo}
        />
      </div>
    </MotionConfig>
  );
}
