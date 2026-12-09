import { useEffect, useMemo, useState } from 'react';
import { VACANCIES } from './data/vacancies';
import { VacancyCategory } from './types/vacancy';
import { POLICY_NAV_ITEMS, PolicyPageId } from './types/policy';
import { Navbar, NavSectionId } from './components/Navbar';
import { HeaderTicker } from './components/HeaderTicker';
import { FeaturedGrid } from './components/FeaturedGrid';
import { DirectoryColumns } from './components/DirectoryColumns';
import { YojanaSection } from './components/YojanaSection';
import { PortalTools } from './components/PortalTools';
import { VacancyDetailView } from './components/VacancyDetailView';
import { PolicyPageView } from './components/PolicyPageView';
import { Footer } from './components/Footer';

type ActiveRoute =
  | { kind: 'home' }
  | { kind: 'vacancy'; id: string }
  | { kind: 'policy'; pageId: PolicyPageId };

function readInitialRoute(): ActiveRoute {
  const hash = window.location.hash;
  if (hash.startsWith('#vacancy=')) {
    const id = hash.slice('#vacancy='.length);
    if (VACANCIES.some((v) => v.id === id)) {
      return { kind: 'vacancy', id };
    }
  }
  if (hash.startsWith('#page=')) {
    const pageId = hash.slice('#page='.length) as PolicyPageId;
    if (POLICY_NAV_ITEMS.some((p) => p.id === pageId)) {
      return { kind: 'policy', pageId };
    }
  }
  return { kind: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(readInitialRoute);
  const [activeSection, setActiveSection] = useState<VacancyCategory | 'all'>('all');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openVacancy = (id: string) => {
    setRoute({ kind: 'vacancy', id });
    window.history.pushState(null, '', `#vacancy=${id}`);
    window.scrollTo(0, 0);
  };

  const openPolicy = (pageId: PolicyPageId) => {
    setRoute({ kind: 'policy', pageId });
    window.history.pushState(null, '', `#page=${pageId}`);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setRoute({ kind: 'home' });
    setActiveSection('all');
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  };

  const handleSelectSection = (section: NavSectionId) => {
    setRoute({ kind: 'home' });
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (section === 'tools') {
      setActiveSection('all');
      setTimeout(() => {
        document.getElementById('tools-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    setActiveSection(section);
    window.scrollTo(0, 0);
  };

  const featuredItems = useMemo(
    () => VACANCIES.filter((v) => v.isFeatured),
    []
  );

  const tickerItems = useMemo(
    () => VACANCIES.filter((v) => v.isNew).slice(0, 8),
    []
  );

  const yojanaItems = useMemo(
    () => VACANCIES.filter((v) => v.category === 'yojana'),
    []
  );

  const selectedVacancy = useMemo(
    () =>
      route.kind === 'vacancy'
        ? VACANCIES.find((v) => v.id === route.id) || null
        : null,
    [route]
  );

  const relatedVacancies = useMemo(() => {
    if (!selectedVacancy) return [];
    return VACANCIES.filter(
      (v) => v.id !== selectedVacancy.id && v.department === selectedVacancy.department
    ).slice(0, 4);
  }, [selectedVacancy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C1917]">
      <Navbar
        activeSection={route.kind === 'home' ? activeSection : 'all'}
        onSelectSection={handleSelectSection}
      />

      <HeaderTicker items={tickerItems} onOpenVacancy={openVacancy} />

      {route.kind === 'vacancy' && selectedVacancy ? (
        <div className="flex-1">
          <VacancyDetailView
            vacancy={selectedVacancy}
            onBack={goHome}
            onSelectCategory={(cat) => handleSelectSection(cat)}
            relatedVacancies={relatedVacancies}
            onOpenVacancy={openVacancy}
          />
        </div>
      ) : route.kind === 'policy' ? (
        <div className="flex-1">
          <PolicyPageView
            pageId={route.pageId}
            onSelectPage={openPolicy}
            onBack={goHome}
          />
        </div>
      ) : (
        <main id="top" className="flex-1">
          <h1 className="sr-only">
            Rajasthan Vacancy — Sarkari Job, Admit Card, Result &amp; Sarkari Yojana Portal
          </h1>

          {activeSection === 'all' && (
            <FeaturedGrid items={featuredItems} onOpenVacancy={openVacancy} />
          )}

          <DirectoryColumns
            vacancies={VACANCIES}
            activeSection={activeSection}
            onOpenVacancy={openVacancy}
          />

          {activeSection === 'all' && (
            <>
              <YojanaSection items={yojanaItems} onOpenVacancy={openVacancy} />
              <PortalTools />
            </>
          )}
        </main>
      )}

      <Footer onOpenPolicy={openPolicy} />
    </div>
  );
}
