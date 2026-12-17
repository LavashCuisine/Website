import { renderToString } from 'react-dom/server';
import App from './App';
import { GOOGLE_MAPS_URL, INSTAGRAM_URL } from './business';
import { SCHEDULE } from './hooks/useStoreHours';
import { categories } from './components/Menu';
import { LEGAL_DRAFT } from './legal';

export const pages = [
  { path: '/', title: 'Halal Lebanese Restaurant in Canton, MI | Lavash', description: 'Visit Lavash Lebanese Cuisine at 46042 Michigan Ave in Canton, MI for halal chicken shawarma and falafel. Check pickup and delivery options on Toast.' },
  { path: '/menu', title: 'Halal Shawarma & Falafel in Canton, MI | Lavash Menu', description: 'Explore chicken shawarma wraps, bowls and falafel at Lavash Lebanese Cuisine in Canton, MI. Check prices, order pickup or see delivery options on Toast.' },
  { path: '/catering', title: 'Halal Lebanese Catering in Canton, MI | Lavash', description: 'Share Lebanese trays at an office lunch or family gathering in Canton, MI. Call (734) 495-1115 to plan portions or check pickup and delivery on ezCater.' },
  { path: '/location', title: 'Location & Hours | Lavash Lebanese Cuisine | Canton, MI', description: 'Find Lavash Lebanese Cuisine at 46042 Michigan Ave in Canton, MI. Get directions, check hours and plan pickup for a restaurant or catering order.' },
  { path: '/privacy', title: 'Privacy Policy | Lavash Lebanese Cuisine', description: 'How Lavash Lebanese Cuisine handles website information, ordering services, maps, and privacy questions.', noindex: LEGAL_DRAFT },
  { path: '/terms', title: 'Website Terms | Lavash Lebanese Cuisine', description: 'Information about using the Lavash Lebanese Cuisine website, external ordering, menu information, and contacting the restaurant.', noindex: LEGAL_DRAFT },
  { path: '/404', title: 'Page Not Found | Lavash Lebanese Cuisine', description: 'Return to Lavash Lebanese Cuisine to browse our menu, catering, location, and hours.', noindex: true },
];
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const time = (hour: number) => `${Math.floor(hour).toString().padStart(2, '0')}:${hour % 1 ? '30' : '00'}`;
export const restaurantData = {
  '@type': 'Restaurant', '@id': 'https://lavashmi.com/#restaurant', name: 'Lavash Lebanese Cuisine',
  url: 'https://lavashmi.com/', telephone: '+1-734-495-1115',
  description: '100% halal Lebanese restaurant in Canton, Michigan serving shawarma, bowls, falafel, and catering.',
  image: ['https://lavashmi.com/new_lavash_tray.png', 'https://lavashmi.com/chicken-shawarma-bowl.png'],
  address: { '@type': 'PostalAddress', streetAddress: '46042 Michigan Ave', addressLocality: 'Canton', addressRegion: 'MI', postalCode: '48188', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: 42.2715048, longitude: -83.4910604 },
  servesCuisine: ['Lebanese', 'Mediterranean'], hasMenu: 'https://lavashmi.com/menu', hasMap: GOOGLE_MAPS_URL,
  sameAs: [INSTAGRAM_URL, GOOGLE_MAPS_URL],
  openingHoursSpecification: Object.entries(SCHEDULE).filter(([, hours]) => hours !== null).map(([day, hours]) => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${days[Number(day)]}`,
    opens: time(hours!.open), closes: time(hours!.close),
  })),
};
export const menuData = {
  '@type': 'Menu', '@id': 'https://lavashmi.com/menu#menu', name: 'Lavash Lebanese Cuisine Menu',
  url: 'https://lavashmi.com/menu',
  hasMenuSection: categories.map(category => ({
    '@type': 'MenuSection', name: category.label, url: `https://lavashmi.com/menu#${category.id}`,
    hasMenuItem: category.items.map(item => ({
      '@type': 'MenuItem', name: item.name, description: item.desc,
      ...(item.img ? { image: `https://lavashmi.com${item.img}` } : {}),
    })),
  })),
};
export const render = (path: string) => renderToString(<App path={path} />);
