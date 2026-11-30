import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Utility Management & Field Service Software",
  "seoTitle": "Utility Management & Field Service Software",
  "description": "Develop utility management software for service requests, field work orders, asset records, and operational reporting."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="energy-utilities" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#field-service-tools">Explore Energy &amp; Utilities Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="field-service-tools">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Energy &amp; Utilities</p>
          <h2>Connect customer requests with field operations</h2>
            <ul className="industry-topic-list">
              <li><strong>Utility service request portal</strong>Collect service requests with location, issue category, and supporting evidence.</li>
              <li><strong>Field service management software</strong>Assign field work and track status by crew, asset, or service area.</li>
              <li><strong>Utility operations reporting</strong>Compile recurring reports from work orders and asset records.</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>Choose the first service area</h3>
            <p>Identify which asset and customer records already exist and who owns them. For field work, define how crews confirm a job is complete and how dispatch handles repeat incidents.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can crews use it with poor connectivity?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Scope which job details must be available offline, which evidence can be stored on a device, and what should happen if dispatch reassigns a job before the device syncs.</p></div>
            </details>
            <details>
              <summary><strong>How can it work with our asset register?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Choose one identifier per asset and define which system can update location, status, and ownership. Test a small set of records before linking work orders across the full register.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
