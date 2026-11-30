import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "মিডিয়া ও এন্টারটেইনমেন্ট সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "মিডিয়া ও এন্টারটেইনমেন্ট সফটওয়্যার ডেভেলপমেন্ট",
  "description": "মিডিয়া ও এন্টারটেইনমেন্ট টিমের জন্য ডিজিটাল পাবলিশিং সফটওয়্যার, ভিডিও স্ট্রিমিং প্ল্যাটফর্ম আর সাবস্ক্রিপশন ম্যানেজমেন্ট টুল তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="media-entertainment" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#publishing-platforms">মিডিয়া ও এন্টারটেইনমেন্ট সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="publishing-platforms">
        <div className="wrap">
          <p className="eyebrow"><i /> মিডিয়া ও এন্টারটেইনমেন্ট</p>
          <h2>সম্পাদক, সাবস্ক্রাইবার আর দর্শকদের জন্য পাবলিশিং টুল</h2>
          <table className="industry-table">
            <caption>আপনার দর্শক কনটেন্ট কীভাবে ব্যবহার করেন তার ভিত্তিতে শুরুর জায়গা বেছে নিন।</caption>
            <thead><tr><th scope="col">প্ল্যাটফর্ম</th><th scope="col">প্রথমে যা তৈরি করবেন</th><th scope="col">যা পরীক্ষা করবেন</th></tr></thead>
            <tbody>
              <tr><th scope="row">ডিজিটাল পাবলিশিং CMS</th><td>খসড়া লেখা, সম্পাদকীয় রিভিউ, শিডিউলিং আর আপডেট।</td><td>একজন সম্পাদক মূল URL না হারিয়েই একটি আর্টিকেল আপডেট করতে পারেন।</td></tr>
              <tr><th scope="row">ভিডিও স্ট্রিমিং প্ল্যাটফর্ম</th><td>সিরিজ, এপিসোড, ট্যাগ, সার্চ আর প্লেব্যাক।</td><td>একজন দর্শক অন্য ডিভাইসে গিয়েও এপিসোড খুঁজে পেয়ে আগের জায়গা থেকে দেখতে পারেন।</td></tr>
              <tr><th scope="row">সাবস্ক্রিপশন ম্যানেজমেন্ট সফটওয়্যার</th><td>অ্যাকাউন্ট অ্যাক্সেস, কনটেন্টের অধিকার আর নবায়ন।</td><td>সাবস্ক্রিপশনের মেয়াদ শেষ হলে বা নবায়ন ব্যর্থ হলে অ্যাক্সেস আপডেট হয়।</td></tr>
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
              <summary><strong>আমরা কি বিদ্যমান পাবলিকেশন স্থানান্তর করতে পারব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>আর্টিকেল, লেখক, মিডিয়া আর রিডাইরেক্টের তালিকা তৈরি করুন। পুরো আর্কাইভ সরানোর আগে কিছু প্রতিনিধিত্বমূলক লেখা দিয়ে পাইলট করুন এবং সেগুলোর URL, অ্যাক্সেসের নিয়ম আর সম্পাদকীয় অনুমতি যাচাই করুন।</p></div>
            </details>
            <details>
              <summary><strong>ভিডিও সাবস্ক্রিপশন প্ল্যাটফর্মের জন্য কী পরিকল্পনা করা উচিত?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ভিডিও কোথায় হোস্ট ও কীভাবে ডেলিভার করবেন, কোথায় প্লেব্যাক অনুমোদিত এবং সাবস্ক্রিপশন কীভাবে অ্যাক্সেস দেয় তা ঠিক করুন। সাবস্ক্রিপশন শেষ হলে বা কোনো ভিডিও সরিয়ে নেওয়া হলে কী হয় তা পরীক্ষা করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>আর্কাইভ স্থানান্তরের পরিকল্পনা করুন</h2></div>
          <div className="industry-rollout">
            <p>প্রথম কনটেন্ট ফরম্যাট বেছে নিন এবং স্থানান্তরের আগে বিদ্যমান কনটেন্ট যাচাই করুন। কোন কনটেন্ট সবার জন্য, কোনটি শুধু সাবস্ক্রাইবারদের জন্য, আর কোনটি পরিবেশন স্বত্বের কারণে সীমিত তা চিহ্নিত করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
