import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "ইউটিলিটি ম্যানেজমেন্ট ও ফিল্ড সার্ভিস সফটওয়্যার",
  "seoTitle": "ইউটিলিটি ম্যানেজমেন্ট ও ফিল্ড সার্ভিস সফটওয়্যার",
  "description": "সার্ভিস রিকোয়েস্ট, ফিল্ড ওয়ার্ক অর্ডার, অ্যাসেট রেকর্ড আর অপারেশনাল রিপোর্টিংয়ের জন্য ইউটিলিটি ম্যানেজমেন্ট সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="energy-utilities" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#field-service-tools">জ্বালানি ও ইউটিলিটি সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="field-service-tools">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> জ্বালানি ও ইউটিলিটি</p>
          <h2>গ্রাহকের অনুরোধকে মাঠের কাজের সাথে যুক্ত করুন</h2>
            <ul className="industry-topic-list">
              <li><strong>ইউটিলিটি সার্ভিস রিকোয়েস্ট পোর্টাল</strong>লোকেশন, সমস্যার ধরন আর সহায়ক প্রমাণসহ সার্ভিস রিকোয়েস্ট সংগ্রহ করুন।</li>
              <li><strong>ফিল্ড সার্ভিস ম্যানেজমেন্ট সফটওয়্যার</strong>মাঠের কাজ বণ্টন করুন এবং টিম, অ্যাসেট বা সার্ভিস এলাকা অনুযায়ী অবস্থা ট্র্যাক করুন।</li>
              <li><strong>ইউটিলিটি অপারেশন রিপোর্টিং</strong>ওয়ার্ক অর্ডার আর অ্যাসেট রেকর্ড থেকে নিয়মিত রিপোর্ট তৈরি করুন।</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>প্রথম সার্ভিস এলাকা বেছে নিন</h3>
            <p>কোন অ্যাসেট ও গ্রাহক রেকর্ড আগে থেকেই আছে এবং সেগুলোর দায়িত্বে কে তা চিহ্নিত করুন। মাঠের কাজের ক্ষেত্রে টিম কীভাবে কাজ সম্পন্ন নিশ্চিত করবে এবং বারবার ঘটা সমস্যা ডিসপ্যাচ কীভাবে সামলাবে তা ঠিক করুন।</p>
            <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>দুর্বল নেটওয়ার্কেও কি টিম এটি ব্যবহার করতে পারবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>কোন কাজের তথ্য অফলাইনে পাওয়া জরুরি, কোন প্রমাণ ডিভাইসে রাখা যাবে এবং ডিভাইস সিঙ্ক হওয়ার আগে ডিসপ্যাচ কাজ পুনর্বণ্টন করলে কী হবে, তা স্কোপে ঠিক করুন।</p></div>
            </details>
            <details>
              <summary><strong>আমাদের অ্যাসেট রেজিস্টারের সাথে এটি কীভাবে কাজ করবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>প্রতিটি অ্যাসেটের জন্য একটি শনাক্তকারী বেছে নিন এবং কোন সিস্টেম লোকেশন, অবস্থা আর মালিকানা আপডেট করতে পারবে তা ঠিক করুন। পুরো রেজিস্টারে ওয়ার্ক অর্ডার যুক্ত করার আগে অল্প কিছু রেকর্ড দিয়ে পরীক্ষা করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
