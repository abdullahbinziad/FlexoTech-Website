import { localize } from './i18n';
import serviceData from './services';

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

// Service copy and prices live in lib/services.js.
export const services = (lang) => serviceData.map(({ en, bn, ...service }) => ({ ...service, ...(lang === 'bn' ? bn : en) }));
export const liveServices = (lang) => services(lang).filter((service) => service.status === 'live');

export const roles = (lang) => Object.entries(roleData[lang]).map(([title, jobs], index) => ({ id: roleIds[index], title, jobs }));

export const industries = (lang) => industryData.map(([enName, enSummary, bnName, bnSummary]) => ({
  id: slug(enName),
  name: lang === 'bn' ? bnName : enName,
  summary: lang === 'bn' ? bnSummary : enSummary,
}));


export const serviceUrl = (lang, service) => localize(lang, '/services/' + service.id + '/');
export const industryUrl = (lang, industry) => localize(lang, '/industries/' + industry.id + '/');
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
