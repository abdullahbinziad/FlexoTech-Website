'use client';

import { useEffect, useRef, useState } from 'react';
import { localize } from '@/lib/i18n';

const filterKeys = [['All', 'grid'], ['Software', 'code'], ['Infrastructure', 'server']];

const icons = {
  grid: 'M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h6v6h-6z',
  design: 'm4 16-1 5 5-1L20 8l-4-4zM13 7l4 4',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  web: 'M3 5h18v14H3zM3 9h18',
  mobile: 'M7 2h10v20H7zm3 17h4',
  ai: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  team: 'M3 20v-2a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  cart: 'M3 4h2l2.4 11h11L21 8H6.2M9 20h.01M18 20h.01',
  erp: 'M4 4h16v6H4zm0 10h7v6H4zm11 0h5v6h-5zM8 7h.01',
  support: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zm13 0h3v5h-3zm3 5a3 3 0 0 1-3 3h-3',
  server: 'M4 4h16v6H4zm0 10h16v6H4zM8 7h.01M8 17h.01',
  datacenter: 'M3 21V8l9-5 9 5v13M7 21v-9h10v9M7 15h10M7 18h10',
  network: 'M12 3v6m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-7 12h14M5 21v-4m14 4v-4m-7 4v-6',
  cctv: 'M3 7l13-3 2 6-13 3zm2 6 2 6H3m13-9 4 2v4l-4-2',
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

function ServiceMenu({ t, services, title, href, overview }) {
  const [filter, setFilter] = useState('All');
  const [, description] = t.filters[filter];
  return <div className="mega-grid">
    <div>
      <div className="mega-filters" role="group" aria-label={t.filterServices}>
        {filterKeys.map(([key, icon]) => <button type="button" key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>
          <MenuIcon name={icon} />{t.filters[key][0]}
        </button>)}
      </div>
      <div className="mega-list" aria-live="polite">
        {services.filter((service) => filter === 'All' || service.category === filter)
          .map((service) => <MenuLink key={service.href} {...service} />)}
      </div>
    </div>
    <div className="mega-overview">
      <h2>{title}</h2>
      <p>{description}</p>
      <a className="text-link" href={href}>{overview} <span aria-hidden="true">↗</span></a>
    </div>
  </div>;
}

function MegaContent({ group, t, menus }) {
  const { key, label, href, overview } = group;
  if (key === 'services') return <ServiceMenu t={t} services={menus.services} title={label} href={href} overview={overview} />;
  const { links, description } = menus[key];

  return <div className="mega-grid">
    <div className={key === 'industries' ? 'mega-list mega-industry-list' : 'mega-list'}>
      {links.map((link) => <MenuLink key={link.href} {...link} />)}
    </div>
    <div className="mega-overview">
      <h2>{label}</h2>
      <p>{description}</p>
      <a className="text-link" href={href}>{overview} <span aria-hidden="true">↗</span></a>
    </div>
  </div>;
}

// Text and links come from the server layout so this client bundle carries one language.
export default function SiteNavigation({ lang, t, services, industries, roles, children }) {
  const link = (path) => localize(lang, path);
  const groupPaths = { services: '/services/', hire: '/hire/', industries: '/industries/', company: '/about/' };
  const groups = Object.entries(groupPaths).map(([key, path]) => ({ key, href: link(path), label: t.groups[key][0], overview: t.groups[key][1] }));
  const menus = {
    services: services.map(({ title, summary, icon, category, href }) => ({ title, summary, icon, category, href })),
    hire: {
      description: t.groups.hire[2],
      links: roles.map(({ id, title, jobs }) => ({ title, summary: jobs.slice(0, 3).join(' · '), href: link('/hire/#' + id), icon: 'team' })),
    },
    industries: {
      description: t.groups.industries[2],
      links: industries.map(({ name, summary, href }) => ({ title: name, summary, href, icon: 'grid' })),
    },
    company: {
      description: t.groups.company[2],
      links: t.companyLinks.map(([title, summary, path], index) => ({ title, summary, href: link(path), icon: ['team', 'design', 'web'][index] })),
    },
  };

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
    <nav className="desktop-nav" aria-label={t.main}>
      <a href={link('/work/')}>{t.caseStudies}</a>
      <a href={link('/services/ai-development-services/')}>{t.aiServices}</a>
      {groups.map((group) => <details className="mega-dropdown" name="desktop-menu" key={group.key}
        onPointerOver={openOnHover} onPointerOut={closeAfterHover}>
        <summary>{group.label} <span className="chevron" aria-hidden="true" /></summary>
        <div className="mega-panel"><div className="wrap"><MegaContent group={group} t={t} menus={menus} /></div></div>
      </details>)}
    </nav>
    <a className="button outline desktop-contact" href={link('/contact/')}>{t.contact} <span aria-hidden="true">↗</span></a>
    <details className="mobile-nav">
      <summary className="button outline">{t.menu} <span className="chevron" aria-hidden="true" /></summary>
      <nav className="mobile-panel" aria-label={t.mobile}>
        <a href={link('/work/')}>{t.caseStudies}</a>
        <a href={link('/services/ai-development-services/')}>{t.aiServices}</a>
        {groups.map((group) => <details className="mobile-group" name="mobile-menu" key={group.key}>
          <summary>{group.label} <span className="chevron" aria-hidden="true" /></summary>
          <MegaContent group={group} t={t} menus={menus} />
        </details>)}
        <a href={link('/contact/')}>{t.contact}</a>
        {children}
      </nav>
    </details>
  </div>;
}
