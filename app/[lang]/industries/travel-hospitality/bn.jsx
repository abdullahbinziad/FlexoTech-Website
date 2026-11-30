import { PageHero } from '../../../site-page';
import '../travel-hospitality.css';

export const meta = {
  "lang": "bn",
  "title": "ট্রাভেল ও হসপিটালিটি সফটওয়্যার ডেভেলপমেন্ট",
  "seoTitle": "ট্রাভেল এজেন্সি সফটওয়্যার ও বুকিং ওয়েবসাইট ডেভেলপমেন্ট",
  "description": "ট্রাভেল ও হসপিটালিটি ব্যবসার জন্য ট্রাভেল এজেন্সি সফটওয়্যার, অনলাইন বুকিং ওয়েবসাইট আর হোটেল রিজার্ভেশন সিস্টেম তৈরি করুন।"
};

export default function Content() {
  return (
    <>
      <PageHero lang={meta.lang} section="industries" id="travel-hospitality" title={meta.title} summary={meta.description}>
        <div className="travel-actions">
          <a className="button primary" href="/bn/contact/">আপনার বুকিং প্রজেক্ট নিয়ে আলোচনা করুন <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#travel-solutions">সমাধানগুলো দেখুন <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <section className="section panel" id="travel-solutions" aria-labelledby="travel-solutions-title">
        <div className="wrap">
          <p className="eyebrow"><i /> ট্রাভেল ও হসপিটালিটি সমাধান</p>
          <h2 id="travel-solutions-title">ট্রাভেল ওয়েবসাইট, এজেন্সি সফটওয়্যার আর বুকিং সিস্টেম</h2>
          <div className="cards travel-solutions">
            <article className="card">
              <h3>ট্রাভেল এজেন্সি সফটওয়্যার</h3>
              <p>এনকোয়ারিকে কোটেশনে রূপান্তর করুন এবং ভ্রমণকারীরা পরিবর্তন চাইলেও ট্রিপের তথ্য গুছিয়ে রাখুন।</p>
              <ul>
                <li>এনকোয়ারি গ্রহণ ও কোটেশন সংশোধন</li>
                <li>ভ্রমণসূচি, ভাউচার আর সাপ্লায়ারের রেকর্ড</li>
                <li>পেমেন্টের কিস্তি আর ফলো-আপ রিমাইন্ডার</li>
              </ul>
            </article>
            <article className="card">
              <h3>ট্রাভেল ওয়েবসাইট ডেভেলপমেন্ট</h3>
              <p>এমন ওয়েবসাইটে ট্যুর প্যাকেজ আর গন্তব্য প্রকাশ করুন যা আপনার টিম নিজেই আপডেট করতে পারে। প্রতিটি প্যাকেজ পেজ থেকে ভিজিটরকে পরিষ্কার পরবর্তী ধাপ দেখান।</p>
              <ul>
                <li>দাম, ভ্রমণসূচি আর অন্তর্ভুক্ত সুবিধাসহ প্যাকেজ পেজ</li>
                <li>মোবাইল-বান্ধব এনকোয়ারি ফর্ম আর WhatsApp লিংক</li>
                <li>নতুন প্যাকেজ আর সিজনাল অফারের জন্য কনটেন্ট এডিটর</li>
              </ul>
            </article>
            <article className="card">
              <h3>ট্যুর বুকিং সফটওয়্যার</h3>
              <p>সঠিক আসনসংখ্যাসহ ডিপার্চার প্রকাশ করুন এবং গাইড ও অপারেশন স্টাফ যেন একই অংশগ্রহণকারী তালিকা থেকে কাজ করেন তা নিশ্চিত করুন।</p>
              <ul>
                <li>নির্ধারিত ডিপার্চার আর প্রাইভেট ট্যুরের এনকোয়ারি</li>
                <li>আসনসীমা, বুকিংয়ের শেষ সময় আর অপেক্ষমাণ তালিকা</li>
                <li>অংশগ্রহণকারীর তালিকা আর ভ্রমণসূচির আপডেট</li>
              </ul>
            </article>
            <article className="card">
              <h3>হোটেল বুকিং সফটওয়্যার</h3>
              <p>অতিথিদের সরাসরি রুম বুক করার সুযোগ দিন এবং আপনার ফ্রন্ট ডেস্ককে আসন্ন অতিথিদের পরিষ্কার চিত্র দিন।</p>
              <ul>
                <li>তারিখ ও অতিথিসংখ্যা অনুযায়ী রুমের প্রাপ্যতা</li>
                <li>সিজনাল রেট, অগ্রিম পেমেন্ট আর বাতিলের নিয়ম</li>
                <li>আগমনের তালিকা, অতিথির অনুরোধ আর বকেয়া</li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="section tinted" aria-labelledby="travel-options-title">
        <div className="wrap">
          <p className="eyebrow"><i /> শুরুর জায়গা বেছে নিন</p>
          <h2 id="travel-options-title">আপনার কোন ধরনের ট্রাভেল বুকিং প্ল্যাটফর্ম দরকার?</h2>
          <div className="cards travel-options">
            <article className="card">
              <h3>একটি এনকোয়ারি ওয়েবসাইট দিয়ে শুরু করুন</h3>
              <p>আপনার প্যাকেজগুলো প্রকাশ করুন এবং ভ্রমণের তারিখ, দলের সদস্যসংখ্যা আর যোগাযোগের তথ্য সংগ্রহ করুন। পেমেন্ট নেওয়ার আগে আপনার টিম প্রাপ্যতা যাচাই করে কোটেশন নিশ্চিত করবে।</p>
            </article>
            <article className="card">
              <h3>অনলাইনে রিজার্ভেশন নিন</h3>
              <p>ভিজিটররা যখন লাইভ প্রাপ্যতা দেখে রুম বা ডিপার্চার বেছে নেবেন, অগ্রিম পেমেন্ট করবেন আর কনফার্মেশন পাবেন, তখন একটি বুকিং ইঞ্জিন ব্যবহার করুন। চেকআউট যুক্ত করার আগে কোন সিস্টেম ইনভেন্টরি নিয়ন্ত্রণ করবে তা ঠিক করুন।</p>
            </article>
            <article className="card">
              <h3>বিক্রির পর বুকিং পরিচালনা করুন</h3>
              <p>ওয়েবসাইট, ফোন আর সেলস পার্টনারদের কাছ থেকে আসা বুকিংয়ে যখন আপনার টিমকে ভ্রমণসূচি আপডেট, বকেয়া ট্র্যাক আর সময় পরিবর্তন সামলাতে হয়, তখন একটি এজেন্সি বা স্টাফ ড্যাশবোর্ড যোগ করুন।</p>
            </article>
          </div>
        </div>
      </section>
      <section className="section approach" aria-labelledby="travel-booking-title">
        <div className="wrap">
          <p className="eyebrow"><i /> বুকিং ওয়ার্কফ্লো</p>
          <h2 id="travel-booking-title">প্রাপ্যতা থেকে কনফার্মেশন পর্যন্ত</h2>
          <ol className="approach-steps">
            <li>
              <span className="count" aria-hidden="true">০১</span>
              <h3>প্রাপ্যতা খুঁজুন</h3>
              <p>নির্ধারিত ইনভেন্টরি উৎস থেকে রুম বা ডিপার্চারের আসন দেখান। চেকআউটের আগেই দাম, অন্তর্ভুক্ত সুবিধা আর বাতিলের শর্ত পরিষ্কারভাবে দেখান।</p>
            </li>
            <li>
              <span className="count" aria-hidden="true">০২</span>
              <h3>রিজার্ভ ও পেমেন্ট</h3>
              <p>নির্দিষ্ট সময়ের জন্য ইনভেন্টরি ধরে রাখুন। পেইড কনফার্মেশন দেওয়ার আগে প্রোভাইডারের কাছ থেকে পেমেন্ট নিশ্চিত করুন, আর চেকআউটের সময় পেরিয়ে গেলে হোল্ড ছেড়ে দিন।</p>
            </li>
            <li>
              <span className="count" aria-hidden="true">০৩</span>
              <h3>বুকিং পরিচালনা করুন</h3>
              <p>অতিথিদের কনফার্মেশন আর পরিবর্তনের অনুরোধ করার উপায় দিন। পেন্ডিং পেমেন্ট, বাতিল আর অন্যান্য ব্যতিক্রমের জন্য স্টাফকে একটি কিউ দিন।</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="section tinted" aria-labelledby="travel-first-release-title">
        <div className="wrap detail-layout">
          <div className="reading">
            <p className="eyebrow"><i /> প্রজেক্টের স্কোপ</p>
            <h2 id="travel-first-release-title">একটি বুকিং চ্যানেল দিয়ে শুরু করুন</h2>
            <p>প্রথম রিলিজের জন্য একটি প্রপার্টি, একটি ট্যুর সিরিজ বা একটি এনকোয়ারি পাইপলাইন বেছে নিন। যারা রিজার্ভেশন সামলান তাদের সাথে একটি বাস্তব রিজার্ভেশন ধাপে ধাপে দেখুন, পেমেন্ট ব্যর্থ হলে বা অতিথি সময় বদলাতে চাইলে তারা কী করেন সেটাসহ।</p>
            <ul className="scope-list">
              <li>কে প্রাপ্যতা নিয়ন্ত্রণ করবেন এবং কোন স্টাফ তা পরিবর্তন করতে পারবেন তা ঠিক করুন।</li>
              <li>প্রথম মার্কেটের ভাষা, দেখানোর মুদ্রা আর পেমেন্ট পদ্ধতি বেছে নিন। প্রোভাইডার কোন মুদ্রা গ্রহণ করে এবং সেটেলমেন্ট ও রিফান্ড কীভাবে হয় তা নিশ্চিত করুন।</li>
              <li>আরও প্রপার্টি বা সেলস চ্যানেল যুক্ত করার আগে পুরো বুকিং চক্র পরীক্ষা করুন।</li>
            </ul>
          </div>
          <aside className="card detail-cta">
            <h3>সংশ্লিষ্ট ডেভেলপমেন্ট সার্ভিস</h3>
            <ul>
              <li><a className="text-link" href="/bn/services/web-design-development/">ওয়েব ডিজাইন ও ডেভেলপমেন্ট</a></li>
              <li><a className="text-link" href="/bn/services/mobile-app-development/">মোবাইল অ্যাপ ডেভেলপমেন্ট</a></li>
              <li><a className="text-link" href="/bn/services/product-design-development/">প্রোডাক্ট ডিজাইন ও ডেভেলপমেন্ট</a></li>
            </ul>
          </aside>
        </div>
      </section>
      <section className="section panel" aria-labelledby="travel-faq-title">
        <div className="wrap two-columns">
          <div>
            <p className="eyebrow"><i /> সাধারণ প্রশ্নোত্তর</p>
            <h2 id="travel-faq-title">ট্রাভেল সফটওয়্যার প্রজেক্টের পরিকল্পনা</h2>
          </div>
          <div className="accordion">
            <details>
              <summary><strong>ট্রাভেল ওয়েবসাইট আর ট্রাভেল বুকিং সফটওয়্যারের মধ্যে পার্থক্য কী?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>ট্রাভেল ওয়েবসাইট প্যাকেজ দেখায় এবং এনকোয়ারি সংগ্রহ করে। বুকিং সফটওয়্যার লাইভ প্রাপ্যতা যাচাই করে, রুম বা আসন রিজার্ভ করে এবং পেমেন্ট ও কনফার্মেশন ট্র্যাক করে। একটি ট্রাভেল এজেন্সি এনকোয়ারি ওয়েবসাইট দিয়ে শুরু করে, ইনভেন্টরি ও পেমেন্ট প্রক্রিয়া গুছিয়ে উঠলে অনলাইন বুকিং যোগ করতে পারে।</p></div>
            </details>
            <details>
              <summary><strong>আমরা কি আমাদের বিদ্যমান হোটেল ম্যানেজমেন্ট বা চ্যানেল ম্যানেজমেন্ট সিস্টেম রাখতে পারব?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>স্কোপ নির্ধারণের সময় আমরা সিস্টেমটি যাচাই করতে পারি। মূল বিষয়গুলো হলো API অ্যাক্সেস, প্রাপ্যতা ও রেটের মালিক কোন সিস্টেম, আর ব্যর্থ বা দেরিতে আসা আপডেট কীভাবে সামলানো হবে।</p></div>
            </details>
            <details>
              <summary><strong>অতিথিরা কি অনলাইনে পেমেন্ট বা অগ্রিম দিতে পারবেন?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>বুকিং ফ্লোতে অগ্রিম, পুরো পেমেন্ট বা পরে পেমেন্টের অনুরোধ রাখা যায়। নির্দিষ্ট পদ্ধতিগুলো আপনার মার্চেন্ট অ্যাকাউন্ট আর পেমেন্ট প্রোভাইডারের ওপর নির্ভর করে। রিকনসিলিয়েশন, ব্যর্থ পেমেন্ট আর রিফান্ডের পরিকল্পনা আমরা আপনার টিমের সাথে মিলে করি।</p></div>
            </details>
            <details>
              <summary><strong>ওয়েবসাইটে কি একাধিক ভাষা আর মুদ্রা রাখা যাবে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>আপনি যেসব মার্কেটে সেবা দেন, সেগুলোর জন্য স্থানীয় ভাষায় প্যাকেজ পেজ, দাম আর কনফার্মেশনের স্কোপ আমরা ঠিক করতে পারি। যেমন, বাংলাদেশে চালু করলে বাংলা ও ইংরেজির সাথে টাকায় দাম দেখানো যায়। অন্য মার্কেটের জন্য ভিজিটররা কোন মুদ্রায় দাম দেখবেন এবং আপনার পেমেন্ট প্রোভাইডার কোন মুদ্রায় চার্জ করতে পারে তা ঠিক করুন।</p></div>
            </details>
            <details>
              <summary><strong>খরচ আর সময়সীমা কিসের ওপর নির্ভর করে?</strong><span className="plus" aria-hidden="true" /></summary>
              <div className="answer"><p>শুরুটা হয় আপনার প্রয়োজনীয় ইনভেন্টরির ধরন আর বুকিংয়ের নিয়ম দিয়ে। প্রপার্টি বা ডিপার্চার শিডিউলের সংখ্যা, পেমেন্ট ও ইনভেন্টরি ইন্টিগ্রেশন আর ডেটা স্থানান্তরও খরচের হিসাবে প্রভাব ফেলে।</p></div>
            </details>
          </div>
        </div>
      </section>
      <section className="section cta" aria-labelledby="travel-cta-title">
        <div className="wrap two-columns">
          <div>
            <h2 id="travel-cta-title">আজ আপনি কীভাবে বুকিং নেন, আমাদের জানান</h2>
            <p className="travel-cta-copy">রিজার্ভেশন কোথা থেকে আসে এবং ওয়ার্কফ্লোর কোন অংশে আপনার টিমের কাজ ধীর হয়ে যায় তা শেয়ার করুন।</p>
          </div>
          <a className="button primary" href="/bn/contact/">প্রজেক্ট ব্রিফ তৈরি করুন <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
