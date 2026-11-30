import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "ক্লিনিক অ্যাপয়েন্টমেন্ট বুকিং সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "ক্লিনিক অ্যাপয়েন্টমেন্ট বুকিং সফটওয়্যার ডেভেলপমেন্ট",
  "description": "স্বাস্থ্যসেবা টিমের জন্য ক্লিনিক অ্যাপয়েন্টমেন্ট বুকিং সফটওয়্যার, রোগীর শিডিউলিং পোর্টাল আর রিসেপশন ড্যাশবোর্ড তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="healthcare" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#clinic-scheduling">স্বাস্থ্যসেবা সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="clinic-scheduling">
        <div className="wrap two-columns">
          <div className="reading">
            <p className="eyebrow"><i /> স্বাস্থ্যসেবা</p>
          <h2>রোগী ও রিসেপশন দুই পক্ষের জন্যই সহজ অ্যাপয়েন্টমেন্ট বুকিং</h2>
            <ul className="industry-topic-list">
              <li><strong>রোগীর অ্যাপয়েন্টমেন্ট শিডিউলিং সফটওয়্যার</strong>ডাক্তার বা শাখা অনুযায়ী খালি অ্যাপয়েন্টমেন্ট দেখান এবং সময় পরিবর্তন সামলান।</li>
              <li><strong>ক্লিনিক রিসেপশন ড্যাশবোর্ড</strong>রিসেপশন স্টাফকে চেক-ইন, অপেক্ষমাণ তালিকা আর শিডিউল পরিবর্তন সামলাতে সাহায্য করুন।</li>
              <li><strong>ভূমিকাভিত্তিক অ্যাডমিন অ্যাক্সেস</strong>প্রতিটি স্টাফের ভূমিকা অনুযায়ী শুধু প্রয়োজনীয় তথ্যই অ্যাডমিন ভিউতে দেখান।</li>
            </ul>
          </div>
          <aside className="card industry-scope">
            <h3>একটি ক্লিনিক শাখা দিয়ে শুরু করুন</h3>
            <p>একটি শাখায় শিডিউলিং দিয়ে শুরু করুন। বাতিল আর সরাসরি আসা রোগী কীভাবে সামলানো হবে, বুকিং ফর্মে কী কী তথ্য লাগবে এবং সেই তথ্য কে দেখতে পারবেন তা ঠিক করুন।</p>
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
              <summary><strong>রোগীরা কি অনলাইনে অ্যাপয়েন্টমেন্টের সময় বদলাতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ক্লিনিকের নিয়মের মধ্যে খালি স্লট দেখান এবং শিডিউল আপডেট হওয়ার পর কনফার্মেশন দিন। কোন ধরনের অ্যাপয়েন্টমেন্ট বদলাতে স্টাফের অনুমোদন লাগবে তা ঠিক করুন।</p></div>
            </details>
            <details>
              <summary><strong>ডাবল বুকিং কীভাবে ঠেকাব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>প্রতিটি ডাক্তারের জন্য একটি মূল শিডিউল ঠিক করুন এবং কনফার্মেশনের সময় স্লটটি ধরে রাখুন। একসাথে বুকিং, বাতিল আর রিসেপশন থেকে দেওয়া অ্যাপয়েন্টমেন্ট পরীক্ষা করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি ক্লিনিক শাখা দিয়ে শুরু করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি শাখায় শিডিউলিং দিয়ে শুরু করুন। বাতিল আর সরাসরি আসা রোগী কীভাবে সামলানো হবে, বুকিং ফর্মে কী কী তথ্য লাগবে এবং সেই তথ্য কে দেখতে পারবেন তা ঠিক করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
