import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Aviation Ground Operations Software Development",
  "seoTitle": "Aviation Ground Operations Software Development",
  "description": "Develop aviation operations software for ground handling coordination, turnaround checklists, and shift handovers."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="aviation" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#ground-operations">Explore Aviation Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="ground-operations">
        <div className="wrap">
          <p className="eyebrow"><i /> Aviation</p>
          <h2>Give ground teams a clear view of the turnaround</h2>
          <dl className="industry-definitions">
            <div><dt>Ground handling software</dt><dd>Assign ground service tasks and make dependencies visible to dispatch staff.</dd></div>
            <div><dt>Aircraft turnaround checklists</dt><dd>Record checklist completion, exceptions, and follow-up actions for each service job.</dd></div>
            <div><dt>Aviation shift handover tools</dt><dd>Give shift leads a shared view of pending handovers and unresolved tasks.</dd></div>
          </dl>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Start with a ground support workflow</h2></div>
          <div className="industry-rollout">
            <p>Choose a support workflow and confirm which systems remain authoritative. Review how delays, reassignment, and incomplete handovers are recorded in day-to-day operations.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
