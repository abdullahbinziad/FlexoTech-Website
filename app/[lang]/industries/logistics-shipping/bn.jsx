import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "লজিস্টিকস সফটওয়্যার ও শিপমেন্ট ট্র্যাকিং ডেভেলপমেন্ট",
  "seoTitle": "লজিস্টিকস সফটওয়্যার ও শিপমেন্ট ট্র্যাকিং ডেভেলপমেন্ট",
  "description": "লজিস্টিকস ও শিপিং কোম্পানির জন্য শিপমেন্ট ট্র্যাকিং সফটওয়্যার, ডিসপ্যাচ ম্যানেজমেন্ট টুল আর ডেলিভারির প্রমাণ সংগ্রহের ওয়ার্কফ্লো তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="logistics-shipping" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#shipment-workflow">লজিস্টিকস ও শিপিং সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="shipment-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> ওয়ার্কফ্লো</p>
          <h2>ডিসপ্যাচ থেকে ডেলিভারির প্রমাণ পর্যন্ত</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">০১</span><h3>ডিসপ্যাচ ম্যানেজমেন্ট সফটওয়্যার</h3><p>ড্রাইভার বা ক্যারিয়ারকে শিপমেন্ট বণ্টন করুন এবং ডিসপ্যাচের আগে বণ্টন না হওয়া ডেলিভারি চিহ্নিত করুন।</p></li>
            <li><span className="count" aria-hidden="true">০২</span><h3>শিপমেন্ট ট্র্যাকিং পোর্টাল</h3><p>পিকআপ থেকে ডেলিভারি পর্যন্ত প্রতিটি স্ক্যান বা হস্তান্তরের ইতিহাসসহ স্ট্যাটাস আপডেট প্রকাশ করুন।</p></li>
            <li><span className="count" aria-hidden="true">০৩</span><h3>প্রুফ অব ডেলিভারি সফটওয়্যার</h3><p>ডেলিভারির প্রমাণ সংগ্রহ করুন এবং ব্যর্থ ডেলিভারিগুলো একটি এক্সেপশন কিউতে পাঠান।</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>শিপমেন্ট ট্র্যাকিংয়ের ব্যতিক্রম</h2>
          <table className="industry-table">
            <caption>স্কোপ নির্ধারণের সময় পর্যালোচনার জন্য উদাহরণ</caption>
            <thead><tr><th scope="col">পরিস্থিতি</th><th scope="col">সফটওয়্যারের আচরণ</th></tr></thead>
            <tbody>
              <tr><th scope="row">ক্যারিয়ার দেরিতে আপডেট পাঠিয়েছে</th><td>মূল ইভেন্টের সময় রেখে দিন এবং ট্র্যাকিং শেষ কখন সিঙ্ক হয়েছে তা দেখান।</td></tr>
              <tr><th scope="row">ড্রাইভার ডেলিভারি সম্পন্ন করতে পারছেন না</th><td>কারণটি রেকর্ড করুন এবং শিপমেন্টটি ডিসপ্যাচারের রিভিউ কিউতে ফিরিয়ে দিন।</td></tr>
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
              <summary><strong>গ্রাহকরা কি একাধিক ক্যারিয়ারের শিপমেন্ট ট্র্যাক করতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ক্যারিয়াররা ব্যবহারযোগ্য API বা ফিড দিলে তাদের ইভেন্টগুলো একটি সামঞ্জস্যপূর্ণ টাইমলাইনে সাজান। স্টাফের জন্য ক্যারিয়ারের মূল স্ট্যাটাস রাখুন এবং গ্রাহকদের দেখান ট্র্যাকিং শেষ কখন আপডেট হয়েছে।</p></div>
            </details>
            <details>
              <summary><strong>নেটওয়ার্ক না থাকলে ড্রাইভাররা কীভাবে ডেলিভারি রেকর্ড করবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ড্রাইভার অ্যাপ সময়, স্ট্যাটাস আর প্রয়োজনীয় প্রমাণ ফোনেই জমিয়ে রাখতে পারে। রেকর্ডগুলো পরে কীভাবে সিঙ্ক হবে এবং ডুপ্লিকেট বা সাংঘর্ষিক আপডেট স্টাফ কীভাবে সমাধান করবেন তা ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি রুট বা ডিপো দিয়ে পাইলট করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি রুট বা ডেলিভারি হাব দিয়ে শুরু করুন। শিপমেন্ট স্ট্যাটাসের মালিক কোন সিস্টেম এবং নেটওয়ার্ক চলে গেলে ড্রাইভাররা কীভাবে ইভেন্ট রেকর্ড করবেন তা ঠিক করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
