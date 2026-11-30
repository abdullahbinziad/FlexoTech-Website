'use client';

import { useEffect, useState } from 'react';
import './home-hero.css';

const messages = [
  {
    title: 'digital product.',
    description: 'Websites, mobile apps, and custom software for Bangladeshi businesses and international teams.',
    style: 'accent',
  },
  {
    title: 'web experience.',
    description: 'Give your customers a fast, easy-to-use website that works across devices.',
    style: 'editorial',
  },
  {
    title: 'smart workflow.',
    description: 'Connect your tools and automate repetitive work so your team can focus on customers.',
    style: 'outline',
  },
];

export default function HeroHeadline() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function syncPlayback() {
      window.clearInterval(timer);
      if (preference.matches) return;
      timer = window.setInterval(() => {
        setActive(index => (index + 1) % messages.length);
      }, 5500);
    }
    syncPlayback();
    preference.addEventListener('change', syncPlayback);
    return () => {
      preference.removeEventListener('change', syncPlayback);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="hero">
      <div className="wrap hero-type">
        <p className="eyebrow"><i /> Bangladesh · Software design &amp; development</p>
        <h1>
          Build your next{' '}
          <span className="hero-type-stack">
            {messages.map((message, index) => (
              <span key={message.style} data-style={message.style} data-active={index === active}>
                {message.title}
              </span>
            ))}
          </span>
        </h1>
        <p className="hero-type-stack hero-copy">
          {messages.map((message, index) => (
            <span key={message.style} data-style={message.style} data-active={index === active}>
              {message.description}
            </span>
          ))}
        </p>
        <div className="hero-actions">
          <a className="button primary" href="/contact/">Discuss Your Project <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#services">Explore Services <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
