import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Financial Reporting & Expense Approval Software",
  "seoTitle": "Financial Reporting & Expense Approval Software",
  "description": "Build financial reporting software, expense approval workflows, and finance dashboards that work with existing accounting systems."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="finance" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#reporting-and-approvals">Explore Finance Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="reporting-and-approvals">
        <div className="wrap">
          <p className="eyebrow"><i /> Finance</p>
          <h2>Financial reporting and approval workflows</h2>
          <table className="industry-table">
            <caption>Capabilities and what they support</caption>
            <thead><tr><th scope="col">Capability</th><th scope="col">Workflow</th></tr></thead>
            <tbody>
              <tr><th scope="row">Expense approval software</th><td>Route spending requests by cost center and approval threshold.</td></tr>
              <tr><th scope="row">Financial reporting dashboards</th><td>Bring reporting data together from existing accounting systems and flag incomplete records.</td></tr>
              <tr><th scope="row">Finance workflow tracking</th><td>Track outstanding approvals and preserve a record of decisions for review.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Validate the first reporting cycle</h2></div>
          <div className="industry-rollout">
            <p>Agree on which system is the source of truth for each report. Validate totals against a closed reporting period before using the dashboards in a live workflow.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can this work alongside our accounting system?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Use your accounting system as the source for posted entries. Agree how to map account codes and cost centers, then compare reports against a closed period before using them.</p></div>
            </details>
            <details>
              <summary><strong>How do approvals work across departments?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Set approvers by department and threshold, define who can act when someone is away, and record decisions with timestamps for later review.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
