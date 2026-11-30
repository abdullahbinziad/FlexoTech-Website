import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "ফিনটেক অ্যাপ ও ডিজিটাল ফিন্যান্স প্ল্যাটফর্ম ডেভেলপমেন্ট",
  "seoTitle": "ফিনটেক অ্যাপ ও ডিজিটাল ফিন্যান্স প্ল্যাটফর্ম ডেভেলপমেন্ট",
  "description": "গ্রাহক অনবোর্ডিং, ভেরিফিকেশন ইন্টিগ্রেশন আর পরিষ্কার লেনদেন হিস্টোরিসহ ফিনটেক অ্যাপ ও ডিজিটাল ফিন্যান্স প্ল্যাটফর্ম তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="fintech" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#fintech-workflows">ফিনটেক সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="fintech-workflows">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> ফিনটেক</p>
          <h2>গ্রাহকের যাত্রা আর সাপোর্টে হস্তান্তরের পরিকল্পনা করুন</h2>
            <h3>ডিজিটাল অনবোর্ডিং সফটওয়্যার</h3>
            <p>গ্রাহকদের ধাপে ধাপে অনবোর্ডিং করান এবং কোন ভেরিফিকেশন ধাপ এখনও বাকি তা দেখান।</p>
            <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
          <div className="industry-feature-stack">
            <article className="card">
              <h3>ফিনটেক লেনদেন ড্যাশবোর্ড</h3>
              <p>স্ট্যাটাস, রেফারেন্স আর পরবর্তী পদক্ষেপসহ পরিষ্কার লেনদেন হিস্টোরি দেখান।</p>
            </article>
            <article className="card">
              <h3>কাস্টমার সাপোর্ট ওয়ার্কফ্লো</h3>
              <p>অপ্রয়োজনীয় তথ্য প্রকাশ না করেই অ্যাকাউন্টের সমস্যা খতিয়ে দেখার সুযোগ দিন সাপোর্ট স্টাফকে।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>যে লেনদেনের অবস্থাগুলোর জন্য ডিজাইন করতে হবে</h2>
          <table className="industry-table">
            <caption>স্কোপ নির্ধারণের সময় পর্যালোচনার জন্য উদাহরণ</caption>
            <thead><tr><th scope="col">পরিস্থিতি</th><th scope="col">সফটওয়্যারের আচরণ</th></tr></thead>
            <tbody>
              <tr><th scope="row">পেন্ডিং</th><td>গ্রাহক কিসের জন্য অপেক্ষা করছেন এবং কোথায় স্ট্যাটাস দেখতে পারবেন তা দেখান।</td></tr>
              <tr><th scope="row">রিভিউ প্রয়োজন</th><td>পরবর্তী ধাপ ব্যাখ্যা করুন এবং সাপোর্টকে একটি ট্রেসযোগ্য রেফারেন্স দিন।</td></tr>
              <tr><th scope="row">রিভার্স হয়েছে</th><td>হালনাগাদ ফলাফল দেখান এবং মূল লেনদেনটিও দৃশ্যমান রাখুন।</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি গ্রাহক যাত্রা দিয়ে শুরু করুন</h2></div>
          <div className="industry-rollout">
            <p>প্রথম রিলিজের জন্য একটি গ্রাহক যাত্রা বেছে নিন। প্রতিটি প্রোভাইডারের দায়িত্ব নির্ধারণ করুন এবং ভেরিফিকেশন ব্যর্থতা, মাঝপথে থেমে যাওয়া প্রক্রিয়া আর সাপোর্টে হস্তান্তরের পরিকল্পনা করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>আমরা কি কোনো আইডেন্টিটি ভেরিফিকেশন প্রোভাইডার যুক্ত করতে পারব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>প্রোভাইডারের কভারেজ, স্যান্ডবক্স অ্যাক্সেস আর ভেরিফিকেশনের ফলাফল কীভাবে ফেরত আসে তা পর্যালোচনা করুন। পুনরায় চেষ্টা, ম্যানুয়াল রিভিউ আর মাঝপথে থেমে যাওয়া সেশন থেকে ফিরে আসার জন্য গ্রাহকের ধাপগুলো ডিজাইন করুন।</p></div>
            </details>
            <details>
              <summary><strong>পেন্ডিং বা রিভার্স হওয়া লেনদেন কীভাবে দেখাব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>মূল রেকর্ডের সিস্টেম থেকে স্ট্যাটাসগুলো নির্ধারণ করুন এবং প্রতিটির সাথে একটি ব্যাখ্যা ও পরবর্তী ধাপ দিন। রেফারেন্স হাতের কাছে রাখুন, যাতে বিতর্কিত লেনদেন সাপোর্ট খুঁজে বের করতে পারে।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
