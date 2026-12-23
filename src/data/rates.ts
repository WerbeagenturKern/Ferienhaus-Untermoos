/**
 * Rates – whole house, up to 10 guests, per night.
 * INCLUDED: final cleaning, bed linen & towels, electricity, heating (incl. wood), Wi-Fi, parking,
 * Alpbachtal Card. EXCLUDED: tourist tax (€3.50 per person 16+ per night), dogs, extra services.
 * Prices per night as in the hosts' feratel price templates (as of 18 Dec 2026). Nebensaison is charged like
 * STANDARD (350) – feratel shows "ab 350 €" (hosts, 23 Dec 2026); former Nebensaison template 280,
 * STANDARD 350 (shown as mid season), Winter-Neben-Saison 490, Sommer-Haupt-Saison 560,
 * Winter-Haupt-Saison 690 – each for 1–10 guests. Keep in sync with feratel.
 * Dates are inclusive arrival nights (from ≤ night ≤ to).
 */
export type SeasonKey = 'low' | 'shoulder' | 'winter' | 'summer' | 'peak';

export const SEASONS: Record<SeasonKey, { rate: number; minNights: number; de: string; en: string; deShort: string; enShort: string }> = {
  low: { rate: 350, minNights: 3, de: 'Nebensaison', en: 'Low season', deShort: 'Nebensaison', enShort: 'Low season' },
  shoulder: { rate: 350, minNights: 4, de: 'Zwischensaison', en: 'Mid season', deShort: 'Zwischensaison', enShort: 'Mid season' },
  winter: { rate: 490, minNights: 5, de: 'Winter-Nebensaison', en: 'Winter low season', deShort: 'Winter-Nebensaison', enShort: 'Winter low season' },
  summer: { rate: 560, minNights: 7, de: 'Sommer-Hauptsaison', en: 'Summer high season', deShort: 'Sommer-Hauptsaison', enShort: 'Summer high season' },
  peak: { rate: 690, minNights: 7, de: 'Winter-Hauptsaison mit Weihnachten, Silvester & Ostern', en: 'Winter high season incl. Christmas, New Year & Easter', deShort: 'Winter-Hauptsaison', enShort: 'Winter high season' },
};

/** Calendar. Anything not covered falls back to 'low'. */
export const CALENDAR: { from: string; to: string; season: SeasonKey }[] = [
  { from: '2026-12-19', to: '2027-01-06', season: 'peak' },
  { from: '2027-01-07', to: '2027-01-29', season: 'winter' },
  { from: '2027-01-30', to: '2027-03-05', season: 'peak' },
  { from: '2027-03-06', to: '2027-03-19', season: 'winter' },
  { from: '2027-03-20', to: '2027-04-05', season: 'peak' },
  { from: '2027-05-21', to: '2027-07-02', season: 'shoulder' },
  { from: '2027-07-03', to: '2027-08-29', season: 'summer' },
  { from: '2027-08-30', to: '2027-10-03', season: 'shoulder' },
  { from: '2027-12-18', to: '2028-01-06', season: 'peak' },
];

export const RULES = {
  shortStay: { belowNights: 3, surcharge: 250 }, // 2-night stays (low season only): + € 250 per stay
  absoluteMinNights: 2,
  dogPerNight: 15, // up to 2 dogs – hosts' edit 18 Dec 2026 (facts: 15 EUR; FAQ edit said 12 'prüfen')
  touristTax: 3.5,
  currency: 'EUR',
};

export const FROM_PRICE = Math.min(...Object.values(SEASONS).map((s) => s.rate));

export const seasonFor = (isoDate: string): SeasonKey => {
  for (const p of CALENDAR) if (isoDate >= p.from && isoDate <= p.to) return p.season;
  return 'low';
};

/** Rows for the public season table (chronological, merged by season). */
export const SEASON_TABLE = [
  { de: '19. Dez. 2026 – 6. Jän. 2027 (Weihnachten & Silvester)', en: '19 Dec 2026 – 6 Jan 2027 (Christmas & New Year)', season: 'peak' },
  { de: '7. – 29. Jän. 2027', en: '7 – 29 Jan 2027', season: 'winter' },
  { de: '30. Jän. – 5. März 2027', en: '30 Jan – 5 Mar 2027', season: 'peak' },
  { de: '6. – 19. März 2027', en: '6 – 19 Mar 2027', season: 'winter' },
  { de: '20. März – 5. Apr. 2027 (Ostern)', en: '20 Mar – 5 Apr 2027 (Easter)', season: 'peak' },
  { de: '6. Apr. – 20. Mai 2027', en: '6 Apr – 20 May 2027', season: 'low' },
  { de: '21. Mai – 2. Juli 2027', en: '21 May – 2 Jul 2027', season: 'shoulder' },
  { de: '3. Juli – 29. Aug. 2027', en: '3 Jul – 29 Aug 2027', season: 'summer' },
  { de: '30. Aug. – 3. Okt. 2027', en: '30 Aug – 3 Oct 2027', season: 'shoulder' },
  { de: '4. Okt. – 17. Dez. 2027', en: '4 Oct – 17 Dec 2027', season: 'low' },
] as const;
