'use client';

import { useEffect, useRef, useState } from 'react';
import { industries, industryUrl, roles, services, serviceUrl, slug } from '../lib/content';

const filters = [
  ['All', 'grid', 'Explore how Belful Technologies brings product design, software engineering, and delivery together.'],
  ['Design', 'design', 'Define the product, prototype key workflows, and design interfaces around the people who use them.'],
  ['Development', 'code', 'Build responsive websites, mobile apps, AI workflows, and software around the way your business operates.'],
];

const groups = [
  ['Our Services', '/services/', 'Explore all services'],
  ['Hire Developers', '/hire/', 'Explore engineering roles'],
  ['Industries', '/industries/', 'Explore all industries'],
  ['Company', '/about/', 'About Belful Technologies'],
];

const icons = {
  grid: 'M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h6v6h-6z',
  design: 'm4 16-1 5 5-1L20 8l-4-4zM13 7l4 4',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  web: 'M3 5h18v14H3zM3 9h18',
  mobile: 'M7 2h10v20H7zm3 17h4',
  ai: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  team: 'M3 20v-2a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
};

function MenuIcon({ name }) {
  return <span className="mega-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
  </span>;
}

function MenuLink({ title, summary, href, icon }) {
  return <a className="mega-link" href={href}>
    <MenuIcon name={icon} />
    <span><strong>{title}</strong>{summary && <small>{summary}</small>}</span>
    <span className="mega-arrow" aria-hidden="true">›</span>
  </a>;
}

function ServiceMenu({ overview }) {
  const [filter, setFilter] = useState('All');
  const [, , description] = filters.find(([label]) => label === filter);
  return <div className="mega-grid">
    <div>
      <div className="mega-filters" role="group" aria-label="Filter services">
        {filters.map(([label, icon]) => <button type="button" key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>
          <MenuIcon name={icon} />{label}
        </button>)}
      </div>
      <div className="mega-list" aria-live="polite">
        {services.filter((service) => filter === 'All' || service.category === filter)
          .map((service) => <MenuLink key={service.title} {...service} href={serviceUrl(service)} />)}
      </div>
    </div>
    <div className="mega-overview">
      <h2>Our Services</h2>
      <p>{description}</p>
      <a className="text-link" href="/services/">{overview} <span aria-hidden="true">↗</span></a>
    </div>
  </div>;
}

function MegaContent({ label, href, overview }) {
  if (label === 'Our Services') return <ServiceMenu overview={overview} />;

  const menus = {
    'Hire Developers': {
      description: 'Find the engineering roles your project needs, from mobile development to AI and web platforms.',
      links: Object.entries(roles).map(([title, jobs]) => ({ title, summary: jobs.slice(0, 3).join(' · '), href: '/hire/#' + slug(title), icon: 'team' })),
    },
    Industries: {
      description: 'Explore the workflows that software can support across different sectors.',
      links: industries.map(([title, summary]) => ({ title, summary, href: industryUrl(title), icon: 'grid' })),
    },
    Company: {
      description: 'Meet Belful Technologies, a Bangladesh-focused software company built for local and international collaboration.',
      links: [
        { title: 'About Belful Technologies', summary: 'Our focus and how we work.', href: '/about/', icon: 'team' },
        { title: 'Insights', summary: 'Practical guides for planning digital projects.', href: '/insights/', icon: 'design' },
        { title: 'Contact Us', summary: 'Tell us what you are working on.', href: '/contact/', icon: 'web' },
      ],
    },
  };
  const { links, description } = menus[label];

  return <div className="mega-grid">
    <div className={label === 'Industries' ? 'mega-list mega-industry-list' : 'mega-list'}>
      {links.map((link) => <MenuLink key={link.title} {...link} />)}
    </div>
    <div className="mega-overview">
      <h2>{label}</h2>
      <p>{description}</p>
      <a className="text-link" href={href}>{overview} <span aria-hidden="true">↗</span></a>
    </div>
  </div>;
}

export default function SiteNavigation() {
  const navigation = useRef(null);
  const hoverClose = useRef(null);

  useEffect(() => {
    function closeOutside(event) {
      if (!navigation.current.contains(event.target)) {
        navigation.current.querySelectorAll('details[open]').forEach((details) => { details.open = false; });
      }
    }
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      const open = [...navigation.current.querySelectorAll('details[open]')]
        .filter((details) => details.getClientRects().length);
      const details = open.at(-1);
      if (!details) return;
      details.open = false;
      details.querySelector('summary').focus();
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      clearTimeout(hoverClose.current);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  function openOnHover(event) {
    if (event.pointerType !== 'mouse' || event.currentTarget.contains(event.relatedTarget)) return;
    clearTimeout(hoverClose.current);
    event.currentTarget.open = true;
  }

  function closeAfterHover(event) {
    if (event.pointerType !== 'mouse' || event.currentTarget.contains(event.relatedTarget)) return;
    const details = event.currentTarget;
    clearTimeout(hoverClose.current);
    hoverClose.current = setTimeout(() => {
      if (!details.querySelector(':focus-visible')) details.open = false;
    }, 160);
  }

  function closeOnLink(event) {
    const link = event.target.closest('a');
    if (link) navigation.current.querySelectorAll('details[open]').forEach((details) => { details.open = false; });
  }

  return <div className="navigation" ref={navigation} onClick={closeOnLink}>
    <nav className="desktop-nav" aria-label="Main navigation">
      <a href="/work/">Case Studies</a>
      <a href="/services/ai-development-services/">AI Services</a>
      {groups.map(([label, href, overview]) => <details className="mega-dropdown" name="desktop-menu" key={label}
        onPointerOver={openOnHover} onPointerOut={closeAfterHover}>
        <summary>{label} <span className="chevron" aria-hidden="true" /></summary>
        <div className="mega-panel"><div className="wrap"><MegaContent label={label} href={href} overview={overview} /></div></div>
      </details>)}
    </nav>
    <a className="button outline desktop-contact" href="/contact/">Contact Us <span aria-hidden="true">↗</span></a>
    <details className="mobile-nav">
      <summary className="button outline">Menu <span className="chevron" aria-hidden="true" /></summary>
      <nav className="mobile-panel" aria-label="Mobile navigation">
        <a href="/work/">Case Studies</a>
        <a href="/services/ai-development-services/">AI Services</a>
        {groups.map(([label, href, overview]) => <details className="mobile-group" name="mobile-menu" key={label}>
          <summary>{label} <span className="chevron" aria-hidden="true" /></summary>
          <MegaContent label={label} href={href} overview={overview} />
        </details>)}
        <a href="/contact/">Contact Us</a>
      </nav>
    </details>
  </div>;
}
