import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Loan Origination & Mortgage Software Development",
  "seoTitle": "Loan Origination & Mortgage Software Development",
  "description": "Build loan origination software for mortgage applications, borrower document collection, review queues, and application tracking."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="mortgage-lending" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#loan-application-workflow">Explore Mortgage &amp; Lending Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="loan-application-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> Workflow</p>
          <h2>How a loan application moves through review</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">01</span><h3>Loan application portal</h3><p>Collect applications with document checklists that vary by loan product.</p></li>
            <li><span className="count" aria-hidden="true">02</span><h3>Mortgage document management</h3><p>Let reviewers request missing information and maintain a history of decisions and changes.</p></li>
            <li><span className="count" aria-hidden="true">03</span><h3>Loan status tracking</h3><p>Show applicants where their application stands and what they need to provide next.</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can the portal work with an existing lending system?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Map which system owns each stage and field. Pilot the handoff with one loan product and define what reviewers should see if a record cannot be transferred.</p></div>
            </details>
            <details>
              <summary><strong>How do we handle incomplete applications?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Save progress, show a checklist for the selected product, and keep requests for missing documents in the application timeline. Set document access and retention rules with your lending team.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Scope the first loan product</h2></div>
          <div className="industry-rollout">
            <p>Document the review stages and approval authority before building forms. Agree with the lender on which records the software may collect and how long it should retain them.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
