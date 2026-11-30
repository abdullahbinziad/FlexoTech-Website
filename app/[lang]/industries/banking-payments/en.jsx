import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Payment Integration & Reconciliation Software",
  "seoTitle": "Payment Integration & Reconciliation Software",
  "description": "Build payment gateway integrations, transaction monitoring views, and payment reconciliation software for operations teams."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="banking-payments" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#payment-operations">Explore Banking &amp; Payments Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="payment-operations">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Banking &amp; Payments</p>
          <h2>Build a payment flow your operations team can reconcile</h2>
            <ul className="industry-topic-list">
              <li><strong>Payment gateway integration</strong>Present payment status, receipts, and retry options using the provider’s transaction state.</li>
              <li><strong>Payment reconciliation software</strong>Match provider settlements against internal records and isolate unmatched transactions.</li>
              <li><strong>Refund and exception management</strong>Give operations teams a review queue for refunds and payment exceptions.</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>Verify your payment provider integration</h3>
            <p>Confirm provider access and test with sandbox transactions. Define how the team handles duplicate callbacks, delayed settlements, and reversals before going live.</p>
            <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>Payment states worth testing</h2>
          <table className="industry-table">
            <caption>Examples to review during scoping</caption>
            <thead><tr><th scope="col">Scenario</th><th scope="col">Software behavior</th></tr></thead>
            <tbody>
              <tr><th scope="row">Payment is pending</th><td>Display the provider’s status and preserve the original order reference.</td></tr>
              <tr><th scope="row">Settlement differs from the order amount</th><td>Flag the difference for review and retain the settlement record.</td></tr>
              <tr><th scope="row">A refund is issued</th><td>Record its reference and amount against the original transaction.</td></tr>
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
              <summary><strong>How do we prevent duplicate payment updates?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Use the provider’s transaction reference to recognize repeat events, check the latest provider state when updates arrive out of order, and preserve an event trail for support.</p></div>
            </details>
            <details>
              <summary><strong>How should settlement mismatches be handled?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Compare processor reports with internal orders using stable references. Send exceptions such as missing fees, delayed settlements, or partial refunds to a review queue.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
