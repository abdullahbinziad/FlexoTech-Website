'use client';

import { useEffect, useState } from 'react';
import './home-hero.css';

const styles = ['accent', 'editorial', 'outline'];

export default function HeroHeadline({ t, contactHref }) {
  const messages = t.messages.map(([title, description], index) => ({ title, description, style: styles[index] }));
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
        <p className="eyebrow"><i /> {t.eyebrow}</p>
        <h1>
          {t.lead}{' '}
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
          <a className="button primary" href={contactHref}>{t.primary} <span aria-hidden="true">↗</span></a>
          <a className="button outline" href="#services">{t.secondary} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
