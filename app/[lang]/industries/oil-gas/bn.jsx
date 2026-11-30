import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "অয়েল ও গ্যাস অ্যাসেট পরিদর্শন ও ফিল্ড রিপোর্টিং সফটওয়্যার",
  "seoTitle": "অয়েল ও গ্যাস অ্যাসেট পরিদর্শন ও ফিল্ড রিপোর্টিং সফটওয়্যার",
  "description": "মাঠ পর্যায়ের পরিদর্শন, যন্ত্রপাতির রেকর্ড, রক্ষণাবেক্ষণের ফলো-আপ আর রিপোর্টিংয়ের জন্য অয়েল ও গ্যাস সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="oil-gas" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#field-inspections">অয়েল ও গ্যাস সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section approach" id="field-inspections">
        <div className="wrap">
          <p className="eyebrow"><i /> ওয়ার্কফ্লো</p>
          <h2>যন্ত্রপাতি থেকে ফলো-আপ পর্যন্ত একটি মাঠ পরিদর্শন ট্র্যাক করুন</h2>
          <ol className="approach-steps">
            <li><span className="count" aria-hidden="true">০১</span><h3>অ্যাসেট পরিদর্শন সফটওয়্যার</h3><p>যন্ত্রপাতি বা সাইটের শনাক্তকারীর সাথে পরিদর্শনের ফলাফল আর প্রমাণ সংরক্ষণ করুন।</p></li>
            <li><span className="count" aria-hidden="true">০২</span><h3>রক্ষণাবেক্ষণ ইস্যু ট্র্যাকিং</h3><p>যন্ত্রপাতির সমস্যা অগ্রাধিকার আর ফলো-আপ স্ট্যাটাসসহ সঠিক রক্ষণাবেক্ষণ টিমের কাছে পাঠান।</p></li>
            <li><span className="count" aria-hidden="true">০৩</span><h3>অয়েল ও গ্যাস ফিল্ড রিপোর্টিং</h3><p>অ্যাসেট, লোকেশন আর রিপোর্টিং পিরিয়ড অনুযায়ী অমীমাংসিত সমস্যা ট্র্যাক করুন।</p></li>
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি পরিদর্শন চেকলিস্ট দিয়ে পাইলট করুন</h2>
            <p>একটি পরিদর্শন চেকলিস্ট দিয়ে শুরু করুন এবং অ্যাসেট কীভাবে ট্যাগ করা হবে তা ঠিক করুন। দুর্বল নেটওয়ার্কের এলাকায় মাঠের টিম কীভাবে তথ্য রেকর্ড করবে এবং সুপারভাইজাররা জমা পড়া রেকর্ড কীভাবে যাচাই করবেন তা নিশ্চিত করুন।</p>
            <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
          <div className="accordion">
            <details>
              <summary><strong>পরিদর্শন কীভাবে যন্ত্রপাতির রেকর্ডের সাথে যুক্ত হয়?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>চেকলিস্ট আর ছবিতে একটি স্থায়ী অ্যাসেট শনাক্তকারী ব্যবহার করুন। ট্যাগ হারিয়ে যাওয়া অ্যাসেট মাঠের টিম কীভাবে চিনবে এবং রেজিস্টার আপডেট কে অনুমোদন করবেন তা ঠিক করুন।</p></div>
            </details>
            <details>
              <summary><strong>পরিদর্শকরা কি অফলাইনে তথ্য জমা দিতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>কোন চেকলিস্ট আর অ্যাসেটের তথ্য ডিভাইসে রাখা যাবে, প্রমাণ কীভাবে সিঙ্ক হবে এবং কোন রেকর্ড এখনও আপলোডের অপেক্ষায় তা সুপারভাইজার কীভাবে দেখবেন, তা ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
