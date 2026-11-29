import { LEGAL_DRAFT } from '../legal';
import { measurementIdFor } from './ga4';

export function siteAnalyticsId(origin: string) {
  return measurementIdFor(
    !LEGAL_DRAFT && import.meta.env.VITE_GA4_ENABLED === 'true',
    import.meta.env.VITE_GA4_MEASUREMENT_ID,
    origin,
  );
}

export const hasAnalyticsNotice = Boolean(siteAnalyticsId('https://lavashmi.com'));
