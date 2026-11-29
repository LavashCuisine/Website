import { useEffect, useRef, useState } from 'react';
import { LEGAL_DRAFT } from '../legal';
import {
  ANALYTICS_CHOICE_KEY, createAnalytics, measurementIdFor, readAnalyticsChoice, saveAnalyticsChoice,
  type AnalyticsChoice,
} from '../analytics/ga4';

export default function AnalyticsChoices() {
  const [choice, setChoice] = useState<AnalyticsChoice | undefined>();
  const [expanded, setExpanded] = useState<boolean | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const preferences = useRef<HTMLButtonElement>(null);
  const runtime = useRef<ReturnType<typeof createAnalytics> | null>(null);

  useEffect(() => {
    const id = measurementIdFor(
      !LEGAL_DRAFT && import.meta.env.VITE_GA4_ENABLED === 'true',
      import.meta.env.VITE_GA4_MEASUREMENT_ID,
      window.location.origin,
    );
    if (!id) return;

    const analytics = runtime.current ??= createAnalytics(window, id);
    const syncChoice = () => {
      const saved = readAnalyticsChoice(window);
      analytics.setAllowed(saved === '1');
      setChoice(saved);
    };
    const syncStorage = (event: StorageEvent) => {
      if (event.key === ANALYTICS_CHOICE_KEY || event.key === null) syncChoice();
    };
    syncChoice();
    window.addEventListener('storage', syncStorage);
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) syncChoice();
    };
    const suspend = (event: PageTransitionEvent) => {
      if (event.persisted) analytics.setAllowed(false);
    };
    window.addEventListener('pageshow', restore);
    window.addEventListener('pagehide', suspend);
    document.addEventListener('click', analytics.onLinkClick);
    document.addEventListener('auxclick', analytics.onLinkClick);

    return () => {
      window.removeEventListener('storage', syncStorage);
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('pagehide', suspend);
      document.removeEventListener('click', analytics.onLinkClick);
      document.removeEventListener('auxclick', analytics.onLinkClick);
    };
  }, []);

  function choose(next: '0' | '1') {
    setSaveFailed(!saveAnalyticsChoice(window, next));
    runtime.current?.setAllowed(next === '1');
    setChoice(next);
    setExpanded(false);
    preferences.current?.focus({ preventScroll: true });
  }

  if (choice === undefined) return null;
  const visible = expanded ?? (choice === null);

  return (
    <div className="mt-4 text-sm text-text-smoke">
      <button ref={preferences} type="button" className="text-white underline underline-offset-4" aria-expanded={visible}
        aria-controls="analytics-choices" onClick={() => setExpanded(!visible)}>
        Analytics preferences
      </button>
      {saveFailed && <p role="status" className="mt-2">Your browser could not save your choice. It applies on this page.</p>}
      <section id="analytics-choices" aria-label="Analytics preferences" hidden={!visible}
        className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg rounded-lg border border-border-hard bg-background-dark p-4 text-left text-white shadow-xl">
        <p>Allow Google Analytics to measure page visits and clicks on order and phone links?</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" onClick={() => choose('1')} className="rounded border border-white px-3 py-2">Allow analytics</button>
          <button type="button" onClick={() => choose('0')} className="rounded border border-white px-3 py-2">Decline analytics</button>
          <a href="/privacy" className="px-2 py-2 underline">Privacy policy</a>
        </div>
      </section>
    </div>
  );
}
