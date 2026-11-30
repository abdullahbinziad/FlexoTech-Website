import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "কাস্টম LMS ও ই-লার্নিং প্ল্যাটফর্ম ডেভেলপমেন্ট",
  "seoTitle": "কাস্টম LMS ও ই-লার্নিং প্ল্যাটফর্ম ডেভেলপমেন্ট",
  "description": "অনলাইন কোর্স পরিচালনা, মূল্যায়ন আর শিক্ষার্থীর অগ্রগতি ট্র্যাকিংয়ের জন্য কাস্টম লার্নিং ম্যানেজমেন্ট সিস্টেম (LMS) তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="education-e-learning" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#learning-platform">শিক্ষা ও ই-লার্নিং সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="learning-platform">
        <div className="wrap">
          <p className="eyebrow"><i /> শিক্ষা ও ই-লার্নিং</p>
          <h2>কোর্সের অভিজ্ঞতাকে কেন্দ্র করে একটি লার্নিং প্ল্যাটফর্ম তৈরি করুন</h2>
          <ol className="learning-journey">
            <li>
              <span className="count">০১ / শিখুন</span>
              <h3>অনলাইন কোর্স প্ল্যাটফর্ম ডেভেলপমেন্ট</h3>
              <p>কোর্স ও ব্যাচ অনুযায়ী লেসন সাজান, যাতে শিক্ষার্থীরা যেখানে থেমেছিলেন সেখান থেকেই আবার শুরু করতে পারেন।</p>
            </li>
            <li>
              <span className="count">০২ / অনুশীলন</span>
              <h3>অ্যাসেসমেন্ট ম্যানেজমেন্ট সফটওয়্যার</h3>
              <p>শিক্ষকদের অ্যাসাইনমেন্ট প্রকাশ, জমা পড়া কাজ মূল্যায়ন আর ফিডব্যাক দেওয়ার টুল দিন।</p>
            </li>
            <li>
              <span className="count">০৩ / অগ্রগতি ট্র্যাক</span>
              <h3>শিক্ষার্থীর অগ্রগতি ড্যাশবোর্ড</h3>
              <p>শিক্ষক ও অ্যাডমিনদের অগ্রগতি আর কোর্স সম্পন্নের রিপোর্ট দেখান।</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>একটি অনলাইন কোর্স দিয়ে পাইলট করুন</h2></div>
          <div className="industry-rollout">
            <p>একটি কোর্স বেছে নিন এবং কোর্স সম্পন্ন বলতে কী বোঝাবে তা ঠিক করুন। লক্ষ্যভুক্ত শিক্ষার্থীদের নিয়ে লেসনের ফরম্যাট, বাংলা ও ইংরেজি কনটেন্টের চাহিদা আর মোবাইল অ্যাক্সেস পরীক্ষা করুন।</p>
            <a className="button outline approach-link" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> তৈরির আগে</p>
          <h2>সাধারণ প্রশ্নোত্তর</h2></div>
          <div className="accordion">
            <details>
              <summary><strong>বিদ্যমান LMS থেকে কি কোর্স সরিয়ে আনা যাবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>কোন লেসন ফরম্যাট, কুইজ, এনরোলমেন্ট রেকর্ড আর কোর্স সম্পন্নের ডেটা এক্সপোর্ট করা যায় তা দেখুন। প্রথমে একটি কোর্স স্থানান্তর করুন এবং শিক্ষকদের দিয়ে লেসন ও অগ্রগতির নিয়ম যাচাই করিয়ে নিন।</p></div>
            </details>
            <details>
              <summary><strong>শিক্ষার্থীরা কি ফোনে প্ল্যাটফর্মটি ব্যবহার করতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ফোনের জন্য লেসন নেভিগেশন, ভিডিও প্লেব্যাক, অ্যাসাইনমেন্ট আর ফিডব্যাক ডিজাইন ও পরীক্ষা করুন। কম ইন্টারনেট স্পিডের শিক্ষার্থীদের জন্য কোন মিডিয়া ফরম্যাট আর ফাইল সাইজ উপযুক্ত তা ঠিক করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
