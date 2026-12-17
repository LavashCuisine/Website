import { analyticsLink } from '../analytics/ga4';
import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import useStoreHours from '../hooks/useStoreHours';
import VisitUs from './VisitUs';
import GoogleReviews from './GoogleReviews';
import OptimizedImage from './OptimizedImage';
import HalalSeal from './HalalSeal';
import { ADDRESS, GOOGLE_MAPS_URL, TOAST_URL } from '../business';

export default function Home() {
  const { isOpen, label } = useStoreHours();

  return (
    <main className="w-full">
      <header className="relative w-full min-h-[520px] md:min-h-[640px] py-8 md:py-10 flex items-center justify-center overflow-hidden border-b border-border-hard">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <OptimizedImage src="/hero-image.jpg" alt="" loading="eager" fetchPriority="high" sizes="100vw" className="w-full h-full object-cover object-center" />
        </div>
        <div className="relative z-20 container mx-auto px-4 text-center flex flex-col items-center gap-4 md:gap-5">
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
            <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-white/60 bg-[#101012] px-5 py-3 text-sm md:text-base font-bold uppercase tracking-wide text-white shadow-lg">
              <span aria-hidden="true" className={`w-3 h-3 rounded-full shrink-0 ${isOpen ? 'bg-green-400' : 'bg-zinc-300'}`} />
              <span>{isOpen ? `Kitchen Live • ${label}` : label}</span>
            </div>
            <HalalSeal />
          </div>
          <p className="font-sub text-brand-yellow uppercase tracking-[0.15em] text-sm md:text-lg">Canton’s loudest flavors</p>
          <h1 className="font-display text-[clamp(2.75rem,10vw,5.5rem)] lg:text-[104px] leading-[0.95] uppercase text-white max-w-5xl">
            Halal Lebanese{' '}<br className="hidden sm:block" />food in Canton, MI
          </h1>
          <p className="text-base md:text-lg text-white text-pretty max-w-2xl">
            Lavash Lebanese Cuisine serves chicken shawarma, falafel and Lebanese favorites in Canton, Michigan. See the full menu on Toast for current prices and available pickup or delivery options.
          </p>
          <div className="mt-2 flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <a
              href={TOAST_URL} {...analyticsLink('home_hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 bg-primary text-white font-display text-2xl md:text-4xl px-6 py-4 md:px-10 md:py-5 uppercase tracking-wider hover:bg-white hover:text-primary transition-all duration-300 hover:scale-105 shadow-[0_0_40px_-10px_rgba(217,37,37,0.6)]"
            >
              Order Now
              <ArrowRight aria-hidden="true" className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </a>
            <a href="/menu" className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4 hover:text-brand-yellow">
              Browse menu highlights
            </a>
          </div>
        </div>
      </header>

      <div className="w-full bg-brand-yellow text-black overflow-hidden border-b border-border-hard py-3 z-30 relative">
        <div className="whitespace-nowrap animate-marquee flex items-center gap-8 font-display text-2xl uppercase tracking-tight">
          <span>Caution: Extremely Addictive</span> <Star className="w-6 h-6 fill-black" />
          <span>Warning: Garlic Levels Critical</span> <Star className="w-6 h-6 fill-black" />
          <span>Flavor Hazard Zone</span> <Star className="w-6 h-6 fill-black" />
          <span>Proceed With Hunger</span> <Star className="w-6 h-6 fill-black" />
          <span>Warning: May Cause Cravings</span> <Star className="w-6 h-6 fill-black" />
          <span>Spice Level: Dangerous</span> <Star className="w-6 h-6 fill-black" />
          <span>Not Responsible For Addiction</span> <Star className="w-6 h-6 fill-black" />
          <span>Caution: Extremely Addictive</span> <Star className="w-6 h-6 fill-black" />
          <span>Warning: Garlic Levels Critical</span> <Star className="w-6 h-6 fill-black" />
          <span>Flavor Hazard Zone</span> <Star className="w-6 h-6 fill-black" />
          <span>Proceed With Hunger</span> <Star className="w-6 h-6 fill-black" />
          <span>Warning: May Cause Cravings</span> <Star className="w-6 h-6 fill-black" />
          <span>Spice Level: Dangerous</span> <Star className="w-6 h-6 fill-black" />
          <span>Not Responsible For Addiction</span> <Star className="w-6 h-6 fill-black" />
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto w-full border-x border-border-hard min-h-screen grid grid-cols-1 lg:grid-cols-12">
        <section className="lg:col-span-8 min-w-0 lg:border-r border-border-hard p-6 md:p-10">
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white leading-none mb-10 border-b border-border-hard pb-4">The Heavy Hitters</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 group">
              <div className="relative w-full min-w-0 h-[320px] sm:h-[360px] md:h-auto md:aspect-[16/9] overflow-hidden bg-surface-dark border border-border-hard">
                <OptimizedImage loading="lazy" decoding="async" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 66vw, 100vw" src="/beirut-loaded-fries.png" alt="Chicken Shawarma Bowl W/ Fries" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-6 md:p-8">
                  <h3 className="font-display text-3xl md:text-4xl uppercase text-white mb-2 group-hover:text-primary transition-colors">Chicken Shawarma Bowl W/ Fries</h3>
                  <p className="font-body text-text-smoke max-w-lg line-clamp-2">Chicken shawarma served over crispy fries with garlic sauce, pickles, and spicy sauce.</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 group">
              <div className="relative w-full min-w-0 h-[260px] sm:h-[320px] md:h-auto md:aspect-[16/9] overflow-hidden bg-surface-dark border border-border-hard">
                <OptimizedImage loading="lazy" decoding="async" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 66vw, 100vw" src="/og-falafel.png" alt="Falafel" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-display text-3xl uppercase text-white mb-1 group-hover:text-primary transition-colors">The O.G. Falafel</h3>
                  <p className="font-body text-sm text-text-smoke">Chickpea fritters, tahini, turnips.</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 relative mt-4 overflow-hidden group border border-border-hard bg-surface-dark">
              <OptimizedImage loading="lazy" decoding="async" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 66vw, 100vw" src="/new_lavash_tray.png" alt="Lavash Tray" className="absolute inset-0 w-full h-full object-[center_70%] md:object-center object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/50 md:to-black/20 z-10"></div>
              <div className="relative z-20 p-6 md:p-12 max-w-2xl">
                <h3 className="font-display text-3xl md:text-5xl uppercase text-white text-balance mb-4">Planning lunch for the office or a family gathering?</h3>
                <p className="text-white max-w-md">Explore shared trays and sandwiches for your group. Arrange catering pickup by phone or through ezCater.</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a href="/catering" className="bg-primary text-white hover:bg-white hover:text-primary font-display text-lg px-4 py-3 uppercase tracking-wider transition-colors text-center">
                    View catering options
                  </a>
                  <a href="tel:+17344951115" {...analyticsLink('home_catering_faq')} className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-4 hover:text-brand-yellow">
                    Call (734) 495-1115
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-4 min-w-0 p-6 md:p-10 bg-background-dark relative">
          <div className="sticky top-24">
            <div className="flex items-center gap-2 mb-8 text-primary">
              <span className="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
              <h2 className="font-sub text-sm uppercase tracking-[0.2em] text-text-smoke">Trending on the Street</h2>
            </div>

            <div className="flex flex-col gap-6">
              <article
                className="relative bg-surface-dark border border-border-hard group hover:border-primary transition-colors duration-300"
              >
                <div className="absolute -top-3 -right-3 z-10">
                  <span className="bg-primary text-white text-xs font-bold uppercase px-2 py-1 shadow-lg transform rotate-3 inline-block">Viral #1</span>
                </div>
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <OptimizedImage loading="lazy" decoding="async" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 66vw, 100vw" src="/spicy-chicken-manoushi.png" alt="Spicy Chicken Manoushi" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-2xl uppercase text-white leading-none">Spicy Chicken<br/>Manoushi</h3>
                  </div>
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-sm text-text-smoke hover:text-white underline underline-offset-4 mb-4">Read our Google reviews</a>
                  <a href={TOAST_URL} {...analyticsLink('home_featured')} target="_blank" rel="noopener noreferrer" className="w-full border border-border-hard text-white font-bold py-3 uppercase text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
                    Order Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>

              <article className="relative bg-surface-dark border border-border-hard group hover:border-primary transition-colors duration-300 opacity-80 hover:opacity-100">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <OptimizedImage loading="lazy" decoding="async" sizes="(min-width: 1600px) 960px, (min-width: 1024px) 66vw, 100vw" src="/hommous.png" alt="Hommous" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display text-2xl uppercase text-white leading-none">Hommous</h3>
                  </div>
                  <a href={TOAST_URL} {...analyticsLink('home_featured')} target="_blank" rel="noopener noreferrer" className="w-full border border-border-hard text-white font-bold py-3 uppercase text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2">
                    Order Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>


            </div>
          </div>
        </aside>
      </div>

      <section aria-labelledby="lavash-questions" className="border-t border-border-hard px-6 py-14 md:px-10 bg-surface-dark">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 id="lavash-questions" className="font-display text-3xl md:text-4xl uppercase">Planning your visit to Lavash</h2>
          <h3 className="font-display text-2xl">Is Lavash Lebanese Cuisine halal?</h3>
          <p className="text-text-smoke">Yes. Lavash Lebanese Cuisine is a 100% halal restaurant in Canton, Michigan.</p>
          <h3 className="font-display text-2xl">How do I order pickup or delivery?</h3>
          <p className="text-text-smoke">Browse our <a href="/menu#wraps-sandwiches" className="text-white underline">chicken shawarma wrap</a> and <a href="/menu#platters" className="text-white underline">shawarma bowls</a>. Choose pickup or check delivery options on <a href={TOAST_URL} {...analyticsLink('home_order_faq')} target="_blank" rel="noopener noreferrer" className="text-white underline">Lavash’s full Toast menu</a>.</p>
          <h3 className="font-display text-2xl">Does Lavash offer catering?</h3>
          <p className="text-text-smoke">Yes. We offer halal Lebanese catering for office lunches, family gatherings, and events. Visit our <a href="/catering" className="text-white underline">catering page</a> to order on ezCater, or call <a href="tel:+17344951115" {...analyticsLink('home_catering_faq')} className="text-white underline">(734) 495-1115</a> to discuss your group.</p>
          <h3 className="font-display text-2xl">Where do I pick up my order?</h3>
          <p className="text-text-smoke">Pick up at {ADDRESS}. We close at 9 PM every day. Check our <a href="/location" className="text-white underline">weekly hours and directions</a> for opening times and the route to Lavash.</p>
          <h3 className="font-display text-2xl">Where can I check ingredients or dietary requirements?</h3>
          <p className="text-text-smoke">Browse the <a href="/menu" className="text-white underline">menu descriptions</a> and call <a href="tel:+17344951115" {...analyticsLink('home_dietary_call')} className="text-white underline">(734) 495-1115</a> to discuss ingredients, allergies, or dietary requirements before ordering.</p>
        </div>
      </section>
      <GoogleReviews />
      <VisitUs />


    </main>
  );
}
