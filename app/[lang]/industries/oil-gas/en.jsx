import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Oil & Gas Asset Inspection & Field Reporting Software",
  "seoTitle": "Oil & Gas Asset Inspection & Field Reporting Software",
  "description": "Develop oil and gas software for field inspections, equipment records, maintenance follow-up, and reporting."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="oil-gas" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#field-inspections">Explore Oil &amp; Gas Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="field-inspections">
        <div className="wrap">
          <p className="eyebrow"><i /> Workflow</p>
          <h2>Trace a field inspection from equipment to follow-up</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">01</span><h3>Asset inspection software</h3><p>Capture inspection results and evidence against equipment or site identifiers.</p></li>
            <li><span className="count" aria-hidden="true">02</span><h3>Maintenance issue tracking</h3><p>Route equipment findings to the right maintenance team with priority and follow-up status.</p></li>
            <li><span className="count" aria-hidden="true">03</span><h3>Oil and gas field reporting</h3><p>Track unresolved findings by asset, location, and reporting period.</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> First release</p>
          <h2>Pilot an inspection checklist</h2>
            <p>Start with one inspection checklist and agree on how assets are tagged. Confirm how field teams record findings in low-connectivity areas and how supervisors verify submitted records.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
          <div className="accordion">
            <details>
              <summary><strong>How do inspections connect to equipment records?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Use a stable asset identifier on checklists and photos. Decide how field teams identify an asset with a missing tag and who approves updates to the register.</p></div>
            </details>
            <details>
              <summary><strong>Can inspectors file findings offline?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Define which checklists and asset details can be cached, how evidence syncs, and how a supervisor sees which records are still awaiting upload.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
