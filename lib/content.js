export const services = [
  {
    title: 'Product Design & Development',
    category: 'Design',
    icon: 'grid',
    summary: 'Define the first release, test the core workflow, and turn it into a usable digital product.',
    items: ['Product discovery', 'MVP planning', 'SaaS products', 'Product engineering'],
  },
  {
    title: 'UI/UX Design',
    category: 'Design',
    icon: 'design',
    summary: 'Simplify the steps customers and staff take to complete their most important tasks.',
    items: ['UX audits', 'Interface design', 'Wireframes & prototypes', 'Design systems'],
  },
  {
    title: 'Web Design & Development',
    category: 'Development',
    icon: 'web',
    summary: 'Build business websites, online stores, and web applications with fast, accessible pages.',
    items: ['Business websites', 'E-commerce', 'Custom web applications', 'Website modernization'],
  },
  {
    title: 'Mobile App Development',
    category: 'Development',
    icon: 'mobile',
    summary: 'Build mobile experiences around the devices, connections, and everyday routines of your users.',
    items: ['Android & iOS apps', 'Flutter', 'React Native', 'App maintenance'],
  },
  {
    title: 'AI Development Services',
    category: 'Development',
    icon: 'ai',
    summary: 'Find specific workflows where automation can save time and keep people in control of important decisions.',
    items: ['AI workflow discovery', 'LLM integrations', 'Document search', 'Evaluation & review'],
  },
  {
    title: 'Software Development Outsourcing',
    category: 'Development',
    icon: 'code',
    summary: 'Plan delivery capacity around a defined scope, with clear ownership of code, documentation, and handover.',
    items: ['Dedicated developers', 'Staff augmentation', 'White-label development', 'Technical handover'],
  },
];

export const roles = {
  'AI Developers': ['AI Engineers', 'Machine Learning Engineers', 'LLM Engineers', 'NLP Engineers', 'AI Solutions Architects', 'Generative AI Engineers'],
  'Web Developers': ['CTO as a Service', 'Web Developers', 'Python Developers', 'Frontend Engineers', 'Full-Stack Engineers', 'Backend Engineers'],
  'Mobile App Developers': ['Android Engineers', 'iOS Engineers', 'React Native Engineers', 'Kotlin Engineers', 'Swift Engineers', 'Flutter Engineers'],
};

export const industries = [
  ['Travel & Hospitality', 'Bookings, availability, and guest communication'],
  ['Media & Entertainment', 'Publishing, subscriptions, and content discovery'],
  ['Logistics & Shipping', 'Shipment tracking and dispatch workflows'],
  ['Energy & Utilities', 'Service requests and operational reporting'],
  ['Mortgage & Lending', 'Application intake and document workflows'],
  ['Food & Beverage', 'Ordering, stock, and store operations'],
  ['Automotive', 'Service bookings and inventory visibility'],
  ['Sports', 'Registrations, scheduling, and member portals'],
  ['Finance', 'Reporting, approvals, and internal dashboards'],
  ['Banking & Payments', 'Payment journeys and reconciliation workflows'],
  ['Aviation', 'Operational checklists and service coordination'],
  ['Construction', 'Site reporting and project documentation'],
  ['Education & E-Learning', 'Course delivery and learner progress'],
  ['Oil & Gas', 'Field reporting and asset visibility'],
  ['Fintech', 'Customer onboarding and transaction interfaces'],
  ['Real Estate', 'Listings, enquiries, and property management'],
  ['Healthcare', 'Appointment and administrative workflows'],
  ['Retail & FMCG', 'Storefronts, inventory, and fulfillment'],
];

export const guides = [
  {
    title: 'What to prepare before commissioning a business website',
    summary: 'A short checklist for teams planning a new business site.',
    sections: [
      ['Choose the action that matters', 'Decide what a visitor should do after reading the page. Calling a sales team, requesting a quote, and buying a product each require a different route through the site.'],
      ['Collect the content and assign owners', 'Start with service descriptions, real project examples, verified contact details, and the questions customers ask. Decide who can approve each item and who will keep it current.'],
      ['Test the launch on real devices', 'Open the site on the phones your customers use. Check that the text is readable, the main action is easy to find, and links still work on a slow connection.'],
    ],
  },
  {
    title: 'How to scope the first version of a custom application',
    summary: 'Define the smallest workflow worth building and testing.',
    sections: [
      ['Start with one job', 'Write down who starts the workflow, what information they need, and what result tells them the job is done. Include the exceptions your team handles today.'],
      ['Separate the essentials from later improvements', 'List the data, integrations, permissions, and reports the first release needs. Give each essential item a concrete acceptance criterion the team can test.'],
      ['Review with the people doing the work', 'Try a prototype with the people who will use the application. Watch where they pause or switch back to a spreadsheet and adjust the scope before committing to the build.'],
    ],
  },
];

export const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const serviceUrl = (service) => '/services/' + slug(service.title) + '/';
export const industryUrl = (name) => '/industries/' + slug(name) + '/';
export const guideUrl = (guide) => '/insights/' + slug(guide.title) + '/';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
