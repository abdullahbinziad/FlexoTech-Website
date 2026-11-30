import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Construction Site Reporting & Management Software",
  "seoTitle": "Construction Site Reporting & Management Software",
  "description": "Build construction management software for daily site reports, issue tracking, drawing revisions, and approvals."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="construction" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#site-reporting">Explore Construction Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="site-reporting">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Construction</p>
          <h2>Capture what happens on site while it is fresh</h2>
            <h3>Construction daily reporting software</h3>
            <p>Capture daily site reports with photos, work completed, and constraints.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
          <div className="industry-feature-stack">
            <article className="card">
              <h3>Construction issue tracking</h3>
              <p>Assign issues by location or work package and track who needs to respond.</p>
            </article>
            <article className="card">
              <h3>Construction document management</h3>
              <p>Keep drawing revisions and approvals visible to the people working from them.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>What a digital site report can capture</h2>
          <table className="industry-table">
            <caption>Examples to review during scoping</caption>
            <thead><tr><th scope="col">Scenario</th><th scope="col">Software behavior</th></tr></thead>
            <tbody>
              <tr><th scope="row">Progress</th><td>Work package, area, quantity completed, and supporting photos.</td></tr>
              <tr><th scope="row">Blockers</th><td>Issue, owner, required response, and follow-up date.</td></tr>
              <tr><th scope="row">Drawing changes</th><td>Revision number, approval state, and affected location.</td></tr>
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
              <summary><strong>What belongs in a daily site report?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Start with crew, work completed, delays, and supporting photos. Let supervisors use standard fields for comparison and keep notes for exceptions.</p></div>
            </details>
            <details>
              <summary><strong>How can workers identify the current drawing?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Use revision numbers and approval status, keep superseded versions in the history, and make the latest approved drawing easy to identify in the field.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Pilot reporting at one construction site</h2></div>
          <div className="industry-rollout">
            <p>Pilot on one site and decide which report fields supervisors can complete on a phone. Set a clear rule for identifying the current drawing revision before replacing existing processes.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
