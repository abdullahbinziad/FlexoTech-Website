import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Sports Club & Event Registration Software",
  "seoTitle": "Sports Club & Event Registration Software",
  "description": "Build sports club management software for event registration, league scheduling, and member portals."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="sports" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#club-management">Explore Sports Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="club-management">
        <div className="wrap">
          <p className="eyebrow"><i /> Sports</p>
          <h2>Registration, fixtures, and membership in one place</h2>
          <div className="cards industry-solution-cards">
            <article className="card">
              <h3>Sports event registration software</h3>
              <p>Collect athlete or team registrations with eligibility rules and payment status.</p>
            </article>
            <article className="card">
              <h3>League scheduling software</h3>
              <p>Publish fixtures, venue assignments, and schedule changes to participants.</p>
            </article>
            <article className="card">
              <h3>Sports club membership portal</h3>
              <p>Give members access to attendance, renewals, and their upcoming sessions.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> Before you build</p>
          <h2>Frequently asked questions</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>Can one system handle individual and team registration?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Define whether a player, parent, or team manager submits each entry. Capture eligibility and roster rules by division and test how organizers approve late changes.</p></div>
            </details>
            <details>
              <summary><strong>How are fixture changes communicated?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Keep one published schedule and record venue and start-time changes. Decide who gets notified and what to do if a fixture changes after participants have confirmed.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Pilot a season or event</h2></div>
          <div className="industry-rollout">
            <p>Use one season or event as the first rollout. Define registration deadlines, age groups, and how organizers handle fixture changes after schedules are published.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
