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
import { HomeFaqSection } from './components/HomeFaqSection';
import { VacancyDetailView } from './components/VacancyDetailView';
import { PolicyPageView } from './components/PolicyPageView';
import { NotificationPrompt, NotifyStatus } from './components/NotificationPrompt';
import { AdSenseUnit } from './components/AdSenseUnit';
import { Footer } from './components/Footer';
import { applyHomeSeo, applyPolicySeo, applyVacancySeo } from './utils/seo';

const NOTIFY_STORAGE_KEY = 'rajasthan_vacancy_notify_status_v1';

function readInitialNotifyStatus(): NotifyStatus {
  try {
    const saved = localStorage.getItem(NOTIFY_STORAGE_KEY);
    if (saved === 'allowed' || saved === 'denied') return saved;
  } catch {
    // Ignore storage error
  }
  return 'unset';
}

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
  const [notifyStatus, setNotifyStatus] = useState<NotifyStatus>(readInitialNotifyStatus);
  const [notifyPromptOpen, setNotifyPromptOpen] = useState<boolean>(
    () => readInitialNotifyStatus() === 'unset'
  );
  const [notifyToast, setNotifyToast] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(readInitialRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!notifyToast) return;
    const timer = window.setTimeout(() => setNotifyToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notifyToast]);

  const saveNotifyStatus = (next: NotifyStatus) => {
    setNotifyStatus(next);
    try {
      if (next === 'unset') {
        localStorage.removeItem(NOTIFY_STORAGE_KEY);
      } else {
        localStorage.setItem(NOTIFY_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage error
    }
  };

  const handleAllowNotifications = async () => {
    setNotifyPromptOpen(false);
    saveNotifyStatus('allowed');

    try {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const perm =
          Notification.permission === 'granted'
            ? 'granted'
            : await Notification.requestPermission();
        if (perm === 'granted') {
          const topPost = VACANCIES[0];
          new Notification('Rajasthan Vacancy Alerts Enabled', {
            body: topPost
              ? `Latest: ${topPost.title}`
              : 'You will receive latest Rajasthan job & result alerts.',
          });
        }
      }
    } catch {
      // Ignore restricted iframe Notification errors
    }

    setNotifyToast('Notifications enabled for Rajasthan Vacancy updates.');
  };

  const handleDenyNotifications = () => {
    setNotifyPromptOpen(false);
    saveNotifyStatus('denied');
  };

  const handleUnsubscribeNotifications = () => {
    setNotifyPromptOpen(false);
    saveNotifyStatus('denied');
    setNotifyToast('You have unsubscribed from notifications.');
  };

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

  useEffect(() => {
    if (route.kind === 'vacancy' && selectedVacancy) {
      applyVacancySeo(selectedVacancy);
    } else if (route.kind === 'policy') {
      applyPolicySeo(route.pageId);
    } else {
      applyHomeSeo(activeSection, VACANCIES);
    }
  }, [route, activeSection, selectedVacancy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C1917]">
      <Navbar
        activeSection={route.kind === 'home' ? activeSection : 'all'}
        onSelectSection={handleSelectSection}
        vacancies={VACANCIES}
        onOpenVacancy={openVacancy}
        notifyStatus={notifyStatus}
        onOpenNotifyPrompt={() => setNotifyPromptOpen(true)}
      />

      <HeaderTicker items={tickerItems} onOpenVacancy={openVacancy} />

      {route.kind === 'vacancy' && selectedVacancy ? (
        <div className="flex-1">
          <VacancyDetailView
            vacancy={selectedVacancy}
            relatedVacancies={relatedVacancies}
            latestVacancies={VACANCIES}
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
            <>
              <FeaturedGrid items={featuredItems} onOpenVacancy={openVacancy} />
              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_HOME}
                slotName="Homepage Top Banner"
                className="pt-4"
              />
            </>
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
              <HomeFaqSection />
              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_HOME_BOTTOM}
                slotName="Homepage Bottom Banner"
                className="pt-4"
              />
            </>
          )}
        </main>
      )}

      <Footer onOpenPolicy={openPolicy} />

      <NotificationPrompt
        open={notifyPromptOpen}
        status={notifyStatus}
        latestVacancy={VACANCIES[0]}
        onAllow={handleAllowNotifications}
        onDeny={handleDenyNotifications}
        onUnsubscribe={handleUnsubscribeNotifications}
        onClose={() => setNotifyPromptOpen(false)}
      />

      {notifyToast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#18181B] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg shadow-lg"
        >
          {notifyToast}
        </div>
      )}
    </div>
  );
}
