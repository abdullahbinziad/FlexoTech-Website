const paths = {
  'Travel & Hospitality': 'M5 8h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm4 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3M8 8v13m8-13v13',
  'Media & Entertainment': 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm6 4 5 3-5 3V9Z',
  'Logistics & Shipping': 'M3 5h12v13H3V5Zm12 4h3l3 4v5h-6m2-5h4M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  'Energy & Utilities': 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  'Mortgage & Lending': 'm3 11 9-8 9 8M5 10v11h14V10m-9 11v-6h4v6',
  'Food & Beverage': 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 0-5 4-5 8h5',
  Automotive: 'm5 11 2-5h10l2 5M3 17v-4l2-2h14l2 2v4H3Zm2 0v3m14-3v3M7 14h1m8 0h1',
  Sports: 'M8 4h8v6a4 4 0 0 1-8 0V4Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v6m-4 0h8',
  Finance: 'M4 4v16h16M8 16v-4m4 4V9m4 7V6m4 10V9',
  'Banking & Payments': 'M3 6h18v12H3zM3 10h18M6 15h4',
  Aviation: 'M12 3c1 0 2 1 2 2v5l7 5v2l-7-2v4l2 2h-3l-1-1-1 1H8l2-2v-4l-7 2v-2l7-5V5c0-1 1-2 2-2Z',
  Construction: 'M3 20h18M5 16v-3a7 7 0 0 1 4-6m6 0a7 7 0 0 1 4 6v3M9 11V5h6v6M3 16h18v4H3z',
  'Education & E-Learning': 'm2 9 10-5 10 5-10 5-10-5Zm5 3v5c3 3 7 3 10 0v-5m5-3v7',
  'Oil & Gas': 'M12 2c2 4 7 9 7 13a7 7 0 0 1-14 0c0-4 5-9 7-13Zm-3 14a3 3 0 0 0 3 3',
  Fintech: 'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 10 3-3 2 2 3-3m-5 8h2',
  'Real Estate': 'M3 21h18M5 21V4h10v17m0-10h4v10M8 8h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1',
  Healthcare: 'M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6l-8 8Zm-3-9h6m-3-3v6',
  'Retail & FMCG': 'M5 8h14l1 13H4L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
};

export default function IndustryIcon({ name }) {
  return (
    <svg className="industry-expertise-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
