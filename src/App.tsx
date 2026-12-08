import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsurancesSection } from './components/InsurancesSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UnitsSection } from './components/UnitsSection';
import {
  LabUnit,
  ModalKind,
  PageRoute,
  ROUTE_PATHS,
  ROUTE_TITLES,
  parseRouteFromPath,
} from './data/saoLucasData';

const InteractiveModal = lazy(() =>
  import('./components/InteractiveModal').then((mod) => ({ default: mod.InteractiveModal })),
);
const SobrePage = lazy(() =>
  import('./components/pages/SobrePage').then((mod) => ({ default: mod.SobrePage })),
);
const UnidadesPage = lazy(() =>
  import('./components/pages/UnidadesPage').then((mod) => ({ default: mod.UnidadesPage })),
);
const ExamesPage = lazy(() =>
  import('./components/pages/ExamesPage').then((mod) => ({ default: mod.ExamesPage })),
);
const ColetaPage = lazy(() =>
  import('./components/pages/ColetaPage').then((mod) => ({ default: mod.ColetaPage })),
);
const ConveniosPage = lazy(() =>
  import('./components/pages/ConveniosPage').then((mod) => ({ default: mod.ConveniosPage })),
);
const ResultadosPage = lazy(() =>
  import('./components/pages/ResultadosPage').then((mod) => ({ default: mod.ResultadosPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="bg-white">
      <div className="h-[340px] rounded-b-[28px] bg-[#26347A] lg:h-[460px] lg:rounded-b-[38px]" />
      <div className="flex min-h-[28vh] items-center justify-center text-[15px] font-medium text-[#174B94]">
        Carregando página...
      </div>
    </div>
  );
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    parseRouteFromPath(window.location.pathname),
  );
  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<LabUnit | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const title = ROUTE_TITLES[activeRoute];
    document.title = title;

    const currentUrl = window.location.origin + ROUTE_PATHS[activeRoute];
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.content = title;
    }
  }, [activeRoute]);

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
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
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
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-[#173068]">
          <div id="app-shell">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#2BB0ED] focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-[#081536] focus:shadow-lg focus:outline-none"
            >
              Pular para o conteúdo
            </a>

            <Navbar
              activeRoute={activeRoute}
              onNavigate={navigateTo}
              onOpenModal={openModal}
            />

            <main id="main-content" ref={mainRef} tabIndex={-1} className="focus:outline-none">
              <div key={activeRoute} className="sl-route-enter">
                {activeRoute === 'home' ? (
                  <>
                    <HeroSection
                      onScheduleClick={() => openModal('contato')}
                      onResultsClick={() => navigateTo('resultados')}
                    />
                    <AboutSection />
                    <ServicesSection onNavigate={navigateTo} onOpenModal={openModal} />
                    <InsurancesSection onNavigate={navigateTo} />
                    <UnitsSection onSelectUnit={openUnitModal} />
                    <TestimonialsSection />
                    <FaqSection />
                  </>
                ) : (
                  <Suspense fallback={<RouteLoadingFallback />}>
                    {activeRoute === 'sobre' && <SobrePage onNavigate={navigateTo} />}
                    {activeRoute === 'unidades' && <UnidadesPage onNavigate={navigateTo} />}
                    {activeRoute === 'exames' && <ExamesPage onNavigate={navigateTo} />}
                    {activeRoute === 'coleta-domiciliar' && <ColetaPage onNavigate={navigateTo} />}
                    {activeRoute === 'convenios' && <ConveniosPage onNavigate={navigateTo} />}
                    {activeRoute === 'resultados' && <ResultadosPage onNavigate={navigateTo} />}
                  </Suspense>
                )}
              </div>
            </main>

            <Footer onNavigate={navigateTo} />
            <FloatingWhatsApp onClick={() => openModal('contato')} />
          </div>

          {activeModal && (
            <Suspense fallback={null}>
              <InteractiveModal
                activeModal={activeModal}
                selectedUnit={selectedUnit}
                onClose={closeModal}
                onSwitchModal={openModal}
                onNavigate={navigateTo}
              />
            </Suspense>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
