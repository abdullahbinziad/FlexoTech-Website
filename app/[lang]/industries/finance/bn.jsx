import { PageHero } from '../../../site-page';

export const meta = {
  "lang": "bn",
  "title": "ফিন্যান্সিয়াল রিপোর্টিং ও খরচ অনুমোদন সফটওয়্যার",
  "seoTitle": "ফিন্যান্সিয়াল রিপোর্টিং ও খরচ অনুমোদন সফটওয়্যার",
  "description": "বিদ্যমান অ্যাকাউন্টিং সিস্টেমের সাথে কাজ করে এমন ফিন্যান্সিয়াল রিপোর্টিং সফটওয়্যার, খরচ অনুমোদন ওয়ার্কফ্লো আর ফিন্যান্স ড্যাশবোর্ড তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="finance" title={meta.title} summary={meta.description}>
        <div className="industry-detail-actions">
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#reporting-and-approvals">ফিন্যান্স সমাধান দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="reporting-and-approvals">
        <div className="wrap">
          <p className="eyebrow"><i /> ফিন্যান্স</p>
          <h2>ফিন্যান্সিয়াল রিপোর্টিং ও অনুমোদন ওয়ার্কফ্লো</h2>
          <table className="industry-table">
            <caption>সুবিধাগুলো এবং যে কাজে সহায়তা করে</caption>
            <thead><tr><th scope="col">সুবিধা</th><th scope="col">ওয়ার্কফ্লো</th></tr></thead>
            <tbody>
              <tr><th scope="row">খরচ অনুমোদন সফটওয়্যার</th><td>কস্ট সেন্টার আর অনুমোদনের সীমা অনুযায়ী খরচের অনুরোধ পাঠান।</td></tr>
              <tr><th scope="row">ফিন্যান্সিয়াল রিপোর্টিং ড্যাশবোর্ড</th><td>বিদ্যমান অ্যাকাউন্টিং সিস্টেম থেকে রিপোর্টিং ডেটা একত্র করুন এবং অসম্পূর্ণ রেকর্ড চিহ্নিত করুন।</td></tr>
              <tr><th scope="row">ফিন্যান্স ওয়ার্কফ্লো ট্র্যাকিং</th><td>বাকি থাকা অনুমোদন ট্র্যাক করুন এবং পরে পর্যালোচনার জন্য সিদ্ধান্তের রেকর্ড রাখুন।</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="section approach">
        <div className="wrap two-columns">
          <div><p className="eyebrow"><i /> প্রথম রিলিজ</p>
          <h2>প্রথম রিপোর্টিং সাইকেল যাচাই করুন</h2></div>
          <div className="industry-rollout">
            <p>প্রতিটি রিপোর্টের জন্য কোন সিস্টেম মূল তথ্যের উৎস হবে তা ঠিক করুন। লাইভ কাজে ড্যাশবোর্ড ব্যবহারের আগে একটি বন্ধ হওয়া রিপোর্টিং পিরিয়ডের সাথে মোট অঙ্ক মিলিয়ে নিন।</p>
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
              <summary><strong>এটি কি আমাদের অ্যাকাউন্টিং সিস্টেমের পাশাপাশি কাজ করবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>পোস্ট করা এন্ট্রির উৎস হিসেবে আপনার অ্যাকাউন্টিং সিস্টেমই থাকবে। অ্যাকাউন্ট কোড আর কস্ট সেন্টার কীভাবে মেলানো হবে তা ঠিক করুন, তারপর ব্যবহারের আগে একটি বন্ধ পিরিয়ডের সাথে রিপোর্ট মিলিয়ে দেখুন।</p></div>
            </details>
            <details>
              <summary><strong>বিভিন্ন বিভাগে অনুমোদন কীভাবে কাজ করে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>বিভাগ ও সীমা অনুযায়ী অনুমোদনকারী ঠিক করুন, কেউ অনুপস্থিত থাকলে কে দায়িত্ব নেবেন তা নির্ধারণ করুন এবং পরে পর্যালোচনার জন্য সময়সহ সিদ্ধান্ত রেকর্ড করুন।</p></div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
