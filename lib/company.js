// Company facts used on the contact page, about page, footer, and structured data.
// Leave a value empty ('') until Belful has confirmed it: the site then shows a
// clearly marked placeholder in its place, and leaves it out of search engine data.
// Environment variables on Vercel override the phone, WhatsApp, and email values.

const env = (name) => process.env[name]?.trim() || '';

export const company = {
  legalName: 'Belful Technologies',
  parent: 'Belful Group',
  phone: env('NEXT_PUBLIC_CONTACT_PHONE'), // e.g. '+880 1712-345678'
  whatsapp: env('NEXT_PUBLIC_CONTACT_WHATSAPP') || '+8801772065894',
  email: env('NEXT_PUBLIC_CONTACT_EMAIL'),
  address: {
    en: '', // e.g. 'House 12, Road 5, Dhanmondi, Dhaka 1205, Bangladesh'
    bn: '', // e.g. 'বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা ১২০৫, বাংলাদেশ'
  },
  city: 'Dhaka',
  // Text Google Maps should search for, usually the business name and address.
  // Once the Google Business Profile exists, its name works best.
  mapQuery: '',
  hours: { en: '', bn: '' }, // e.g. 'Saturday to Thursday, 10 AM to 7 PM'
  tradeLicense: '',
  registration: '', // RJSC registration number, if any
  tin: '',
  bin: '',
  founded: '',
  // Links to official profiles. Empty ones are hidden.
  profiles: {
    facebook: '',
    linkedin: '',
    googleBusiness: '',
  },
};

// Web3Forms access key: quote requests are emailed to the inbox registered for this key.
// Get a free key at https://web3forms.com and set NEXT_PUBLIC_WEB3FORMS_KEY on Vercel.
export const formKey = env('NEXT_PUBLIC_WEB3FORMS_KEY');

const digitsOnly = (value) => value.replace(/[^\d]/g, '');

export const whatsappNumber = /^[1-9]\d{6,14}$/.test(digitsOnly(company.whatsapp)) ? digitsOnly(company.whatsapp) : '';
export const whatsappLink = (text) => whatsappNumber
  ? 'https://wa.me/' + whatsappNumber + (text ? '?text=' + encodeURIComponent(text) : '')
  : '';
export const phoneLink = company.phone ? 'tel:+' + digitsOnly(company.phone) : '';
export const displayPhone = (value) => value.startsWith('+') ? value : '+' + value;

export const mapEmbedUrl = company.mapQuery
  ? 'https://www.google.com/maps?q=' + encodeURIComponent(company.mapQuery) + '&output=embed'
  : '';
export const mapLink = company.mapQuery
  ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(company.mapQuery)
  : '';
