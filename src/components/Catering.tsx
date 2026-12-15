import { analyticsLink } from '../analytics/ga4';
import { ADDRESS } from '../business';
import React from 'react';
import OptimizedImage from './OptimizedImage';
import { ArrowRight, Phone, ExternalLink, UtensilsCrossed, Users, Truck, Flame, PartyPopper, Briefcase, GraduationCap, Trophy } from 'lucide-react';

const PHONE_NUMBER = 'tel:+17344951115';
const EZCATER_URL = 'https://www.ezcater.com/catering/lavash-lebanese-cuisine-3';

const categories = [
  {
    icon: UtensilsCrossed,
    title: 'Trays & Platters',
    description: 'Build your spread with hummus, baba ghanouj, fattoush, tabbouli, rice, and sides.',
  },
  {
    icon: Flame,
    title: 'Skewers & Grills',
    description: 'Choose chicken, beef, or mixed shawarma, plus shish tawook, kafta, and kabob skewers.',
  },
  {
    icon: Truck,
    title: 'Wings & Tenders',
    description: 'Whole wings, sweet BBQ boneless chicken wings, and chicken tenders for group orders.',
  },
  {
    icon: Users,
    title: 'Sandwiches & Pies',
    description: 'Chicken shawarma, beef shawarma, falafel sandwiches, and spinach or meat pies for your gathering.',
  },
];

const steps = [
  { number: '01', title: 'Browse the Menu', description: 'Browse our catering menu and current pricing on ezCater.' },
  { number: '02', title: 'Place Your Order', description: 'Place your catering order on ezCater or call (734) 495-1115 to discuss your event.' },
  { number: '03', title: 'We Prep It Fresh', description: 'Everything is made fresh for your event. No shortcuts, no compromises.' },
];

const useCases = [
  { label: 'Office Lunches', icon: Briefcase },
  { label: 'Family Gatherings', icon: Users },
  { label: 'Weddings', icon: PartyPopper },
  { label: 'Graduations', icon: GraduationCap },
  { label: 'Game Day', icon: Trophy },
  { label: 'Corporate Events', icon: Briefcase },
];

export default function Catering() {
  return (
    <main className="w-full">
      {/* Hero */}
      <header className="relative w-full min-h-[480px] md:min-h-[70vh] flex items-center justify-center overflow-hidden border-b border-border-hard">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-background-dark/30 z-10"></div>
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <OptimizedImage src="/new_lavash_tray.png" alt="" loading="eager" fetchPriority="high" sizes="100vw" className="w-full h-full object-cover object-center" />
        </div>
        <div className="relative z-20 container mx-auto px-4 text-center flex flex-col items-center gap-5 md:gap-6 py-12 md:py-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-background-dark/90 border border-brand-green/50 text-green-400 text-xs font-bold uppercase tracking-widest">
            <UtensilsCrossed aria-hidden="true" className="w-3 h-3" />
            Feed the Crew
          </div>
          <h1 className="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-none uppercase text-white text-balance max-w-5xl">
            Lebanese catering{' '}<br className="hidden sm:block" />in Canton, Michigan
          </h1>
          <p className="text-base md:text-lg text-white text-pretty max-w-2xl mt-2">
            Plan an office lunch or family gathering with shared trays, sandwiches and sides. Call Lavash to discuss portions for your group, or browse the catering menu on ezCater.
          </p>
          <div className="mt-3 flex flex-col md:flex-row items-stretch justify-center gap-4 max-w-full">
            <a
              href={EZCATER_URL} {...analyticsLink('catering_primary')}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-red-700 text-white font-display text-lg sm:text-xl lg:text-2xl px-3 sm:px-5 py-4 md:py-5 uppercase tracking-wide transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(217,37,37,0.6)]"
            >
              Order catering on ezCater
              <ExternalLink aria-hidden="true" className="w-5 h-5 shrink-0" />
            </a>
            <a
              href={PHONE_NUMBER} {...analyticsLink('catering_primary_call')}
              className="flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white text-white font-display text-lg sm:text-xl lg:text-2xl px-3 sm:px-5 py-4 md:py-5 uppercase tracking-wide transition-all hover:bg-white/5"
            >
              <span>Call for catering at <span className="whitespace-nowrap">(734) 495-1115</span></span>
              <Phone aria-hidden="true" className="w-5 h-5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* What We Offer */}
      <section className="border-b border-border-hard">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-28">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white leading-none">What We Offer</h2>
            <p className="font-sub text-lg text-text-smoke uppercase tracking-widest mt-4">Something for every event, every appetite</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                className="bg-surface-dark border border-border-hard p-6 md:p-8 hover:border-primary transition-colors group"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 border border-primary/30 text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl uppercase text-white mb-3">{cat.title}</h3>
                <p className="font-body text-sm text-text-smoke leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-border-hard bg-surface-dark">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-28">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white leading-none">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step) => (
              <div key={step.number} className="text-center md:text-left">
                <span className="font-display text-6xl md:text-7xl text-primary/20 leading-none">{step.number}</span>
                <h3 className="font-display text-2xl uppercase text-white mt-2 mb-3">{step.title}</h3>
                <p className="font-body text-text-smoke leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="border-b border-border-hard">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-28">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white leading-none">Perfect For</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {useCases.map((uc) => (
              <div
                key={uc.label}
                className="flex items-center gap-2 px-5 py-3 bg-surface-dark border border-border-hard text-white font-sub text-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
              >
                <uc.icon className="w-4 h-4" />
                {uc.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="catering-questions" className="border-t border-border-hard bg-surface-dark">
        <div className="max-w-4xl mx-auto px-6 py-14 md:px-10 md:py-20 space-y-6">
          <h2 id="catering-questions" className="font-display text-3xl md:text-5xl uppercase text-white">Planning your catering order</h2>
          <h3 className="font-display text-2xl">Is Lavash catering halal?</h3>
          <p className="text-text-smoke">Yes. Lavash Lebanese Cuisine is 100% halal. Our catering menu includes shawarma, trays, skewers, sandwiches, and sides.</p>
          <h3 className="font-display text-2xl">Where can I see catering prices and place an order?</h3>
          <p className="text-text-smoke">Browse our <a href={EZCATER_URL} {...analyticsLink('catering_faq')} className="text-white underline">catering menu and current prices on ezCater</a>. For a custom menu or questions about your event, call <a href={PHONE_NUMBER} {...analyticsLink('catering_faq_call')} className="text-white underline">(734) 495-1115</a>.</p>
          <h3 className="font-display text-2xl">How much food should I order?</h3>
          <p className="text-text-smoke">Portions depend on your menu and group size. Check the item details on ezCater, or call us with your guest count to discuss trays, portions, and options.</p>
          <h3 className="font-display text-2xl">How far ahead should I order? Is there a minimum?</h3>
          <p className="text-text-smoke">Check ezCater for the options available for your event date, or call Lavash to confirm lead time, minimum order, and availability before making plans.</p>
          <h3 className="font-display text-2xl">How do I arrange catering pickup?</h3>
          <p className="text-text-smoke">Call <a href={PHONE_NUMBER} {...analyticsLink('catering_faq_call')} className="text-white underline">(734) 495-1115</a> or order pickup through <a href={EZCATER_URL} {...analyticsLink('catering_faq')} className="text-white underline">ezCater</a>. Pick up your order at <a href="/location" className="text-white underline">{ADDRESS}</a>.</p>
          <h3 className="font-display text-2xl">Do you offer individually packaged catering lunches?</h3>
          <p className="text-text-smoke">No. For an office lunch, <a href={PHONE_NUMBER} {...analyticsLink('catering_faq_call')} className="text-white underline">call us</a> to plan shared trays for your group.</p>
          <h3 className="font-display text-2xl">Can I get catering delivered?</h3>
          <p className="text-text-smoke">Enter your event address and date on <a href={EZCATER_URL} {...analyticsLink('catering_faq')} className="text-white underline">ezCater</a> to check delivery availability.</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden border-b border-border-hard">
        <div className="absolute inset-0 bg-primary/90 z-10"></div>
        <OptimizedImage src="/new_lavash_tray.png" alt="" sizes="100vw" className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply opacity-30" />
        <div className="relative z-20 max-w-[1200px] mx-auto px-4 md:px-8 py-12 md:py-28 text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white leading-none">
            Ready to Feed<br />the Crowd?
          </h2>
          <p className="font-sub text-lg text-white/80 uppercase tracking-widest max-w-xl">
            Order on ezCater or call (734) 495-1115 for custom menus and large event pricing.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={EZCATER_URL} {...analyticsLink('catering_secondary')}
              className="flex items-center gap-3 bg-white text-primary hover:bg-black hover:text-white font-display text-xl md:text-2xl px-6 py-4 md:px-10 md:py-5 uppercase tracking-wider transition-all transform hover:scale-105"
            >
              Order on ezCater
              <ExternalLink className="w-6 h-6" />
            </a>
            <a
              href={PHONE_NUMBER} {...analyticsLink('catering_secondary_call')}
              className="flex items-center gap-3 border-2 border-white/50 hover:border-white text-white font-display text-xl md:text-2xl px-6 py-4 md:px-10 md:py-5 uppercase tracking-wider transition-all hover:bg-white/10"
            >
              Call for Catering
              <Phone className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>


    </main>
  );
}
