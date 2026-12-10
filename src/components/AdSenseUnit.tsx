import { useEffect, useRef, useState } from 'react';

const AD_PREF_KEY = 'rajasthan_vacancy_ad_consent_v1';
const SCRIPT_ID = 'google-adsense-script';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number };
  }
}

interface AdSenseUnitProps {
  slotId?: string;
  slotName: string;
  className?: string;
}

const DEFAULT_ADSENSE_CLIENT = 'ca-pub-3176571184961509';

function getConfiguredClientId(): string {
  const raw = (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() || '';
  if (/^ca-pub-\d{10,20}$/.test(raw) && !/^ca-pub-0+$/.test(raw)) {
    return raw;
  }
  return DEFAULT_ADSENSE_CLIENT;
}

function ensureAdSenseScript(clientId: string) {
  if (typeof document === 'undefined' || !clientId) return;

  if (!document.querySelector('meta[name="google-adsense-account"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-adsense-account';
    meta.content = clientId;
    document.head.appendChild(meta);
  }

  const hasExistingScript =
    document.getElementById(SCRIPT_ID) ||
    document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');

  if (!hasExistingScript) {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
    document.head.appendChild(script);
  }
}

export function AdSenseUnit({ slotId, slotName, className = '' }: AdSenseUnitProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [adStatus, setAdStatus] = useState<'pending' | 'filled' | 'unfilled'>('pending');

  const clientId = getConfiguredClientId();
  const resolvedSlot =
    slotId?.trim() ||
    (import.meta.env.VITE_ADSENSE_DEFAULT_SLOT as string | undefined)?.trim() ||
    '';
  const isLiveConfigured = Boolean(clientId && resolvedSlot);

  useEffect(() => {
    if (!clientId || !isLiveConfigured || !insRef.current) return;

    const el = insRef.current;
    const observer = new MutationObserver(() => {
      const status = el.getAttribute('data-ad-status');
      if (status === 'filled') {
        setAdStatus('filled');
      } else if (status === 'unfilled') {
        setAdStatus('unfilled');
      }
    });

    observer.observe(el, {
      attributes: true,
      attributeFilter: ['data-ad-status'],
    });

    let cancelled = false;
    const initAd = () => {
      if (cancelled || pushedRef.current) return;
      ensureAdSenseScript(clientId);
      try {
        const pref = localStorage.getItem(AD_PREF_KEY);
        const adsbygoogle = (window.adsbygoogle = window.adsbygoogle || []);
        if (pref === 'non-personalized') {
          adsbygoogle.requestNonPersonalizedAds = 1;
        }
        adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        setAdStatus('unfilled');
      }
    };

    const scheduleInit = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(initAd, { timeout: 2500 });
      } else {
        setTimeout(initAd, 1500);
      }
    };

    if (document.readyState === 'complete') {
      scheduleInit();
    } else {
      window.addEventListener('load', scheduleInit, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleInit);
      observer.disconnect();
    };
  }, [clientId, isLiveConfigured, slotName]);

  if (!isLiveConfigured || adStatus === 'unfilled') {
    return null;
  }

  return (
    <div
      className={
        adStatus === 'filled'
          ? `max-w-[1400px] mx-auto px-2 sm:px-4 ${className}`
          : 'max-w-[1400px] mx-auto px-2 sm:px-4 overflow-hidden'
      }
    >
      <div
        className={
          adStatus === 'filled'
            ? 'bg-white border border-[#E5E0D8] p-2 text-center'
            : ''
        }
      >
        {adStatus === 'filled' && (
          <p className="text-[10px] uppercase tracking-wider text-[#78716C] mb-1">
            Advertisement
          </p>
        )}
        <ins
          ref={insRef}
          className="adsbygoogle block w-full"
          data-ad-client={clientId}
          data-ad-slot={resolvedSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
