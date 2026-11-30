import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "অটো রিপেয়ার শপ ও ওয়ার্কশপ ম্যানেজমেন্ট সফটওয়্যার",
  "seoTitle": "অটো রিপেয়ার শপ ও ওয়ার্কশপ ম্যানেজমেন্ট সফটওয়্যার",
  "description": "সার্ভিস বুকিং, ডিজিটাল গাড়ি পরিদর্শন, এস্টিমেট অনুমোদন আর পার্টস ইনভেন্টরির জন্য অটোমোটিভ ওয়ার্কশপ সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="automotive" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#workshop-workflow">অটোমোটিভ সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="workshop-workflow">
        <div className="wrap">
          <p className="eyebrow"><i /> অটোমোটিভ</p>
          <h2>বুকিং থেকে ডেলিভারি পর্যন্ত একটি রিপেয়ার জব পরিচালনা করুন</h2>
          <dl className="industry-definitions">
            <div><dt>অটো রিপেয়ার শিডিউলিং সফটওয়্যার</dt><dd>ওয়ার্কশপের সক্ষমতা অনুযায়ী কাজ শিডিউল করুন এবং প্রতিটি গাড়ির সার্ভিস হিস্টোরি সংরক্ষণ করুন।</dd></div>
            <div><dt>ডিজিটাল গাড়ি পরিদর্শন</dt><dd>টেকনিশিয়ানরা পরিদর্শনের তথ্য রেকর্ড করবেন এবং এস্টিমেট অনুমোদনের জন্য সরাসরি গ্রাহকের কাছে পাঠাবেন।</dd></div>
            <div><dt>অটোমোটিভ পার্টস ইনভেন্টরি</dt><dd>ওয়ার্ক অর্ডারের জন্য পার্টস রিজার্ভ করুন এবং স্টকের অপেক্ষায় কোনো কাজ আটকে থাকলে স্টাফকে জানান।</dd></div>
          </dl>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>গাড়ির পুরোনো সার্ভিস হিস্টোরি কীভাবে স্থানান্তর করব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>পুরোনো রেকর্ডগুলো একটি নির্ভরযোগ্য গাড়ি শনাক্তকারীর (যেমন যেখানে পাওয়া যায় VIN বা চেসিস নম্বর) সাথে মিলিয়ে নিন। ইমপোর্টের আগে সার্ভিস অ্যাডভাইজারদের সাথে ডুপ্লিকেট ও অসম্পূর্ণ রেকর্ড যাচাই করুন।</p></div>
            </details>
            <details>
              <summary><strong>গ্রাহকরা কি অনলাইনে রিপেয়ার এস্টিমেট অনুমোদন করতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>এস্টিমেটের ভার্সন ও অন্তর্ভুক্ত কাজ দেখান, গ্রাহকের সিদ্ধান্ত রেকর্ড করুন এবং সার্ভিস অ্যাডভাইজারকে জানান। প্রস্তাবিত কাজ বা দাম বদলালে নতুন করে অনুমোদন নিতে হবে।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>ওয়ার্কশপে চালুর প্রস্তুতি নিন</h2></div>
          <div className="industry-rollout">
            <p>সার্ভিস রেকর্ড ও বিদ্যমান সিস্টেমে গাড়ি কীভাবে শনাক্ত হবে তা ঠিক করুন। গাড়ি আসা থেকে ডেলিভারি পর্যন্ত একটি কাজ ধাপে ধাপে দেখুন এবং কোথায় অনুমোদন বা পার্টসের জন্য সবচেয়ে বেশি দেরি হয় তা খুঁজে বের করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
