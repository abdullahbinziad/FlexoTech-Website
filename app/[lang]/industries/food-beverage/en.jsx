import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Restaurant Online Ordering Software Development",
  "seoTitle": "Restaurant Online Ordering Software Development",
  "description": "Build restaurant online ordering software, kitchen order management, and food inventory tools for single or multi-location businesses."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="food-beverage" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#restaurant-ordering">Explore Food &amp; Beverage Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="restaurant-ordering">
        <div className="wrap">
          <p className="eyebrow"><i /> Food &amp; Beverage</p>
          <h2>Online ordering for restaurants and food businesses</h2>
          <div className="cards industry-solution-cards">
            <article className="card">
              <h3>Restaurant ordering website</h3>
              <p>Publish menus by location with modifiers, availability, and pickup or delivery options.</p>
            </article>
            <article className="card">
              <h3>Kitchen order management software</h3>
              <p>Route incoming orders to the right kitchen and keep staff updated on preparation status.</p>
            </article>
            <article className="card">
              <h3>Food inventory management</h3>
              <p>Track stock movement and review which items drive waste or frequent shortages.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Start with one restaurant location</h2></div>
          <div className="industry-rollout">
            <p>Pilot with one location and decide whether orders flow through an existing point-of-sale system. Test how staff handle sold-out items and peak-hour changes.</p>
            <p>Run a test order from the menu through the kitchen and handover. Include a sold-out item and an order change during a busy period.</p>
            <a className="button outline approach-link" href="/contact/">Discuss Your Ordering Project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can we keep our existing point-of-sale system?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Check whether the POS exposes menu, price, and order data. Define which system owns each field and test whether location-specific changes reach checkout correctly.</p></div>
            </details>
            <details>
              <summary><strong>How should we handle sold-out items?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Update availability by branch and time window. Test modifier availability and what the kitchen should see if an item becomes unavailable after a customer starts checkout.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
