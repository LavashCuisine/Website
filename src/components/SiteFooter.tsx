import { INSTAGRAM_URL } from '../business';
import AnalyticsChoices from './AnalyticsChoices';

export default function SiteFooter() {
  return (
    <footer className="border-t border-border-hard bg-background-dark pt-16 pb-8">
      <div className="container mx-auto px-4 text-center">
        <p aria-hidden="true" className="font-display text-[12vw] leading-none text-white/5 uppercase select-none pointer-events-none">Lavash</p>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mt-8 pt-8 border-t border-border-hard text-text-smoke text-sm">
          <p>© {new Date().getFullYear()} Lavash Lebanese Cuisine. All rights reserved.</p>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-4 hover:underline">Instagram</a>
            <a href="https://www.tiktok.com/@lavashlebanesecuisine" target="_blank" rel="noopener noreferrer" className="hover:text-white underline-offset-4 hover:underline">TikTok</a>
            <a href="/location" className="hover:text-white underline-offset-4 hover:underline">Location &amp; Hours</a>
            <a href="/privacy" className="text-white underline underline-offset-4">Privacy Policy</a>
            <a href="/terms" className="text-white underline underline-offset-4">Website Terms</a>
          </nav>
        </div>
        <AnalyticsChoices />
      </div>
    </footer>
  );
}
