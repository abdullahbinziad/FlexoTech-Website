import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Custom LMS & E-Learning Platform Development",
  "seoTitle": "Custom LMS & E-Learning Platform Development",
  "description": "Build a custom learning management system (LMS) for online course delivery, assessments, and learner progress tracking."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="education-e-learning" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#learning-platform">Explore Education &amp; E-Learning Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="learning-platform">
        <div className="wrap">
          <p className="eyebrow"><i /> Education &amp; E-Learning</p>
          <h2>Build a learning platform around the course experience</h2>
          <ol className="learning-journey">
            <li>
              <span className="count">01 / Learn</span>
              <h3>Online course platform development</h3>
              <p>Organize lessons by course and cohort and let learners pick up where they stopped.</p>
            </li>
            <li>
              <span className="count">02 / Practice</span>
              <h3>Assessment management software</h3>
              <p>Give instructors tools to publish assignments, review submissions, and share feedback.</p>
            </li>
            <li>
              <span className="count">03 / Track progress</span>
              <h3>Learner progress dashboards</h3>
              <p>Show progress and completion reports to instructors and administrators.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Pilot one online course</h2></div>
          <div className="industry-rollout">
            <p>Choose one course and define what counts as completion. Test lesson formats, Bangla and English content needs, and mobile access with the intended learners.</p>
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
              <summary><strong>Can we move courses from an existing LMS?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Check which lesson formats, quizzes, enrollment records, and completion data can be exported. Migrate one course first and have instructors verify lessons and progress rules.</p></div>
            </details>
            <details>
              <summary><strong>Can learners use the platform on a phone?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Design and test lesson navigation, playback, assignments, and feedback on phones. Decide which media formats and file sizes work for learners with limited bandwidth.</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
