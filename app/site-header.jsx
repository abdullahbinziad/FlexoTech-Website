'use client';

import { useEffect, useState } from 'react';

export default function SiteHeader({ children }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function updateScroll() {
      setScrolled(window.scrollY > 24);
    }
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return <header className="header" data-scrolled={scrolled}>
    <div className="wrap nav-wrap">{children}</div>
  </header>;
}
