import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Fintech App & Digital Finance Platform Development",
  "seoTitle": "Fintech App & Digital Finance Platform Development",
  "description": "Build fintech apps and digital finance platforms with customer onboarding, verification integrations, and clear transaction histories."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="fintech" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#fintech-workflows">Explore Fintech Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="fintech-workflows">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Fintech</p>
          <h2>Plan the customer journey and the support handoff</h2>
            <h3>Digital onboarding software</h3>
            <p>Guide customers through onboarding and show which verification steps are still pending.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
          <div className="industry-feature-stack">
            <article className="card">
              <h3>Fintech transaction dashboards</h3>
              <p>Present a clear transaction history with status, references, and next actions.</p>
            </article>
            <article className="card">
              <h3>Customer support workflows</h3>
              <p>Give support staff a way to investigate account issues without exposing unnecessary data.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>Transaction states to design for</h2>
          <table className="industry-table">
            <caption>Examples to review during scoping</caption>
            <thead><tr><th scope="col">Scenario</th><th scope="col">Software behavior</th></tr></thead>
            <tbody>
              <tr><th scope="row">Pending</th><td>Show what the customer is waiting for and where they can check status.</td></tr>
              <tr><th scope="row">Needs review</th><td>Explain the next step and give support a traceable reference.</td></tr>
              <tr><th scope="row">Reversed</th><td>Show the updated outcome and keep the original transaction visible.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Start with one customer journey</h2></div>
          <div className="industry-rollout">
            <p>Pick one customer journey for the first release. Map the responsibilities of each provider and plan for verification failures, interrupted flows, and support handoffs.</p>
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
              <summary><strong>Can we integrate an identity verification provider?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Review provider coverage, sandbox access, and how verification results return. Design customer steps for retry, manual review, and recovery from an interrupted session.</p></div>
            </details>
            <details>
              <summary><strong>How do we present pending or reversed transactions?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Define statuses from the system of record and pair each one with an explanation and a next step. Keep references available so support can trace a disputed transaction.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
