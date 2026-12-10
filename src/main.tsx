import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const SAFE_SLUG_RE = /^[a-z0-9-]+$/i;

function normalizeLegacyUrl() {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  const legacyVacancy = params.get('vacancy')?.trim();
  if (legacyVacancy && SAFE_SLUG_RE.test(legacyVacancy)) {
    window.history.replaceState(null, '', `/${encodeURIComponent(legacyVacancy)}/`);
    return;
  }

  const legacyPage = params.get('page')?.trim();
  if (legacyPage && SAFE_SLUG_RE.test(legacyPage)) {
    window.history.replaceState(null, '', `/${encodeURIComponent(legacyPage)}/`);
    return;
  }

  const hash = window.location.hash;
  if (hash.startsWith('#vacancy=')) {
    const slug = hash.slice('#vacancy='.length).trim();
    if (SAFE_SLUG_RE.test(slug)) {
      window.history.replaceState(null, '', `/${encodeURIComponent(slug)}/`);
      return;
    }
  }
  if (hash.startsWith('#page=')) {
    const pageId = hash.slice('#page='.length).trim();
    if (SAFE_SLUG_RE.test(pageId)) {
      window.history.replaceState(null, '', `/${encodeURIComponent(pageId)}/`);
      return;
    }
  }

  const pathname = window.location.pathname;
  if (pathname !== '/' && !pathname.endsWith('/') && !pathname.includes('.')) {
    window.history.replaceState(null, '', `${pathname}/${window.location.search}${window.location.hash}`);
  }
}

normalizeLegacyUrl();

createRoot(document.getElementById('root')!).render(<App />);
