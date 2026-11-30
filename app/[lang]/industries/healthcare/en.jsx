import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Clinic Appointment Booking Software Development",
  "seoTitle": "Clinic Appointment Booking Software Development",
  "description": "Build clinic appointment booking software, patient scheduling portals, and reception dashboards for healthcare teams."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="healthcare" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#clinic-scheduling">Explore Healthcare Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="clinic-scheduling">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> Healthcare</p>
          <h2>Make appointment booking work for patients and reception</h2>
            <ul className="industry-topic-list">
              <li><strong>Patient appointment scheduling software</strong>Show appointment availability by provider or location and handle rescheduling.</li>
              <li><strong>Clinic reception dashboard</strong>Help reception staff manage check-ins, waitlists, and schedule changes.</li>
              <li><strong>Role-based administrative access</strong>Limit administrative views to the information each staff role needs.</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>Start with one clinic location</h3>
            <p>Start with scheduling at one location. Agree on how cancellations and walk-ins are handled, which details the booking form needs, and who may access those details.</p>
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
              <summary><strong>Can patients reschedule appointments online?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Offer available slots within the clinic’s rules and show confirmation after the schedule is updated. Define which appointment types require staff approval before a change.</p></div>
            </details>
            <details>
              <summary><strong>How do we prevent double booking?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Choose the authoritative schedule for each provider and hold a slot during confirmation. Test simultaneous booking, cancellation, and appointments entered by reception staff.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Start with one clinic location</h2></div>
          <div className="industry-rollout">
            <p>Start with scheduling at one location. Agree on how cancellations and walk-ins are handled, which details the booking form needs, and who may access those details.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
