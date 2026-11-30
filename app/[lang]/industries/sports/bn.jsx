import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "স্পোর্টস ক্লাব ও ইভেন্ট রেজিস্ট্রেশন সফটওয়্যার",
  "seoTitle": "স্পোর্টস ক্লাব ও ইভেন্ট রেজিস্ট্রেশন সফটওয়্যার",
  "description": "ইভেন্ট রেজিস্ট্রেশন, লিগ শিডিউলিং আর মেম্বার পোর্টালের জন্য স্পোর্টস ক্লাব ম্যানেজমেন্ট সফটওয়্যার তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="sports" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#club-management">স্পোর্টস সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="club-management">
        <div className="wrap">
          <p className="eyebrow"><i /> স্পোর্টস</p>
          <h2>রেজিস্ট্রেশন, ফিক্সচার আর মেম্বারশিপ এক জায়গায়</h2>
          <div className="cards industry-solution-cards">
            <article className="card">
              <h3>স্পোর্টস ইভেন্ট রেজিস্ট্রেশন সফটওয়্যার</h3>
              <p>যোগ্যতার নিয়ম আর পেমেন্ট স্ট্যাটাসসহ খেলোয়াড় বা দলের রেজিস্ট্রেশন সংগ্রহ করুন।</p>
            </article>
            <article className="card">
              <h3>লিগ শিডিউলিং সফটওয়্যার</h3>
              <p>অংশগ্রহণকারীদের জন্য ফিক্সচার, ভেন্যু আর শিডিউল পরিবর্তন প্রকাশ করুন।</p>
            </article>
            <article className="card">
              <h3>স্পোর্টস ক্লাব মেম্বারশিপ পোর্টাল</h3>
              <p>সদস্যদের উপস্থিতি, নবায়ন আর আসন্ন সেশনের তথ্য দেখার সুযোগ দিন।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>একটি সিস্টেমেই কি ব্যক্তিগত ও দলগত রেজিস্ট্রেশন সম্ভব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>প্রতিটি এন্ট্রি খেলোয়াড়, অভিভাবক নাকি দলের ম্যানেজার জমা দেবেন তা ঠিক করুন। বিভাগ অনুযায়ী যোগ্যতা ও দলের তালিকার নিয়ম রাখুন এবং আয়োজকরা দেরিতে আসা পরিবর্তন কীভাবে অনুমোদন করেন তা পরীক্ষা করুন।</p></div>
            </details>
            <details>
              <summary><strong>ফিক্সচার পরিবর্তন কীভাবে জানানো হয়?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>একটি প্রকাশিত শিডিউল রাখুন এবং ভেন্যু ও শুরুর সময়ের পরিবর্তন রেকর্ড করুন। কাকে নোটিফিকেশন পাঠানো হবে এবং অংশগ্রহণকারীরা নিশ্চিত করার পর ফিক্সচার বদলালে কী করা হবে তা ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি সিজন বা ইভেন্ট দিয়ে পাইলট করুন</h2></div>
          <div className="industry-rollout">
            <p>প্রথম রোলআউট হিসেবে একটি সিজন বা ইভেন্ট ব্যবহার করুন। রেজিস্ট্রেশনের শেষ তারিখ, বয়সভিত্তিক গ্রুপ আর শিডিউল প্রকাশের পর ফিক্সচার বদলালে আয়োজকরা কী করবেন তা ঠিক করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
