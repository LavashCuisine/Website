import { analyticsLink } from '../analytics/ga4';
import React, { useState, useEffect } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import useStoreHours from '../hooks/useStoreHours';
import OptimizedImage from './OptimizedImage';

interface MenuItem {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  img?: string;
  badge?: string;
  badgeColor?: string;
}

interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

const ORDER_URL = 'https://order.toasttab.com/online/lavash-lebanese-cuisine-46042-michigan-ave';

export const categories: MenuCategory[] = [
  {
    id: 'wraps-sandwiches',
    label: 'Wraps & Sandwiches',
    subtitle: 'Street Style',
    items: [
      {
        id: 'chicken-shawarma-wrap',
        name: 'Lavash Saj Bread Chicken Shawarma',
        desc: 'Juicy marinated chicken carved fresh off the spit, wrapped in house-baked saj bread with pickles and garlic whip.',
        tags: ['Signature'],
        badge: 'Fan Favorite',
        badgeColor: 'bg-primary',
        img: '/saj_bread_chicken_shawarma.png'
      },
      {
        id: 'spicy-chicken-manoushi',
        name: 'Spicy Chicken Manoushi',
        desc: 'Wood-fired Lebanese flatbread topped with spiced chicken, melted cheese, and a kick of chili garlic sauce.',
        tags: ['Spicy'],
        badge: 'Spicy',
        badgeColor: 'bg-black/70 backdrop-blur-sm',
        img: '/spicy-chicken-manoushi.png'
      },
      {
        id: 'caesar-chicken-wrap',
        name: 'Caesar Chicken Wrap',
        desc: 'Grilled chicken, crisp romaine, shaved parmesan, and creamy Caesar dressing rolled in a soft tortilla.',
        tags: [],
        img: '/caesar-chicken-wrap.png'
      }
    ]
  },
  {
    id: 'platters',
    label: 'Bowls',
    subtitle: 'Authentic Plates',
    items: [
      {
        id: 'chicken-shawarma-bowl',
        name: 'Chicken Shawarma Bowl',
        desc: 'Slow-roasted shawarma over turmeric rice with pickled turnips, hummus, and toum garlic sauce.',
        tags: ['GF', 'High Protein'],
        badge: 'Most Popular',
        badgeColor: 'bg-primary',
        img: '/chicken-shawarma-bowl.png'
      },
      {
        id: 'chicken-shawarma-bowl-with-fries',
        name: 'Chicken Shawarma Bowl W/ Fries',
        desc: 'Chicken shawarma served over crispy fries with garlic sauce, pickles, and spicy sauce.',
        tags: [],
        img: '/beirut-loaded-fries.png'
      },
      {
        id: 'shish-tawook-bowl',
        name: 'Shish Tawook Bowl',
        desc: 'Grilled marinated chicken skewered over bright turmeric rice with fresh salad and pickled vegetables.',
        tags: ['Halal', 'High Protein'],
        badge: 'Premium',
        badgeColor: 'bg-brand-green',
        img: '/shish_tawook_bowl.png'
      },
      {
        id: 'falafel-bowl',
        name: 'Falafel Bowl',
        desc: 'Crispy chickpea fritters with fresh herbs, served with tahini sauce and pickled vegetables.',
        tags: ['VG'],
        badge: 'Vegan',
        badgeColor: 'bg-brand-green',
        img: '/og-falafel.png'
      }
    ]
  },
  {
    id: 'starters',
    label: 'Starters',
    subtitle: 'Share the Table',
    items: [
      {
        id: 'hommous',
        name: 'Hommous',
        desc: 'Silky smooth chickpea dip drizzled with extra virgin olive oil, served with warm pita bread.',
        tags: ['VG', 'GF'],
        img: '/hommous.png'
      },
      {
        id: 'fattoush',
        name: 'Fattoush',
        desc: 'Crispy pita chips tossed with fresh greens, tomatoes, radish, and tangy pomegranate vinaigrette.',
        tags: ['VG']
      },
      {
        id: 'grape-leaves',
        name: 'Grape Leaves',
        desc: 'Hand-rolled grape leaves stuffed with herbed rice, slow-cooked in lemon and olive oil.',
        tags: ['VG']
      },
      {
        id: 'wings',
        name: 'Wings',
        desc: 'Crispy golden wings tossed in your choice of our signature Lebanese spice blend or garlic butter.',
        tags: [],
        badge: 'Crowd Pleaser',
        badgeColor: 'bg-primary'
      }
    ]
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'Sweet Finish',
    items: [
      {
        id: 'baklava',
        name: 'Baklava Fingers',
        desc: 'Flaky layers of phyllo pastry rolled and filled with a nut mixture, soaked in rose-scented honey syrup and topped with crushed pistachios.',
        tags: [],
        badge: 'House Made',
        badgeColor: 'bg-brand-yellow text-black',
        img: '/baklava.png'
      }
    ]
  }
];

export default function Menu() {
  const { isOpen, label } = useStoreHours();
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id);

  useEffect(() => {
    const observerOptions = {
      root: document.getElementById('menu-scroll-container'),
      rootMargin: '-10% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveCategory(entry.target.id);
        }
      });
    }, observerOptions);

    categories.forEach((cat) => {
      const element = document.getElementById(cat.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex h-[calc(100dvh-80px)] md:h-[calc(100dvh-96px)] overflow-hidden">
      <aside className="hidden lg:flex flex-col w-64 h-full border-r border-border-hard bg-background-dark overflow-y-auto py-8 pl-10 pr-4 shrink-0">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <p className="text-white font-display text-4xl uppercase leading-none tracking-tight mb-2">The<br />Menu</p>
            <p className="text-text-smoke text-xs uppercase tracking-widest text-brand-yellow">Authentic Lebanese</p>
          </div>

          <nav className="flex flex-col gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className={`group flex items-center justify-between py-3 pl-4 pr-2 rounded-r-lg transition-all ${isActive
                    ? 'border-l-4 border-brand-green bg-gradient-to-r from-brand-green/10 to-transparent'
                    : 'border-l-4 border-transparent hover:border-border-hard hover:bg-white/5'
                    }`}
                >
                  <span className={`font-display text-xl uppercase tracking-wide ${isActive ? 'text-white' : 'text-text-smoke hover:text-white'}`}>{cat.label}</span>
                  <ArrowRight className={`w-4 h-4 transition-all ${isActive
                    ? 'text-brand-green opacity-100 translate-x-0'
                    : 'text-text-smoke opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                    }`} />
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto pt-8 border-t border-border-hard">
          <div className="flex items-center gap-2 text-xs">
            <Clock className={`w-4 h-4 ${isOpen ? 'text-brand-green' : 'text-primary'}`} />
            <span className={isOpen ? 'text-brand-green' : 'text-primary'}>{label}</span>
          </div>
        </div>
      </aside>

      <main id="menu-scroll-container" className="flex-1 min-w-0 p-4 md:p-8 lg:p-12 overflow-y-auto h-full relative">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.02] z-0 select-none">
          <p aria-hidden="true" className="text-[20vw] font-display text-white uppercase leading-none whitespace-nowrap">LAVASH</p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col gap-10 md:gap-16 relative z-10 pb-20">
          <header><h1 className="font-display text-4xl sm:text-5xl uppercase">Halal Lebanese Menu in Canton, MI</h1><p className="text-text-smoke mt-4">Shawarma, bowls, falafel, starters, and desserts from Lavash Lebanese Cuisine. View current prices and availability on Toast.</p></header>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between bg-surface-dark border border-border-hard rounded-lg p-5">
            <p className="text-white font-sub text-lg uppercase tracking-wide">View full menu & order online</p>
            <a
              href={ORDER_URL} {...analyticsLink('menu_hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary hover:bg-red-600 text-white px-6 py-3 rounded-lg font-bold uppercase tracking-wide text-sm transition-colors shrink-0"
            >
              Order Now <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <nav aria-label="Menu categories" className="lg:hidden flex gap-2 overflow-x-auto pb-2 -mt-4">
            {categories.map(cat => <a key={cat.id} href={`#${cat.id}`} className={`shrink-0 min-h-11 flex items-center px-4 rounded-full border text-sm font-bold ${activeCategory === cat.id ? 'border-brand-green text-white bg-brand-green/20' : 'border-border-hard text-text-smoke'}`}>{cat.label}</a>)}
          </nav>

          {categories.map((cat, catIndex) => (
            <React.Fragment key={cat.id}>
              <section id={cat.id} className="scroll-mt-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 justify-between mb-6 md:mb-8 border-b border-border-hard pb-4">
                  <h2 className="text-white font-display text-4xl sm:text-5xl uppercase tracking-tight">{cat.label}</h2>
                  <span className="text-brand-green font-mono text-sm uppercase tracking-wider">{cat.subtitle}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {cat.items.map(item => (
                    <div
                      key={item.id}
                      className="group relative flex flex-col bg-surface-dark border border-border-hard rounded-lg overflow-hidden hover:border-brand-green/50 transition-all duration-300"
                    >
                      {item.img && (
                        <div className="relative aspect-[4/3] overflow-hidden">
                          {item.badge && (
                            <div className={`absolute top-3 left-3 z-10 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${item.badgeColor}`}>
                              {item.badge}
                            </div>
                          )}
                          <OptimizedImage
                            src={item.img}
                            sizes="(min-width: 1280px) 320px, (min-width: 768px) 45vw, 100vw"
                            loading="lazy" decoding="async"
                            alt={item.name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                      )}
                      <div className="p-5 min-w-0 flex flex-col flex-1 gap-3">
                        {!item.img && item.badge && (
                          <span className={`self-start text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        )}
                        <h3 className="text-white font-display text-2xl uppercase leading-none">{item.name}</h3>
                        <p className="text-text-smoke text-sm leading-relaxed line-clamp-2">{item.desc}</p>
                        <div className="mt-auto pt-2 flex justify-between items-center">
                          <div className="flex gap-2">
                            {item.tags.map(tag => (
                              <span key={tag} className="text-xs border border-border-hard text-text-smoke px-1.5 py-0.5 rounded">{tag}</span>
                            ))}
                          </div>
                          <a href={ORDER_URL} {...analyticsLink('menu_item')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#27272A] hover:bg-primary text-white transition-colors group/btn">
                            <ArrowRight className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {catIndex === 1 && (
                <section className="relative w-full rounded-xl overflow-hidden group cursor-pointer border-2 border-transparent hover:border-primary transition-all">
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10"></div>
                  <OptimizedImage src="/new_lavash_tray.png" sizes="(min-width: 1024px) 75vw, 100vw" alt="Lavash Tray" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="relative z-20 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="max-w-xl">
                      <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider mb-3 inline-block">Catering</span>
                      <h2 className="text-white font-display text-4xl md:text-5xl uppercase leading-[0.9] mb-2">Feeding the crew?<br /><span className="text-primary">Get the Lavash Tray.</span></h2>
                      <p className="text-text-smoke text-lg">Call us to plan your catering order and confirm portions, options, and pricing.</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <a href="/catering" className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 px-6 py-3 rounded-lg font-bold uppercase tracking-wide transition-colors">
                        View Catering
                        <ArrowRight className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </section>
              )}
            </React.Fragment>
          ))}

          <div className="flex flex-col items-center gap-4 py-8 border-t border-border-hard">
            <p className="text-text-smoke text-center text-lg">Ready to order? View our full menu with pricing on Toast.</p>
            <a
              href={ORDER_URL} {...analyticsLink('menu_order')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-primary hover:bg-red-600 text-white px-10 py-4 rounded-lg font-display text-2xl uppercase tracking-wide transition-colors"
            >
              View Full Menu & Order <ArrowRight className="w-6 h-6" />
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}
