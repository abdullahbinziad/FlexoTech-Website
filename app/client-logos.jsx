import { clients } from '../lib/clients';
import './client-logos.css';

const sampleMarks = [
  'M5 19 12 5l7 14H5Zm3-6h8',
  'M5 5h14v14H5zM9 9h6v6H9z',
  'M4 12h16M12 4v16M6.3 6.3l11.4 11.4m0-11.4L6.3 17.7',
  'M4 16a8 8 0 1 1 16 0M8 16a4 4 0 1 1 8 0m-12 4h16',
  'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm-8 4.5L12 12l8-4.5M12 12v9',
  'M4 16 8 8l4 8 4-8 4 8',
];

const demoLogos = Array.from({ length: 12 }, (_, index) => ({
  name: 'Demo ' + String(index + 1).padStart(2, '0'),
  mark: sampleMarks[index % sampleMarks.length],
}));

function LogoTile({ client, hidden }) {
  return <li className="client-logo-tile" aria-hidden={hidden || undefined}>
    {client.logo
      ? <img src={client.logo} alt={hidden ? '' : client.name} loading="lazy" decoding="async" width="152" height="40" />
      : <>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={client.mark} /></svg>
        <span>{client.name}</span>
      </>}
  </li>;
}

function LogoRow({ entries, moving, reverse }) {
  const copies = moving ? Math.ceil(6 / entries.length) : 1;
  const tiles = Array.from({ length: copies }, () => entries).flat();

  return <div className="client-logo-window">
    <div className={reverse ? 'client-logo-track client-logo-track-reverse' : 'client-logo-track'}>
      <ul className="client-logo-group">
        {tiles.map((client, index) => <LogoTile key={index} client={client} hidden={index >= entries.length} />)}
      </ul>
      {moving && <ul className="client-logo-group client-logo-copy" aria-hidden="true">
        {tiles.map((client, index) => <LogoTile key={index} client={client} hidden />)}
      </ul>}
    </div>
  </div>;
}

export default function ClientLogos() {
  const demo = clients.length === 0;
  const entries = demo ? demoLogos : clients;

  const moving = entries.length >= 6;
  const first = entries.filter((_, index) => index % 2 === 0);
  const second = entries.filter((_, index) => index % 2 === 1);

  return <section className="client-logos" aria-labelledby="client-logos-heading">
    <div className="wrap">
      <div className="client-logos-heading">
        <div>
          <p className="eyebrow"><i /> {demo ? 'Design preview' : 'Our clients'}</p>
          <h2 id="client-logos-heading">{demo ? 'Demo logos' : 'Companies we’ve worked with'}</h2>
          {demo && <p className="client-logos-note">These sample designs illustrate the logo layout.</p>}
        </div>
        {moving && <label className="client-motion-control">
          <input className="client-motion" type="checkbox" />
          Pause logo scroll
        </label>}
      </div>
      <div className={moving ? 'client-logo-rows client-logo-marquee' : 'client-logo-rows'}>
        <LogoRow entries={first} moving={moving} />
        {second.length > 0 && <LogoRow entries={second} moving={moving} reverse />}
      </div>
    </div>
  </section>;
}
