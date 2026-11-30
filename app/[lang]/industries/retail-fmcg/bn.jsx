import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "রিটেইল ইনভেন্টরি ও অর্ডার ম্যানেজমেন্ট সফটওয়্যার",
  "seoTitle": "রিটেইল ইনভেন্টরি ও অর্ডার ম্যানেজমেন্ট সফটওয়্যার",
  "description": "রিটেইল ও FMCG ব্যবসার জন্য রিটেইল ইনভেন্টরি ম্যানেজমেন্ট সফটওয়্যার, ই-কমার্স স্টোরফ্রন্ট আর অর্ডার ফুলফিলমেন্ট টুল তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="retail-fmcg" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#inventory-and-orders">রিটেইল ও FMCG সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="inventory-and-orders">
        <div className="wrap">
          <p className="eyebrow"><i /> রিটেইল ও FMCG</p>
          <h2>স্টক আর অর্ডারের তথ্য সবসময় মিলিয়ে রাখুন</h2>
          <table className="industry-table">
            <caption>সুবিধাগুলো এবং যে কাজে সহায়তা করে</caption>
            <thead><tr><th scope="col">সুবিধা</th><th scope="col">ওয়ার্কফ্লো</th></tr></thead>
            <tbody>
              <tr><th scope="row">রিটেইল ইনভেন্টরি ম্যানেজমেন্ট সফটওয়্যার</th><td>সব সেলস চ্যানেলে প্রোডাক্ট ভ্যারিয়েন্ট, দাম আর স্টকের প্রাপ্যতা পরিচালনা করুন।</td></tr>
              <tr><th scope="row">অর্ডার ফুলফিলমেন্ট সফটওয়্যার</th><td>অর্ডার সঠিক লোকেশনে পাঠান এবং পিকিং, ডিসপ্যাচ আর রিটার্ন ট্র্যাক করুন।</td></tr>
              <tr><th scope="row">রিটেইল স্টক রিপ্লেনিশমেন্ট টুল</th><td>স্টকের আসা-যাওয়া পর্যালোচনা করুন এবং কোন আইটেম আবার স্টক করা দরকার তা চিহ্নিত করুন।</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap">
          <p className="eyebrow"><i /> ফুলফিলমেন্ট</p>
          <h2>বিভিন্ন লোকেশনে অর্ডারের পুরো চক্র পরীক্ষা করুন</h2>
          <ol className="approach-steps">
            <li><h3>রিজার্ভ</h3><p>অর্ডারের জন্য স্টক রিজার্ভ করুন এবং কোন লোকেশন থেকে সরবরাহ হচ্ছে তা রেকর্ড করুন।</p></li>
            <li><h3>ডিসপ্যাচ</h3><p>ফুলফিলমেন্ট স্টাফকে পিকিং লিস্ট দিন এবং শিপমেন্টের আগে বিকল্প পণ্য বা ঘাটতি রেকর্ড করুন।</p></li>
            <li><h3>রিটার্ন</h3><p>পণ্যটি আবার স্টকে নেওয়া হবে নাকি ক্ষতিগ্রস্ত হিসেবে চিহ্নিত হবে, সিদ্ধান্তের আগে তা পরীক্ষা করুন।</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>অনলাইন স্টোর কি ফিজিক্যাল দোকানের সাথে স্টক শেয়ার করতে পারবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>সব সিস্টেমে প্রোডাক্ট ভ্যারিয়েন্ট আর লোকেশন মিলিয়ে নিন। কখন একটি বিক্রি স্টক রিজার্ভ করবে তা ঠিক করুন, এবং শেয়ার্ড স্টক চালুর আগে দেরিতে আপডেট, স্থানান্তর আর বাতিল অর্ডার পরীক্ষা করুন।</p></div>
            </details>
            <details>
              <summary><strong>রিটার্ন কীভাবে ইনভেন্টরিকে প্রভাবিত করবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>পণ্যটি আবার বিক্রয়যোগ্য, ক্ষতিগ্রস্ত নাকি পরিদর্শনের অপেক্ষায় তা রেকর্ড করুন। রিটার্ন যথাযথ ধাপে পৌঁছালেই কেবল স্টক আপডেট করুন এবং ম্যানুয়াল সমন্বয়ের রেকর্ড রাখুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি ক্যাটাগরি বা ওয়্যারহাউস দিয়ে পাইলট করুন</h2></div>
          <div className="industry-rollout">
            <p>পাইলটের জন্য একটি প্রোডাক্ট ক্যাটাগরি বা ওয়্যারহাউস বেছে নিন। শুরুর স্টক মিলিয়ে নিন এবং রিটার্নের সময় ইনভেন্টরি কখন রিজার্ভ, রিলিজ বা সমন্বয় হবে তা ঠিক করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
