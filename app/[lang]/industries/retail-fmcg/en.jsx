import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Retail Inventory & Order Management Software",
  "seoTitle": "Retail Inventory & Order Management Software",
  "description": "Build retail inventory management software, e-commerce storefronts, and order fulfillment tools for retail and FMCG businesses."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="retail-fmcg" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#inventory-and-orders">Explore Retail &amp; FMCG Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="inventory-and-orders">
        <div className="wrap">
          <p className="eyebrow"><i /> Retail &amp; FMCG</p>
          <h2>Keep stock and order information in sync</h2>
          <table className="industry-table">
            <caption>Capabilities and what they support</caption>
            <thead><tr><th scope="col">Capability</th><th scope="col">Workflow</th></tr></thead>
            <tbody>
              <tr><th scope="row">Retail inventory management software</th><td>Manage product variants, prices, and stock availability across sales channels.</td></tr>
              <tr><th scope="row">Order fulfillment software</th><td>Route orders to the right location and track picking, dispatch, and returns.</td></tr>
              <tr><th scope="row">Retail stock replenishment tools</th><td>Review stock movement and identify items that need replenishment.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap">
          <p className="eyebrow"><i /> Fulfillment</p>
          <h2>Test the order lifecycle across locations</h2>
          <ol className="approach-steps">
            <li><h3>Reserve</h3><p>Reserve stock against an order and record the location supplying it.</p></li>
            <li><h3>Dispatch</h3><p>Give fulfillment staff the picking list and record substitutions or shortages before shipment.</p></li>
            <li><h3>Return</h3><p>Inspect the item before deciding whether to return it to stock or mark it damaged.</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can the storefront share stock with physical stores?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Map product variants and locations across systems. Agree when a sale reserves stock and test delayed updates, transfers, and canceled orders before enabling shared availability.</p></div>
            </details>
            <details>
              <summary><strong>How should returns affect inventory?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Record whether the item is resellable, damaged, or pending inspection. Update stock only when the return reaches the appropriate stage and keep a record of manual adjustments.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Pilot one category or warehouse</h2></div>
          <div className="industry-rollout">
            <p>Choose one product category or warehouse to pilot. Reconcile opening stock and agree when inventory is reserved, released, or adjusted during returns.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
