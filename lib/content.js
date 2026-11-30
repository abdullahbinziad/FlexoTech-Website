import { localize } from './i18n';

// Each entry keeps one English slug so both languages share the same URL path
// (/services/ui-ux-design/ and /bn/services/ui-ux-design/).
const serviceData = [
  {
    category: 'Design',
    icon: 'grid',
    en: {
      title: 'Product Design & Development',
      summary: 'Define the first release, test the core workflow, and turn it into a usable digital product.',
      items: ['Product discovery', 'MVP planning', 'SaaS products', 'Product engineering'],
    },
    bn: {
      title: 'প্রোডাক্ট ডিজাইন ও ডেভেলপমেন্ট',
      summary: 'প্রথম রিলিজ ঠিক করুন, মূল ওয়ার্কফ্লো পরীক্ষা করুন, তারপর সেটিকে ব্যবহারযোগ্য একটি ডিজিটাল প্রোডাক্টে রূপ দিন।',
      items: ['প্রোডাক্ট ডিসকভারি', 'MVP পরিকল্পনা', 'SaaS প্রোডাক্ট', 'প্রোডাক্ট ইঞ্জিনিয়ারিং'],
    },
  },
  {
    category: 'Design',
    icon: 'design',
    en: {
      title: 'UI/UX Design',
      summary: 'Simplify the steps customers and staff take to complete their most important tasks.',
      items: ['UX audits', 'Interface design', 'Wireframes & prototypes', 'Design systems'],
    },
    bn: {
      title: 'UI/UX ডিজাইন',
      summary: 'গ্রাহক আর স্টাফ যেন সবচেয়ে গুরুত্বপূর্ণ কাজগুলো সহজে শেষ করতে পারেন, সেজন্য প্রতিটি ধাপ সহজ করুন।',
      items: ['UX অডিট', 'ইন্টারফেস ডিজাইন', 'ওয়্যারফ্রেম ও প্রোটোটাইপ', 'ডিজাইন সিস্টেম'],
    },
  },
  {
    category: 'Development',
    icon: 'web',
    en: {
      title: 'Web Design & Development',
      summary: 'Build business websites, online stores, and web applications with fast, accessible pages.',
      items: ['Business websites', 'E-commerce', 'Custom web applications', 'Website modernization'],
    },
    bn: {
      title: 'ওয়েব ডিজাইন ও ডেভেলপমেন্ট',
      summary: 'দ্রুত লোড হওয়া ও সবার জন্য সহজে ব্যবহারযোগ্য বিজনেস ওয়েবসাইট, অনলাইন স্টোর আর ওয়েব অ্যাপ্লিকেশন তৈরি করুন।',
      items: ['বিজনেস ওয়েবসাইট', 'ই-কমার্স', 'কাস্টম ওয়েব অ্যাপ্লিকেশন', 'পুরোনো ওয়েবসাইট আধুনিকীকরণ'],
    },
  },
  {
    category: 'Development',
    icon: 'mobile',
    en: {
      title: 'Mobile App Development',
      summary: 'Build mobile experiences around the devices, connections, and everyday routines of your users.',
      items: ['Android & iOS apps', 'Flutter', 'React Native', 'App maintenance'],
    },
    bn: {
      title: 'মোবাইল অ্যাপ ডেভেলপমেন্ট',
      summary: 'আপনার ব্যবহারকারীদের ফোন, ইন্টারনেট সংযোগ আর দৈনন্দিন অভ্যাসের কথা মাথায় রেখে মোবাইল অ্যাপ তৈরি করুন।',
      items: ['Android ও iOS অ্যাপ', 'Flutter', 'React Native', 'অ্যাপ রক্ষণাবেক্ষণ'],
    },
  },
  {
    category: 'Development',
    icon: 'ai',
    en: {
      title: 'AI Development Services',
      summary: 'Find specific workflows where automation can save time and keep people in control of important decisions.',
      items: ['AI workflow discovery', 'LLM integrations', 'Document search', 'Evaluation & review'],
    },
    bn: {
      title: 'AI ডেভেলপমেন্ট সার্ভিস',
      summary: 'কোন নির্দিষ্ট কাজে অটোমেশন সময় বাঁচাতে পারে তা খুঁজে বের করুন, আর গুরুত্বপূর্ণ সিদ্ধান্তের নিয়ন্ত্রণ মানুষের হাতেই রাখুন।',
      items: ['AI ওয়ার্কফ্লো ডিসকভারি', 'LLM ইন্টিগ্রেশন', 'ডকুমেন্ট সার্চ', 'মূল্যায়ন ও রিভিউ'],
    },
  },
  {
    category: 'Development',
    icon: 'code',
    en: {
      title: 'Software Development Outsourcing',
      summary: 'Plan delivery capacity around a defined scope, with clear ownership of code, documentation, and handover.',
      items: ['Dedicated developers', 'Staff augmentation', 'White-label development', 'Technical handover'],
    },
    bn: {
      title: 'সফটওয়্যার ডেভেলপমেন্ট আউটসোর্সিং',
      summary: 'নির্দিষ্ট স্কোপ অনুযায়ী ডেলিভারি টিম পরিকল্পনা করুন, যেখানে কোড, ডকুমেন্টেশন আর হস্তান্তরের মালিকানা থাকবে পরিষ্কার।',
      items: ['ডেডিকেটেড ডেভেলপার', 'স্টাফ অগমেন্টেশন', 'হোয়াইট-লেবেল ডেভেলপমেন্ট', 'টেকনিক্যাল হস্তান্তর'],
    },
  },
];

const roleData = {
  en: {
    'AI Developers': ['AI Engineers', 'Machine Learning Engineers', 'LLM Engineers', 'NLP Engineers', 'AI Solutions Architects', 'Generative AI Engineers'],
    'Web Developers': ['CTO as a Service', 'Web Developers', 'Python Developers', 'Frontend Engineers', 'Full-Stack Engineers', 'Backend Engineers'],
    'Mobile App Developers': ['Android Engineers', 'iOS Engineers', 'React Native Engineers', 'Kotlin Engineers', 'Swift Engineers', 'Flutter Engineers'],
  },
  bn: {
    'AI ডেভেলপার': ['AI ইঞ্জিনিয়ার', 'মেশিন লার্নিং ইঞ্জিনিয়ার', 'LLM ইঞ্জিনিয়ার', 'NLP ইঞ্জিনিয়ার', 'AI সলিউশন আর্কিটেক্ট', 'জেনারেটিভ AI ইঞ্জিনিয়ার'],
    'ওয়েব ডেভেলপার': ['CTO অ্যাজ আ সার্ভিস', 'ওয়েব ডেভেলপার', 'Python ডেভেলপার', 'ফ্রন্টএন্ড ইঞ্জিনিয়ার', 'ফুল-স্ট্যাক ইঞ্জিনিয়ার', 'ব্যাকএন্ড ইঞ্জিনিয়ার'],
    'মোবাইল অ্যাপ ডেভেলপার': ['Android ইঞ্জিনিয়ার', 'iOS ইঞ্জিনিয়ার', 'React Native ইঞ্জিনিয়ার', 'Kotlin ইঞ্জিনিয়ার', 'Swift ইঞ্জিনিয়ার', 'Flutter ইঞ্জিনিয়ার'],
  },
};
// Anchor ids on the hire page stay in English for both languages.
const roleIds = ['ai-developers', 'web-developers', 'mobile-app-developers'];

const industryData = [
  ['Travel & Hospitality', 'Bookings, availability, and guest communication', 'ট্রাভেল ও হসপিটালিটি', 'বুকিং, প্রাপ্যতা আর অতিথিদের সাথে যোগাযোগ'],
  ['Media & Entertainment', 'Publishing, subscriptions, and content discovery', 'মিডিয়া ও এন্টারটেইনমেন্ট', 'পাবলিশিং, সাবস্ক্রিপশন আর কনটেন্ট খুঁজে পাওয়া'],
  ['Logistics & Shipping', 'Shipment tracking and dispatch workflows', 'লজিস্টিকস ও শিপিং', 'শিপমেন্ট ট্র্যাকিং আর ডিসপ্যাচ ওয়ার্কফ্লো'],
  ['Energy & Utilities', 'Service requests and operational reporting', 'জ্বালানি ও ইউটিলিটি', 'সার্ভিস রিকোয়েস্ট আর অপারেশনাল রিপোর্টিং'],
  ['Mortgage & Lending', 'Application intake and document workflows', 'মর্টগেজ ও লেন্ডিং', 'আবেদন গ্রহণ আর ডকুমেন্ট ওয়ার্কফ্লো'],
  ['Food & Beverage', 'Ordering, stock, and store operations', 'ফুড ও বেভারেজ', 'অর্ডারিং, স্টক আর দোকান পরিচালনা'],
  ['Automotive', 'Service bookings and inventory visibility', 'অটোমোটিভ', 'সার্ভিস বুকিং আর ইনভেন্টরির হিসাব'],
  ['Sports', 'Registrations, scheduling, and member portals', 'স্পোর্টস', 'রেজিস্ট্রেশন, শিডিউলিং আর মেম্বার পোর্টাল'],
  ['Finance', 'Reporting, approvals, and internal dashboards', 'ফিন্যান্স', 'রিপোর্টিং, অনুমোদন আর অভ্যন্তরীণ ড্যাশবোর্ড'],
  ['Banking & Payments', 'Payment journeys and reconciliation workflows', 'ব্যাংকিং ও পেমেন্ট', 'পেমেন্ট প্রক্রিয়া আর রিকনসিলিয়েশন ওয়ার্কফ্লো'],
  ['Aviation', 'Operational checklists and service coordination', 'এভিয়েশন', 'অপারেশনাল চেকলিস্ট আর সার্ভিস সমন্বয়'],
  ['Construction', 'Site reporting and project documentation', 'কনস্ট্রাকশন', 'সাইট রিপোর্টিং আর প্রজেক্ট ডকুমেন্টেশন'],
  ['Education & E-Learning', 'Course delivery and learner progress', 'শিক্ষা ও ই-লার্নিং', 'কোর্স পরিচালনা আর শিক্ষার্থীর অগ্রগতি'],
  ['Oil & Gas', 'Field reporting and asset visibility', 'অয়েল ও গ্যাস', 'মাঠ পর্যায়ের রিপোর্টিং আর অ্যাসেটের হিসাব'],
  ['Fintech', 'Customer onboarding and transaction interfaces', 'ফিনটেক', 'গ্রাহক অনবোর্ডিং আর লেনদেনের ইন্টারফেস'],
  ['Real Estate', 'Listings, enquiries, and property management', 'রিয়েল এস্টেট', 'লিস্টিং, এনকোয়ারি আর প্রপার্টি ম্যানেজমেন্ট'],
  ['Healthcare', 'Appointment and administrative workflows', 'স্বাস্থ্যসেবা', 'অ্যাপয়েন্টমেন্ট আর প্রশাসনিক ওয়ার্কফ্লো'],
  ['Retail & FMCG', 'Storefronts, inventory, and fulfillment', 'রিটেইল ও FMCG', 'স্টোরফ্রন্ট, ইনভেন্টরি আর অর্ডার ডেলিভারি'],
];

export const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

export const services = (lang) => serviceData.map((service) => ({
  id: slug(service.en.title),
  category: service.category,
  icon: service.icon,
  ...service[lang],
}));

export const roles = (lang) => Object.entries(roleData[lang]).map(([title, jobs], index) => ({ id: roleIds[index], title, jobs }));

export const industries = (lang) => industryData.map(([enName, enSummary, bnName, bnSummary]) => ({
  id: slug(enName),
  name: lang === 'bn' ? bnName : enName,
  summary: lang === 'bn' ? bnSummary : enSummary,
}));


export const serviceUrl = (lang, service) => localize(lang, '/services/' + service.id + '/');
export const industryUrl = (lang, industry) => localize(lang, '/industries/' + industry.id + '/');
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
