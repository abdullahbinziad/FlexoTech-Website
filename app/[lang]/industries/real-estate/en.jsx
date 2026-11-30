import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Real Estate Website & Property Portal Development",
  "seoTitle": "Real Estate Website & Property Portal Development",
  "description": "Build real estate websites and property listing portals with enquiry routing, viewing requests, and listing management."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="real-estate" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#property-platform">Explore Real Estate Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="property-platform">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Real Estate</p>
          <h2>From a property listing to a viewing request</h2>
            <h3>Property listing website development</h3>
            <p>Publish listings with filters by location, price, and property features.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
          <div className="industry-feature-stack">
            <article className="card">
              <h3>Real estate lead management</h3>
              <p>Send enquiries to the right agent and track follow-up or viewing requests.</p>
            </article>
            <article className="card">
              <h3>Property listing management</h3>
              <p>Review stale listings and availability so visitors see current options.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div>
            <p className="eyebrow"><i /> Property operations</p>
          <h2>Plan the listing handoff</h2>
            <dl className="industry-definitions">
              <div><dt>Listing status</dt><dd>Agree who marks a property available, under offer, or withdrawn.</dd></div>
              <div><dt>Agent assignment</dt><dd>Define who receives new leads by location, listing, or agent availability.</dd></div>
            </dl>
          </div>
          <div className="accordion">
            <details>
              <summary><strong>Can agents manage their own listings?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Give agents permission to draft and update assigned listings. Define who approves publication and use review reminders to keep availability and prices current.</p></div>
            </details>
            <details>
              <summary><strong>How can we track where property leads come from?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Record the listing and enquiry channel with each lead, then link viewing requests and follow-ups to that record. Define how to merge duplicate enquiries from the same buyer.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Prepare your listing and lead workflow</h2></div>
          <div className="industry-rollout">
            <p>Decide who can publish, update, or archive a listing. Test how agents record enquiries from the website alongside enquiries received by phone or messaging.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
