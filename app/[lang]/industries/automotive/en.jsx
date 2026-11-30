import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Auto Repair Shop & Workshop Management Software",
  "seoTitle": "Auto Repair Shop & Workshop Management Software",
  "description": "Build automotive workshop software for service booking, digital vehicle inspections, estimate approvals, and parts inventory."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="automotive" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#workshop-workflow">Explore Automotive Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="workshop-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> Automotive</p>
          <h2>Manage a repair job from booking to handover</h2>
          <dl className="industry-definitions">
            <div><dt>Auto repair scheduling software</dt><dd>Schedule jobs against workshop capacity and capture the service history for each vehicle.</dd></div>
            <div><dt>Digital vehicle inspections</dt><dd>Let technicians record inspections and route estimates to customers for approval.</dd></div>
            <div><dt>Automotive parts inventory</dt><dd>Reserve parts against work orders and alert staff when a job is waiting on stock.</dd></div>
          </dl>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>How can we migrate vehicle service history?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Map old records to a reliable vehicle identifier such as VIN where available. Review duplicates and incomplete records with service advisers before importing them.</p></div>
            </details>
            <details>
              <summary><strong>Can customers approve repair estimates online?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Show the estimate version and the work included, record the customer’s decision, and alert the service adviser. Require a new approval if the proposed work or price changes.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Prepare your workshop rollout</h2></div>
          <div className="industry-rollout">
            <p>Choose how vehicles will be identified across service records and existing systems. Walk through a job from arrival to handover and identify where approvals or parts most often delay it.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
