import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "কনস্ট্রাকশন সাইট রিপোর্টিং ও ম্যানেজমেন্ট সফটওয়্যার",
  "seoTitle": "কনস্ট্রাকশন সাইট রিপোর্টিং ও ম্যানেজমেন্ট সফটওয়্যার",
  "description": "দৈনিক সাইট রিপোর্ট, সমস্যা ট্র্যাকিং, ড্রয়িং রিভিশন আর অনুমোদনের জন্য কনস্ট্রাকশন ম্যানেজমেন্ট সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="construction" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#site-reporting">কনস্ট্রাকশন সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="site-reporting">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> কনস্ট্রাকশন</p>
          <h2>সাইটে যা ঘটছে তা তাৎক্ষণিকভাবে রেকর্ড করুন</h2>
            <h3>কনস্ট্রাকশন দৈনিক রিপোর্টিং সফটওয়্যার</h3>
            <p>ছবি, সম্পন্ন কাজ আর প্রতিবন্ধকতাসহ দৈনিক সাইট রিপোর্ট সংগ্রহ করুন।</p>
            <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
          <div className="industry-feature-stack">
            <article className="card">
              <h3>কনস্ট্রাকশন ইস্যু ট্র্যাকিং</h3>
              <p>লোকেশন বা ওয়ার্ক প্যাকেজ অনুযায়ী সমস্যা বণ্টন করুন এবং কার উত্তর দেওয়া বাকি তা ট্র্যাক করুন।</p>
            </article>
            <article className="card">
              <h3>কনস্ট্রাকশন ডকুমেন্ট ম্যানেজমেন্ট</h3>
              <p>যারা ড্রয়িং দেখে কাজ করেন, তাদের কাছে ড্রয়িং রিভিশন আর অনুমোদন সবসময় দৃশ্যমান রাখুন।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>একটি ডিজিটাল সাইট রিপোর্টে যা রাখা যায়</h2>
          <table className="industry-table">
            <caption>স্কোপ নির্ধারণের সময় পর্যালোচনার জন্য উদাহরণ</caption>
            <thead><tr><th scope="col">পরিস্থিতি</th><th scope="col">সফটওয়্যারের আচরণ</th></tr></thead>
            <tbody>
              <tr><th scope="row">অগ্রগতি</th><td>ওয়ার্ক প্যাকেজ, এলাকা, সম্পন্ন কাজের পরিমাণ আর সহায়ক ছবি।</td></tr>
              <tr><th scope="row">প্রতিবন্ধকতা</th><td>সমস্যা, দায়িত্বপ্রাপ্ত ব্যক্তি, প্রয়োজনীয় পদক্ষেপ আর ফলো-আপের তারিখ।</td></tr>
              <tr><th scope="row">ড্রয়িং পরিবর্তন</th><td>রিভিশন নম্বর, অনুমোদনের অবস্থা আর প্রভাবিত লোকেশন।</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>দৈনিক সাইট রিপোর্টে কী কী থাকা উচিত?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>শ্রমিক দল, সম্পন্ন কাজ, দেরি আর সহায়ক ছবি দিয়ে শুরু করুন। তুলনার সুবিধার জন্য সুপারভাইজাররা নির্দিষ্ট ফিল্ড ব্যবহার করবেন, আর ব্যতিক্রমের জন্য আলাদা নোট রাখবেন।</p></div>
            </details>
            <details>
              <summary><strong>কর্মীরা কীভাবে বুঝবেন কোনটি বর্তমান ড্রয়িং?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>রিভিশন নম্বর আর অনুমোদনের অবস্থা ব্যবহার করুন, পুরোনো ভার্সনগুলো হিস্টোরিতে রাখুন এবং সর্বশেষ অনুমোদিত ড্রয়িং যেন মাঠে সহজে চেনা যায় তা নিশ্চিত করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি কনস্ট্রাকশন সাইটে রিপোর্টিং পাইলট করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি সাইটে পাইলট করুন এবং সুপারভাইজাররা ফোন থেকে কোন ফিল্ডগুলো পূরণ করতে পারবেন তা ঠিক করুন। বিদ্যমান প্রক্রিয়া বদলানোর আগে বর্তমান ড্রয়িং রিভিশন চেনার একটি পরিষ্কার নিয়ম ঠিক করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
