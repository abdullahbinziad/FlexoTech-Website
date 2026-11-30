import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "পেমেন্ট ইন্টিগ্রেশন ও রিকনসিলিয়েশন সফটওয়্যার",
  "seoTitle": "পেমেন্ট ইন্টিগ্রেশন ও রিকনসিলিয়েশন সফটওয়্যার",
  "description": "অপারেশন টিমের জন্য পেমেন্ট গেটওয়ে ইন্টিগ্রেশন, লেনদেন মনিটরিং ভিউ আর পেমেন্ট রিকনসিলিয়েশন সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="banking-payments" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#payment-operations">ব্যাংকিং ও পেমেন্ট সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="payment-operations">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> ব্যাংকিং ও পেমেন্ট</p>
          <h2>এমন পেমেন্ট ফ্লো তৈরি করুন যা আপনার অপারেশন টিম সহজে মিলিয়ে দেখতে পারে</h2>
            <ul className="industry-topic-list">
              <li><strong>পেমেন্ট গেটওয়ে ইন্টিগ্রেশন</strong>প্রোভাইডারের লেনদেনের অবস্থা অনুযায়ী পেমেন্ট স্ট্যাটাস, রসিদ আর পুনরায় চেষ্টার অপশন দেখান।</li>
              <li><strong>পেমেন্ট রিকনসিলিয়েশন সফটওয়্যার</strong>প্রোভাইডারের সেটেলমেন্ট অভ্যন্তরীণ রেকর্ডের সাথে মিলিয়ে দেখুন এবং না-মেলা লেনদেন আলাদা করুন।</li>
              <li><strong>রিফান্ড ও ব্যতিক্রম ব্যবস্থাপনা</strong>রিফান্ড আর পেমেন্ট সংক্রান্ত ব্যতিক্রমের জন্য অপারেশন টিমকে একটি রিভিউ কিউ দিন।</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>পেমেন্ট প্রোভাইডার ইন্টিগ্রেশন যাচাই করুন</h3>
            <p>প্রোভাইডারের অ্যাক্সেস নিশ্চিত করুন এবং স্যান্ডবক্স লেনদেন দিয়ে পরীক্ষা করুন। লাইভে যাওয়ার আগে ডুপ্লিকেট কলব্যাক, দেরিতে সেটেলমেন্ট আর রিভার্সাল টিম কীভাবে সামলাবে তা ঠিক করুন।</p>
            <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2>যে পেমেন্ট অবস্থাগুলো পরীক্ষা করা জরুরি</h2>
          <table className="industry-table">
            <caption>স্কোপ নির্ধারণের সময় পর্যালোচনার জন্য উদাহরণ</caption>
            <thead><tr><th scope="col">পরিস্থিতি</th><th scope="col">সফটওয়্যারের আচরণ</th></tr></thead>
            <tbody>
              <tr><th scope="row">পেমেন্ট পেন্ডিং আছে</th><td>প্রোভাইডারের স্ট্যাটাস দেখান এবং মূল অর্ডারের রেফারেন্স সংরক্ষণ করুন।</td></tr>
              <tr><th scope="row">সেটেলমেন্টের অঙ্ক অর্ডারের অঙ্কের সাথে মিলছে না</th><td>পার্থক্যটি রিভিউয়ের জন্য চিহ্নিত করুন এবং সেটেলমেন্ট রেকর্ড রেখে দিন।</td></tr>
              <tr><th scope="row">রিফান্ড দেওয়া হয়েছে</th><td>মূল লেনদেনের সাথে রিফান্ডের রেফারেন্স ও অঙ্ক রেকর্ড করুন।</td></tr>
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
              <summary><strong>ডুপ্লিকেট পেমেন্ট আপডেট কীভাবে ঠেকাব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>পুনরাবৃত্ত ইভেন্ট চিনতে প্রোভাইডারের লেনদেন রেফারেন্স ব্যবহার করুন, আপডেট এলোমেলো ক্রমে এলে প্রোভাইডারের সর্বশেষ অবস্থা যাচাই করুন এবং সাপোর্টের জন্য ইভেন্টের ইতিহাস রেখে দিন।</p></div>
            </details>
            <details>
              <summary><strong>সেটেলমেন্টের অমিল কীভাবে সামলাতে হবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>স্থায়ী রেফারেন্স ব্যবহার করে প্রসেসরের রিপোর্ট অভ্যন্তরীণ অর্ডারের সাথে মেলান। বাদ পড়া ফি, দেরিতে সেটেলমেন্ট বা আংশিক রিফান্ডের মতো ব্যতিক্রমগুলো রিভিউ কিউতে পাঠান।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
