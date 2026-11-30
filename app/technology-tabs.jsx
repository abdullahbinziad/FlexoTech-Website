'use client';

import { useState } from 'react';

export default function TechnologyTabs({ technologyGroups, t }) {
  const [selected, setSelected] = useState(0);
  const [, technologies] = technologyGroups[selected];
  const category = t.groups[selected];

  return <section className="technologies" id="technologies" aria-labelledby="technologies-title">
    <div className="wrap">
      <p className="technologies-tag">{t.tag}</p>
      <h2 id="technologies-title">{t.title}</h2>
      <fieldset className="technology-categories">
        <legend className="technology-sr-only">{t.category}</legend>
        {technologyGroups.map(([name], index) => <label className="technology-category" key={name}>
          <input className="technology-sr-only" type="radio" name="technology-category" checked={index === selected} onChange={() => setSelected(index)} />
          <span>{t.groups[index]}</span>
        </label>)}
      </fieldset>
      <div aria-live="polite">
        <h3 className="technology-sr-only">{category} {t.suffix}</h3>
        <ul className="technology-grid">
          {technologies.map(([name, icon]) => <li className="technology-card" key={name}>
            <img src={'/technologies/' + icon + '.svg'} alt="" width="42" height="42" loading="lazy" decoding="async" />
            <span>{name}</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
