import { PageHero, pageSeo } from '../../site-page';
import '../travel-hospitality.css';

const title = "Travel & Hospitality Software Development";
const description = "Build travel agency software, online booking websites, and hotel reservation systems for travel and hospitality businesses worldwide.";

export const metadata = pageSeo("Travel Agency Software & Booking Website Development", description, '/industries/travel-hospitality/');

export default function Page() {
  return (
    <>
      <PageHero section="industries" id="travel-hospitality" title={title} summary={description}>
        <div className="travel-actions">
          <a className="button primary" href="/contact/">Discuss Your Booking Project <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#travel-solutions">Explore Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="travel-solutions" aria-labelledby="travel-solutions-title">
        <div className="wrap">
          <p className="eyebrow"><i /> Travel &amp; Hospitality Solutions</p>
          <h2 id="travel-solutions-title">Travel websites, agency software, and booking systems</h2>
          <div className="cards travel-solutions">
            <article className="card">
              <h3>Travel agency software</h3>
              <p>Turn enquiries into quotes and keep trip details organized as travellers request changes.</p>
              <ul>
                <li>Enquiry intake and quote revisions</li>
                <li>Itinerary, voucher, and supplier records</li>
                <li>Payment milestones and follow-up reminders</li>
              </ul>
            </article>
            <article className="card">
              <h3>Travel website development</h3>
              <p>Publish tour packages and destinations on a website your team can update. Give visitors a clear next step from every package page.</p>
              <ul>
                <li>Package pages with prices, itineraries, and inclusions</li>
                <li>Mobile-friendly enquiry forms and WhatsApp links</li>
                <li>A content editor for new packages and seasonal offers</li>
              </ul>
            </article>
            <article className="card">
              <h3>Tour booking software</h3>
              <p>Publish departures with the right capacity and keep guides and operations staff working from the same participant list.</p>
              <ul>
                <li>Fixed departures and private tour enquiries</li>
                <li>Seat limits, booking cutoffs, and waitlists</li>
                <li>Participant manifests and itinerary updates</li>
              </ul>
            </article>
            <article className="card">
              <h3>Hotel booking software</h3>
              <p>Give guests a direct way to reserve rooms and give your front desk a clear view of upcoming stays.</p>
              <ul>
                <li>Room availability by date and occupancy</li>
                <li>Seasonal rates, deposits, and cancellation rules</li>
                <li>Arrival lists, guest requests, and balances due</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted" aria-labelledby="travel-options-title">
        <div className="wrap">
          <p className="eyebrow"><i /> Choose your starting point</p>
          <h2 id="travel-options-title">What kind of travel booking platform do you need?</h2>
          <div className="cards travel-options">
            <article className="card">
              <h3>Start with an enquiry website</h3>
              <p>Publish your packages and collect travel dates, group size, and contact details. Your team checks availability and confirms the quote before collecting payment.</p>
            </article>
            <article className="card">
              <h3>Take reservations online</h3>
              <p>Use a booking engine when visitors should see live availability, choose a room or departure, pay a deposit, and receive confirmation. Decide which system controls inventory before connecting checkout.</p>
            </article>
            <article className="card">
              <h3>Manage bookings after the sale</h3>
              <p>Add an agency or staff dashboard when your team needs to update itineraries, track balances, and handle rescheduling across bookings from your website, phone, and sales partners.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section approach" aria-labelledby="travel-booking-title">
        <div className="wrap">
          <p className="eyebrow"><i /> Booking workflow</p>
          <h2 id="travel-booking-title">From availability to confirmation</h2>
          <ol className="approach-steps">
            <li>
              <span className="count" aria-hidden="true">01</span>
              <h3>Find availability</h3>
              <p>Show rooms or departure seats from the agreed inventory source. Make the price, inclusions, and cancellation terms visible before checkout.</p>
            </li>
            <li>
              <span className="count" aria-hidden="true">02</span>
              <h3>Reserve and pay</h3>
              <p>Hold inventory for a defined period. Confirm payment with the provider before issuing a paid confirmation, and release the hold if checkout expires.</p>
            </li>
            <li>
              <span className="count" aria-hidden="true">03</span>
              <h3>Manage the booking</h3>
              <p>Give guests a confirmation and a way to request changes. Give staff a queue for pending payments, cancellations, and other exceptions.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section tinted" aria-labelledby="travel-first-release-title">
        <div className="wrap detail-layout">
          <div className="reading">
            <p className="eyebrow"><i /> Project scope</p>
            <h2 id="travel-first-release-title">Start with one booking channel</h2>
            <p>Pick one property, one tour series, or one enquiry pipeline for the first release. Walk through a real reservation with the staff who handle it, including what they do when a payment fails or a guest needs to reschedule.</p>
            <ul className="scope-list">
              <li>Define who controls availability and which staff can override it.</li>
              <li>Choose the first market’s language, display currency, and payment methods. Confirm which currencies the provider accepts and how settlements and refunds are handled.</li>
              <li>Test the full booking cycle before connecting additional properties or sales channels.</li>
            </ul>
          </div>
          <aside className="card detail-cta">
            <h3>Related development services</h3>
            <ul>
              <li><a className="text-link" href="/services/web-design-development/">Web Design &amp; Development</a></li>
              <li><a className="text-link" href="/services/mobile-app-development/">Mobile App Development</a></li>
              <li><a className="text-link" href="/services/product-design-development/">Product Design &amp; Development</a></li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="section panel" aria-labelledby="travel-faq-title">
        <div className="wrap two-columns">
          <div>
            <p className="eyebrow"><i /> Frequently asked questions</p>
            <h2 id="travel-faq-title">Planning a travel software project</h2>
          </div>
          <div className="accordion">
            <details>
              <summary><strong>What is the difference between a travel website and travel booking software?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>A travel website presents packages and collects enquiries. Booking software checks live availability, reserves rooms or seats, and tracks payments and confirmations. A travel agency can start with an enquiry website and add online booking as its inventory and payment processes mature.</p></div>
            </details>
            <details>
              <summary><strong>Can we keep our existing hotel management or channel management system?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>We can assess the system during scoping. The key details are API access, which system owns availability and rates, and how to handle failed or delayed updates.</p></div>
            </details>
            <details>
              <summary><strong>Can guests pay online or make a deposit?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>The booking flow can support deposits, full payment, or a request to pay later. The exact methods depend on your merchant account and payment provider. We plan reconciliation, failed payments, and refunds with your team.</p></div>
            </details>
            <details>
              <summary><strong>Can the website support multiple languages and currencies?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>We can scope localized package pages, prices, and confirmations for the markets you serve. For example, a Bangladesh launch might use Bangla and English with BDT pricing. For other markets, decide which currencies visitors can view and which currencies your payment provider can charge.</p></div>
            </details>
            <details>
              <summary><strong>What affects the cost and timeline?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>The starting point is the type of inventory and booking rules you need. The number of properties or departure schedules, payment and inventory integrations, and data migration also affect the estimate.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section cta" aria-labelledby="travel-cta-title">
        <div className="wrap two-columns">
          <div>
            <h2 id="travel-cta-title">Tell us how you take bookings today</h2>
            <p className="travel-cta-copy">Share where reservations come from and which part of the workflow slows your team down.</p>
          </div>
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
