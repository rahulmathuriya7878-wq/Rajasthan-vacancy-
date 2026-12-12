import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { VACANCIES } from './data/vacancies';
import { VacancyCategory } from './types/vacancy';
import { POLICY_NAV_ITEMS, PolicyPageId } from './types/policy';
import { Navbar, NavSectionId } from './components/Navbar';
import { HeaderTicker } from './components/HeaderTicker';
import { FeaturedGrid } from './components/FeaturedGrid';
import { DirectoryColumns } from './components/DirectoryColumns';
import { HomeFaqSection } from './components/HomeFaqSection';
import type { NotifyStatus } from './components/NotificationPrompt';
import { AdSenseUnit } from './components/AdSenseUnit';
import { Footer } from './components/Footer';
import { applyHomeSeo, applyPolicySeo, applyVacancySeo } from './utils/seo';

const YojanaSection = lazy(() =>
  import('./components/YojanaSection').then((m) => ({ default: m.YojanaSection }))
);
const PopularTagsBar = lazy(() =>
  import('./components/TagSection').then((m) => ({ default: m.PopularTagsBar }))
);
const TagResultsView = lazy(() =>
  import('./components/TagSection').then((m) => ({ default: m.TagResultsView }))
);
const VacancyDetailView = lazy(() =>
  import('./components/VacancyDetailView').then((m) => ({ default: m.VacancyDetailView }))
);
const PolicyPageView = lazy(() =>
  import('./components/PolicyPageView').then((m) => ({ default: m.PolicyPageView }))
);
const NotificationPrompt = lazy(() =>
  import('./components/NotificationPrompt').then((m) => ({ default: m.NotificationPrompt }))
);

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

const VALID_CATEGORIES: VacancyCategory[] = [
  'jobs',
  'result',
  'admit-card',
  'answer-key',
  'syllabus',
  'admission',
  'yojana',
];

function readInitialRoute(): ActiveRoute {
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (pathname) {
    if (VACANCIES.some((v) => v.id === pathname)) {
      return { kind: 'vacancy', id: pathname };
    }
    if (POLICY_NAV_ITEMS.some((p) => p.id === pathname)) {
      return { kind: 'policy', pageId: pathname as PolicyPageId };
    }
  }

  const params = new URLSearchParams(window.location.search);
  const queryVacancy = params.get('vacancy');
  if (queryVacancy && VACANCIES.some((v) => v.id === queryVacancy)) {
    return { kind: 'vacancy', id: queryVacancy };
  }
  const queryPage = params.get('page') as PolicyPageId | null;
  if (queryPage && POLICY_NAV_ITEMS.some((p) => p.id === queryPage)) {
    return { kind: 'policy', pageId: queryPage };
  }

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

function readInitialSection(): VacancyCategory | 'all' {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category') as VacancyCategory | null;
  if (cat && VALID_CATEGORIES.includes(cat)) {
    return cat;
  }
  return 'all';
}

function readInitialTag(): string | null {
  const params = new URLSearchParams(window.location.search);
  const queryTag = params.get('tag')?.trim();
  if (queryTag) return queryTag;
  const hash = window.location.hash;
  if (hash.startsWith('#tag=')) {
    try {
      const decoded = decodeURIComponent(hash.slice('#tag='.length)).trim();
      return decoded || null;
    } catch {
      return null;
    }
  }
  return null;
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(readInitialRoute);
  const [activeSection, setActiveSection] = useState<VacancyCategory | 'all'>(readInitialSection);
  const [activeTag, setActiveTag] = useState<string | null>(readInitialTag);
  const [notifyStatus, setNotifyStatus] = useState<NotifyStatus>(readInitialNotifyStatus);
  const [notifyPromptOpen, setNotifyPromptOpen] = useState<boolean>(false);
  const [notifyToast, setNotifyToast] = useState<string | null>(null);

  useEffect(() => {
    if (notifyStatus !== 'unset') return;
    const timer = window.setTimeout(() => setNotifyPromptOpen(true), 120_000);
    return () => window.clearTimeout(timer);
  }, [notifyStatus]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const legacyVacancy = params.get('vacancy')?.trim();
      if (legacyVacancy && /^[a-z0-9-]+$/i.test(legacyVacancy)) {
        window.history.replaceState(null, '', `/${encodeURIComponent(legacyVacancy)}/`);
      } else {
        const legacyPage = params.get('page')?.trim();
        if (legacyPage && /^[a-z0-9-]+$/i.test(legacyPage)) {
          window.history.replaceState(null, '', `/${encodeURIComponent(legacyPage)}/`);
        }
      }
      setRoute(readInitialRoute());
      setActiveSection(readInitialSection());
      setActiveTag(readInitialTag());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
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
    setActiveTag(null);
    setRoute({ kind: 'vacancy', id });
    window.history.pushState(null, '', `/${encodeURIComponent(id)}/`);
    window.scrollTo(0, 0);
  };

  const openPolicy = (pageId: PolicyPageId) => {
    setActiveTag(null);
    setRoute({ kind: 'policy', pageId });
    window.history.pushState(null, '', `/${encodeURIComponent(pageId)}/`);
    window.scrollTo(0, 0);
  };

  const openTag = (tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    setRoute({ kind: 'home' });
    setActiveSection('all');
    setActiveTag(clean);
    window.history.pushState(null, '', `/?tag=${encodeURIComponent(clean)}`);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setRoute({ kind: 'home' });
    setActiveSection('all');
    setActiveTag(null);
    window.history.pushState(null, '', '/');
    window.scrollTo(0, 0);
  };

  const handleSelectSection = (section: NavSectionId) => {
    setRoute({ kind: 'home' });
    setActiveSection(section);
    setActiveTag(null);
    const nextUrl = section === 'all' ? '/' : `/?category=${encodeURIComponent(section)}`;
    window.history.pushState(null, '', nextUrl);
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
      applyHomeSeo(activeSection, VACANCIES, activeTag || undefined);
    }
  }, [route, activeSection, activeTag, selectedVacancy]);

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
          <Suspense
            fallback={
              <div className="max-w-[1000px] mx-auto px-4 py-10 text-center text-sm text-[#57534E]">
                Loading details...
              </div>
            }
          >
            <VacancyDetailView
              vacancy={selectedVacancy}
              relatedVacancies={relatedVacancies}
              latestVacancies={VACANCIES}
              onOpenVacancy={openVacancy}
              onSelectTag={openTag}
            />
          </Suspense>
        </div>
      ) : route.kind === 'policy' ? (
        <div className="flex-1">
          <Suspense
            fallback={
              <div className="max-w-[1000px] mx-auto px-4 py-10 text-center text-sm text-[#57534E]">
                Loading page...
              </div>
            }
          >
            <PolicyPageView
              pageId={route.pageId}
              onSelectPage={openPolicy}
              onBack={goHome}
            />
          </Suspense>
        </div>
      ) : (
        <main id="top" className="flex-1">
          {activeTag ? (
            <Suspense fallback={null}>
              <TagResultsView
                tag={activeTag}
                vacancies={VACANCIES}
                onOpenVacancy={openVacancy}
                onSelectTag={openTag}
                onClearTag={goHome}
              />
            </Suspense>
          ) : (
            <>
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

              {activeSection === 'yojana' ? (
                <Suspense fallback={null}>
                  <YojanaSection
                    items={yojanaItems}
                    onOpenVacancy={openVacancy}
                    fullView={true}
                  />
                </Suspense>
              ) : (
                <DirectoryColumns
                  vacancies={VACANCIES}
                  activeSection={activeSection}
                  onOpenVacancy={openVacancy}
                  onSelectCategory={handleSelectSection}
                />
              )}

              {activeSection === 'all' && (
                <>
                  <Suspense fallback={null}>
                    <YojanaSection
                      items={yojanaItems}
                      onOpenVacancy={openVacancy}
                      onSelectCategory={handleSelectSection}
                    />
                    <PopularTagsBar vacancies={VACANCIES} onSelectTag={openTag} />
                  </Suspense>
                  <HomeFaqSection />
                  <AdSenseUnit
                    slotId={import.meta.env.VITE_ADSENSE_SLOT_HOME_BOTTOM}
                    slotName="Homepage Bottom Banner"
                    className="pt-4"
                  />
                </>
              )}
            </>
          )}
        </main>
      )}

      <Footer onOpenPolicy={openPolicy} />

      {notifyPromptOpen && (
        <Suspense fallback={null}>
          <NotificationPrompt
            open={notifyPromptOpen}
            status={notifyStatus}
            latestVacancy={VACANCIES[0]}
            onAllow={handleAllowNotifications}
            onDeny={handleDenyNotifications}
            onUnsubscribe={handleUnsubscribeNotifications}
            onClose={() => setNotifyPromptOpen(false)}
          />
        </Suspense>
      )}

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
