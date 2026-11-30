import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Logistics Software & Shipment Tracking Development",
  "seoTitle": "Logistics Software & Shipment Tracking Development",
  "description": "Build shipment tracking software, dispatch management tools, and proof of delivery workflows for logistics and shipping companies."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="logistics-shipping" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#shipment-workflow">Explore Logistics &amp; Shipping Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="shipment-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> Workflow</p>
          <h2>From dispatch to proof of delivery</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">01</span><h3>Dispatch management software</h3><p>Assign shipments to drivers or carriers and flag unassigned deliveries before dispatch.</p></li>
            <li><span className="count" aria-hidden="true">02</span><h3>Shipment tracking portal</h3><p>Publish status updates from pickup through delivery with a history of each scan or handoff.</p></li>
            <li><span className="count" aria-hidden="true">03</span><h3>Proof of delivery software</h3><p>Capture proof of delivery and route failed deliveries to an exceptions queue.</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>Shipment tracking exceptions</h2>
          <table className="industry-table">
            <caption>Examples to review during scoping</caption>
            <thead><tr><th scope="col">Scenario</th><th scope="col">Software behavior</th></tr></thead>
            <tbody>
              <tr><th scope="row">Carrier sends a late update</th><td>Keep the original event time and show when tracking last synced.</td></tr>
              <tr><th scope="row">A driver cannot complete delivery</th><td>Capture the reason and put the shipment back in the dispatcher’s review queue.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can customers track shipments from multiple carriers?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>When carriers provide usable APIs or feeds, map their events into a consistent timeline. Keep the carrier’s original status for staff and show customers when tracking was last updated.</p></div>
            </details>
            <details>
              <summary><strong>How should drivers record delivery without connectivity?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>A driver app can queue a timestamp, status, and required evidence locally. Define how records sync later and how staff resolve duplicate or conflicting updates.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Pilot one route or depot</h2></div>
          <div className="industry-rollout">
            <p>Start with one route or delivery hub. Agree on which system owns shipment status and how drivers will record events when connectivity drops.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
