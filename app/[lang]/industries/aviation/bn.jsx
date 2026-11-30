import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "এভিয়েশন গ্রাউন্ড অপারেশন সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "এভিয়েশন গ্রাউন্ড অপারেশন সফটওয়্যার ডেভেলপমেন্ট",
  "description": "গ্রাউন্ড হ্যান্ডলিং সমন্বয়, টার্নঅ্যারাউন্ড চেকলিস্ট আর শিফট হ্যান্ডওভারের জন্য এভিয়েশন অপারেশন সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="aviation" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#ground-operations">এভিয়েশন সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="ground-operations">
        <div className="wrap">
          <p className="eyebrow"><i /> এভিয়েশন</p>
          <h2>গ্রাউন্ড টিমকে টার্নঅ্যারাউন্ডের পরিষ্কার চিত্র দিন</h2>
          <dl className="industry-definitions">
            <div><dt>গ্রাউন্ড হ্যান্ডলিং সফটওয়্যার</dt><dd>গ্রাউন্ড সার্ভিসের কাজ বণ্টন করুন এবং ডিসপ্যাচ স্টাফের কাছে কাজগুলোর পারস্পরিক নির্ভরতা দৃশ্যমান রাখুন।</dd></div>
            <div><dt>এয়ারক্রাফট টার্নঅ্যারাউন্ড চেকলিস্ট</dt><dd>প্রতিটি সার্ভিস জবের চেকলিস্ট সম্পন্ন হওয়া, ব্যতিক্রম আর পরবর্তী করণীয় রেকর্ড করুন।</dd></div>
            <div><dt>এভিয়েশন শিফট হ্যান্ডওভার টুল</dt><dd>শিফট লিডদের বাকি থাকা হ্যান্ডওভার আর অমীমাংসিত কাজের একটি সম্মিলিত ভিউ দিন।</dd></div>
          </dl>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি গ্রাউন্ড সাপোর্ট ওয়ার্কফ্লো দিয়ে শুরু করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি সাপোর্ট ওয়ার্কফ্লো বেছে নিন এবং কোন সিস্টেমগুলো মূল তথ্যের উৎস থাকবে তা নিশ্চিত করুন। প্রতিদিনের কাজে দেরি, কাজ পুনর্বণ্টন আর অসম্পূর্ণ হ্যান্ডওভার কীভাবে রেকর্ড হয় তা পর্যালোচনা করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
