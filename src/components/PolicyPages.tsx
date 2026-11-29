import type { ReactNode } from 'react';
import { ADDRESS } from '../business';
import { hasAnalyticsNotice } from '../analytics/site-config';
import { LEGAL_DRAFT, LEGAL_REVIEW_DATE } from '../legal';

const linkClass = 'text-white underline underline-offset-4 decoration-brand-green hover:decoration-white break-words';

function PolicySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-28 space-y-4 border-t border-border-hard pt-8"><h2 className="font-display text-2xl md:text-3xl text-white">{title}</h2>{children}</section>;
}

function PolicyLayout({ title, introduction, children }: { title: string; introduction: string; children: ReactNode }) {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
      {LEGAL_DRAFT && <p className="inline-block rounded-lg border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-3 text-sm text-white mb-8">Draft for review. Not yet in effect.</p>}
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase">{title}</h1>
      <p className="text-text-smoke text-sm mt-4">{LEGAL_DRAFT ? 'Draft reviewed' : 'Effective'}: {LEGAL_REVIEW_DATE}</p>
      <p className="text-white text-lg leading-relaxed mt-8">{introduction}</p>
      <div className="mt-10 space-y-8 text-text-smoke leading-relaxed">{children}</div>
    </main>
  );
}

function ContactDetails() {
  return <address className="not-italic space-y-2"><p className="text-white font-bold">Lavash Lebanese Cuisine</p><p>{ADDRESS}</p><p>Phone: <a href="tel:+17344951115" className={linkClass}>(734) 495-1115</a></p></address>;
}

export function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" introduction="This notice explains how information is handled when you visit lavashmi.com, contact Lavash Lebanese Cuisine, or follow our links to order food or catering.">
      <nav aria-label="Privacy policy sections" className="flex flex-wrap gap-x-6 gap-y-3 text-sm"><a href="#information" className={linkClass}>Information</a><a href="#providers" className={linkClass}>Service providers</a><a href="#choices" className={linkClass}>Your choices</a><a href="#contact" className={linkClass}>Contact us</a></nav>
      <PolicySection id="information" title="1. Information involved">
        <p>Our website provides restaurant information and links to ordering services. It does not have its own customer account, signup form, shopping cart, or payment checkout.</p>
        <p>When you visit, our hosting and security provider, Cloudflare, processes technical information needed to deliver and protect the site. This can include your IP address, requested pages, browser and device information, timestamps, and security events.</p>
        <p>If you call us or place an order through a linked service, we may receive the information needed to respond and fulfill your request, such as your name, contact details, order items, pickup or delivery information, and instructions you choose to provide. Ordering and payment details are entered on the provider’s service, rather than in a payment form on lavashmi.com.</p>
      </PolicySection>
      <PolicySection id="uses" title="2. How information is used">
        <p>Information is used to serve and secure the website, respond to questions, arrange and fulfill orders or catering requests, address order issues, and maintain records needed for legitimate business or legal purposes.</p>
        <p>Placing an order or making a privacy request is not, by itself, an agreement to receive promotional email or text messages from Lavash. Our website does not currently offer an email, SMS, or loyalty signup form.</p>
      </PolicySection>
      <PolicySection id="providers" title="3. Hosting, maps, and linked services">
        <ul className="list-disc pl-6 space-y-4">
          <li><strong className="text-white">Cloudflare:</strong> hosts and protects this website and processes technical request information. See <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className={linkClass}>Cloudflare’s privacy policy</a>.</li>
          <li><strong className="text-white">Google Maps:</strong> the embedded map loads only when you select “Load Google Map.” Loading it connects your browser to Google, which may process information and use cookies or similar technologies under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>Google’s privacy policy</a>. You can leave the map unloaded or open directions separately.</li>
          <li><strong className="text-white">Toast:</strong> our restaurant ordering links take you to Toast. Toast handles information on its service under its <a href="https://pos.toasttab.com/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>privacy statement</a>. Lavash may receive order information to serve you.</li>
          <li><strong className="text-white">ezCater:</strong> catering links take you to ezCater. Its <a href="https://www.ezcater.com/privacy_policy" target="_blank" rel="noopener noreferrer" className={linkClass}>privacy policy</a> explains its collection and use of information. Lavash may receive information needed for your catering order.</li>
          <li><strong className="text-white">Social and other links:</strong> Instagram, TikTok, Google review links, directions links, and other external destinations have their own privacy practices once you visit them.</li>
        </ul>
        <p>The website’s fonts are served from our own hosting. Our Google review excerpts are displayed from content stored with the website, rather than a live review widget.</p>
      </PolicySection>
      <PolicySection id="cookies" title="4. Cookies and tracking">
        {hasAnalyticsNotice ? (
          <>
            <p>If you allow Google Analytics, we use it to understand how visitors find and use lavashmi.com and which links they choose to order food, request catering, or call the restaurant. Clicks measure interest only. The site records the page visited, the referring site when recognized, and fixed labels identifying the type and placement of selected links and the ordering service where applicable. The site strips query strings and fragments from the page and referral information.</p>
            <p>Google may process technical information from your browser and use cookies to recognize browsers and sessions. Our Google Analytics property uses a two-month setting for user-level and event-level data. Standard aggregate reports are outside that setting. See <a href="https://policies.google.com/privacy" className={linkClass}>Google’s Privacy Policy</a> and <a href="https://support.google.com/analytics/answer/7667196" className={linkClass}>Google Analytics data retention</a>.</p>
            <p>Choose Analytics preferences in the footer to allow or decline analytics at any time. The site saves your choice in your browser when storage is available. Declining stops analytics on the page. When your browser saves that choice, it also applies to later visits from that browser. You can remove existing analytics cookies through your browser settings.</p>
          </>
        ) : (
          <p>The website application does not currently set its own cookies or use browser local storage. It has no active Lavash visitor analytics, advertising pixel, or session replay tool. Our hosting provider processes technical requests and security events to operate the site.</p>
        )}
        <p>Hosting or security services may use necessary technologies to operate and protect the site. Google Maps may use its own technologies after you load the map. Linked ordering and social services can use cookies and tracking under their own policies when you visit them.</p>
        <p>You can manage cookies through your browser and choose whether to load the map. Browser “Do Not Track” signals do not change this website’s features or automatically control third-party services you visit.</p>
      </PolicySection>
      <PolicySection id="disclosures" title="5. When information is disclosed">
        <p>Information may be provided to services needed to host and secure the website, process or fulfill orders, arrange delivery, and respond to requests. Information may also be disclosed where required by law, to address fraud or security incidents, or to protect legal rights.</p>
        <p>This website does not use visitor information for Lavash’s own cross-site behavioral advertising. Third-party platforms describe their separate practices in the policies linked above.</p>
      </PolicySection>
      <PolicySection id="retention" title="6. Retention and security">
        <p>We keep customer order records in Toast and ezCater, without a separate customer record system. Retention depends on the information, why it is needed, and applicable legal, tax, accounting, and order-related requirements. Each ordering provider has its own retention practices. You can contact us to ask about records relating to your interaction with Lavash.</p>
        <p>This website uses HTTPS to protect information in transit. Internet services cannot be guaranteed free of security risks. Please do not include passwords or full payment card numbers in a privacy request.</p>
      </PolicySection>
      <PolicySection id="choices" title="7. Questions and privacy requests">
        <p>Depending on where you live and the law that applies, you may have rights to request access to, correction of, or deletion of personal information, or other choices about its use. Contact Lavash using the details below to make a request.</p>
        <p>We may need limited information to verify and locate your records. Some records may need to be retained as permitted or required by law. If a request involves information held through an ordering provider, we will assess our role and coordinate with that provider as appropriate. You can also use its privacy request options.</p>
      </PolicySection>
      <PolicySection id="children" title="8. Children’s information">
        <p>This is a general-audience restaurant website. It does not provide accounts or signup forms for children. If you believe a child has provided personal information to Lavash that should be reviewed or removed, please contact us.</p>
      </PolicySection>
      <PolicySection id="updates" title="9. Changes to this notice">
        <p>We will update this notice when our website features or information practices change and revise the date above. Material changes will be communicated as required by applicable law.</p>
      </PolicySection>
      <PolicySection id="contact" title="10. Contact Lavash">
        <p>The restaurant manager handles privacy requests. For a privacy question or request, call the restaurant and ask for the manager, or write to the restaurant and mark your letter for the manager’s attention.</p>
        <ContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}

export function WebsiteTerms() {
  return (
    <PolicyLayout title="Website Terms" introduction="These terms describe use of the Lavash Lebanese Cuisine information website at lavashmi.com. For an order, review the terms shown by the ordering service or confirm details directly with the restaurant.">
      <PolicySection id="website" title="1. Restaurant information">
        <p>We aim to keep the menu, photos, hours, and other information useful and accurate. Items, availability, and hours may change. Photos are illustrative, and portion presentation may vary. Check current information when ordering, or contact the restaurant with a question.</p>
      </PolicySection>
      <PolicySection id="orders" title="2. Orders, payment, and changes">
        <p>Restaurant ordering links on this website take you to Toast. Catering links take you to ezCater, or you can discuss an order with the restaurant. This website does not accept payment or complete checkout.</p>
        <p>Review the prices, fees, fulfillment options, cancellation or refund conditions, and any other terms shown when placing an order. Contact Lavash promptly about an order issue or requested change. These website terms do not create a separate refund or cancellation policy or replace applicable order terms and consumer rights.</p>
      </PolicySection>
      <PolicySection id="dietary" title="3. Ingredients and dietary questions">
        <p>Menu descriptions do not list every ingredient or preparation detail. Please speak with the restaurant about allergies or dietary requirements before ordering. A halal statement does not mean an item is free from allergens.</p>
      </PolicySection>
      <PolicySection id="use" title="4. Using the website">
        <p>Use the website lawfully. Do not attempt unauthorized access, interfere with its operation, introduce harmful code, or use it to deceive or harm others.</p>
        <p>Please contact Lavash before commercially reusing its branding or original website content. Third-party material remains subject to the rights of its respective owners.</p>
      </PolicySection>
      <PolicySection id="external" title="5. External services and privacy">
        <p>Ordering, delivery, maps, social platforms, and other linked services operate under their own terms and privacy practices. Review their information before using them. Our <a href="/privacy" className={linkClass}>Privacy Policy</a> explains this website’s information practices and how to direct a privacy request to the restaurant manager.</p>
      </PolicySection>
      <PolicySection id="rights" title="6. Your rights and updates">
        <p>Nothing in these terms removes any rights or remedies that applicable law does not allow to be waived. We may update these website terms and revise the date above. Order-specific questions should be addressed using the terms and details applicable to that order.</p>
      </PolicySection>
      <PolicySection id="terms-contact" title="7. Contact">
        <ContactDetails />
      </PolicySection>
    </PolicyLayout>
  );
}
