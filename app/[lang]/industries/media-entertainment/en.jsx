import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "en",
  "title": "Media & Entertainment Software Development",
  "seoTitle": "Media & Entertainment Software Development",
  "description": "Build digital publishing software, video streaming platforms, and subscription management tools for media and entertainment teams."
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="media-entertainment" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#publishing-platforms">Explore Media &amp; Entertainment Solutions <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="publishing-platforms">
        <div className="wrap">
          <p className="eyebrow"><i /> Media &amp; Entertainment</p>
          <h2>Publishing tools for editors, subscribers, and viewers</h2>
          <table className="industry-table">
            <caption>Choose a starting point based on how your audience uses your content.</caption>
            <thead><tr><th scope="col">Platform</th><th scope="col">What to build first</th><th scope="col">What to test</th></tr></thead>
            <tbody>
              <tr><th scope="row">Digital publishing CMS</th><td>Drafting, editorial review, scheduling, and updates.</td><td>An editor can update an article without losing its original URL.</td></tr>
              <tr><th scope="row">Video streaming platform</th><td>Series, episodes, tags, search, and playback.</td><td>A viewer can find and resume an episode on a different device.</td></tr>
              <tr><th scope="row">Subscription management software</th><td>Account access, content entitlements, and renewals.</td><td>Access updates when a subscription expires or a renewal fails.</td></tr>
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
              <summary><strong>Can we migrate an existing publication?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Inventory articles, authors, media, and redirects. Pilot a representative set of stories and verify their URLs, access rules, and editorial permissions before moving the full archive.</p></div>
            </details>
            <details>
              <summary><strong>What should we plan for a video subscription platform?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>Decide how you will host and deliver video, where playback is permitted, and how subscriptions grant access. Test what happens when a subscription ends or a video becomes unavailable.</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> First release</p>
          <h2>Plan your archive migration</h2></div>
          <div className="industry-rollout">
            <p>Choose the first content format and audit existing assets before migration. Identify which content is public, subscriber-only, or limited by distribution rights.</p>
            <a className="button outline approach-link" href="/contact/">Prepare a Project Brief <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
