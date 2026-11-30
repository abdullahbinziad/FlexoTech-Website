import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "রেস্টুরেন্ট অনলাইন অর্ডারিং সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "রেস্টুরেন্ট অনলাইন অর্ডারিং সফটওয়্যার ডেভেলপমেন্ট",
  "description": "এক বা একাধিক শাখার ব্যবসার জন্য রেস্টুরেন্ট অনলাইন অর্ডারিং সফটওয়্যার, কিচেন অর্ডার ম্যানেজমেন্ট আর ফুড ইনভেন্টরি টুল তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="food-beverage" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#restaurant-ordering">ফুড ও বেভারেজ সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="restaurant-ordering">
        <div className="wrap">
          <p className="eyebrow"><i /> ফুড ও বেভারেজ</p>
          <h2>রেস্টুরেন্ট ও খাবারের ব্যবসার জন্য অনলাইন অর্ডারিং</h2>
          <div className="cards industry-solution-cards">
            <article className="card">
              <h3>রেস্টুরেন্ট অর্ডারিং ওয়েবসাইট</h3>
              <p>শাখা অনুযায়ী মেনু প্রকাশ করুন, সাথে অপশন, প্রাপ্যতা আর পিকআপ বা ডেলিভারির সুবিধা।</p>
            </article>
            <article className="card">
              <h3>কিচেন অর্ডার ম্যানেজমেন্ট সফটওয়্যার</h3>
              <p>আসা অর্ডারগুলো সঠিক কিচেনে পাঠান এবং প্রস্তুতির অবস্থা নিয়ে স্টাফকে আপডেট রাখুন।</p>
            </article>
            <article className="card">
              <h3>ফুড ইনভেন্টরি ম্যানেজমেন্ট</h3>
              <p>স্টকের আসা-যাওয়া ট্র্যাক করুন এবং কোন আইটেমে বেশি অপচয় বা ঘন ঘন ঘাটতি হচ্ছে তা দেখুন।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি রেস্টুরেন্ট শাখা দিয়ে শুরু করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি শাখায় পাইলট করুন এবং অর্ডার বিদ্যমান POS সিস্টেমের মাধ্যমে যাবে কি না তা ঠিক করুন। স্টাফ কীভাবে শেষ হয়ে যাওয়া আইটেম আর ব্যস্ত সময়ের পরিবর্তন সামলায় তা পরীক্ষা করুন।</p>
            <p>মেনু থেকে কিচেন হয়ে ডেলিভারি পর্যন্ত একটি টেস্ট অর্ডার চালান। এতে একটি শেষ হয়ে যাওয়া আইটেম আর ব্যস্ত সময়ে অর্ডার পরিবর্তনও রাখুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">আপনার অর্ডারিং প্রজেক্ট নিয়ে আলোচনা করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>আমরা কি আমাদের বিদ্যমান POS সিস্টেম রাখতে পারব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>POS থেকে মেনু, দাম আর অর্ডারের ডেটা পাওয়া যায় কি না দেখুন। প্রতিটি ফিল্ডের মালিক কোন সিস্টেম তা ঠিক করুন এবং শাখাভিত্তিক পরিবর্তন চেকআউটে সঠিকভাবে পৌঁছায় কি না পরীক্ষা করুন।</p></div>
            </details>
            <details>
              <summary><strong>শেষ হয়ে যাওয়া আইটেম কীভাবে সামলাব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>শাখা আর সময় অনুযায়ী প্রাপ্যতা আপডেট করুন। অপশনের প্রাপ্যতা পরীক্ষা করুন, আর গ্রাহক চেকআউট শুরু করার পর কোনো আইটেম শেষ হয়ে গেলে কিচেন কী দেখবে তা ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
