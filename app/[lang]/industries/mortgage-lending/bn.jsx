import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "লোন অরিজিনেশন ও মর্টগেজ সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "লোন অরিজিনেশন ও মর্টগেজ সফটওয়্যার ডেভেলপমেন্ট",
  "description": "মর্টগেজ আবেদন, ঋণগ্রহীতার ডকুমেন্ট সংগ্রহ, রিভিউ কিউ আর আবেদন ট্র্যাকিংয়ের জন্য লোন অরিজিনেশন সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="mortgage-lending" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#loan-application-workflow">মর্টগেজ ও লেন্ডিং সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="loan-application-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> ওয়ার্কফ্লো</p>
          <h2>একটি ঋণ আবেদন কীভাবে রিভিউয়ের ধাপগুলো পার হয়</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">০১</span><h3>লোন আবেদন পোর্টাল</h3><p>ঋণের ধরন অনুযায়ী আলাদা ডকুমেন্ট চেকলিস্টসহ আবেদন সংগ্রহ করুন।</p></li>
            <li><span className="count" aria-hidden="true">০২</span><h3>মর্টগেজ ডকুমেন্ট ম্যানেজমেন্ট</h3><p>রিভিউয়াররা যেন বাদ পড়া তথ্য চাইতে পারেন এবং সিদ্ধান্ত ও পরিবর্তনের ইতিহাস সংরক্ষিত থাকে।</p></li>
            <li><span className="count" aria-hidden="true">০৩</span><h3>লোন স্ট্যাটাস ট্র্যাকিং</h3><p>আবেদনকারীদের দেখান তাদের আবেদন কোন পর্যায়ে আছে এবং এরপর কী জমা দিতে হবে।</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>পোর্টালটি কি বিদ্যমান লেন্ডিং সিস্টেমের সাথে কাজ করবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>কোন সিস্টেম কোন ধাপ ও ফিল্ডের মালিক তা নির্ধারণ করুন। একটি লোন প্রোডাক্ট দিয়ে হস্তান্তর পাইলট করুন এবং কোনো রেকর্ড স্থানান্তর না হলে রিভিউয়াররা কী দেখবেন তা ঠিক করুন।</p></div>
            </details>
            <details>
              <summary><strong>অসম্পূর্ণ আবেদন কীভাবে সামলাব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>অগ্রগতি সেভ করুন, নির্বাচিত প্রোডাক্টের চেকলিস্ট দেখান এবং বাদ পড়া ডকুমেন্টের অনুরোধগুলো আবেদনের টাইমলাইনে রাখুন। আপনার লেন্ডিং টিমের সাথে ডকুমেন্ট অ্যাক্সেস আর সংরক্ষণের নিয়ম ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>প্রথম লোন প্রোডাক্টের স্কোপ ঠিক করুন</h2></div>
          <div className="industry-rollout">
            <p>ফর্ম তৈরির আগে রিভিউয়ের ধাপ আর অনুমোদনের ক্ষমতা লিখে ফেলুন। সফটওয়্যার কোন রেকর্ড সংগ্রহ করতে পারবে এবং কতদিন রাখবে, তা ঋণদাতার সাথে ঠিক করে নিন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
