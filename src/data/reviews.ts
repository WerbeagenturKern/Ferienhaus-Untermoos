/**
 * Guest reviews on the home page (DE/EN). Real guest reviews since 18 Dec 2026.
 *
 * `sample: true` marks placeholder texts for the design preview. They show a visible "Beispiel" / "Sample" tag
 * and are left out of every hosted build (Cloudflare Pages and other CI builds set CF_PAGES or CI), so they can
 * never go live by accident – fake reviews are unlawful in the EU. Replace them with real reviews (with the
 * guest's consent) and drop the flag; without real reviews the section is simply not shown.
 * Never add placeholder reviews or a star rating to the JSON-LD.
 */
export interface Review {
  stars: 1 | 2 | 3 | 4 | 5;
  sample?: boolean;
  de: { text: string; who: string };
  en: { text: string; who: string };
}

/** Samples only in local builds (the preview); SHOW_SAMPLE_REVIEWS=1 forces them on. */
export const SHOW_SAMPLES = process.env.SHOW_SAMPLE_REVIEWS === '1' || !(process.env.CI || process.env.CF_PAGES);

/** Overall guest score (hosts' booking-platform dashboard, 18 Dec 2026). The platform is deliberately not named on the site. */
export const RATING = { score: 4.5, count: 37 };

/** Real guest reviews (hosts' booking-platform dashboard, 18 Dec 2026), names shortened to an initial.
 *  The texts by Herr B. and Herr D. are the platform's German translations of the originals. */
export const REVIEWS: Review[] = [
  {
    stars: 5,
    de: { text: 'Wir hatten einen wunderschönen Urlaub in diesem urigen Bauernhaus. Es hat uns an nichts gefehlt. Unsere Gastgeber sind total liebe und nette Menschen. Wir hatten fantastisches Wetter und die Gegend lädt zu täglichen Ausflügen ein. Einfach traumhaft, gern wieder.', who: 'Herr R. · Mai 2026' },
    en: { text: 'We had a wonderful holiday in this rustic farmhouse. We lacked nothing. Our hosts are truly kind and lovely people. We had fantastic weather and the area invites you out on trips every day. Simply a dream – we’d love to come back.', who: 'Mr R. · May 2026 · translated from German' },
  },
  {
    stars: 5,
    de: { text: 'Das Haus ist sehr authentisch, wunderschön gelegen und komplett ausgestattet. Wanderer und Radfahrer werden die herrliche Natur und die Ruhe sicherlich genießen. Die Gastgeberin ist überaus nett und hilfsbereit.', who: 'Herr B. · April 2026' },
    en: { text: 'The house is very authentic, beautifully located and fully equipped. Hikers and cyclists will certainly enjoy the glorious nature and the peace. The hostess is extremely kind and helpful.', who: 'Mr B. · April 2026 · translated' },
  },
  {
    stars: 5,
    de: { text: 'Wir waren begeistert! Dieses alte Haus hat eine unglaubliche Atmosphäre, überall gibt es viele interessante Details zu entdecken, auch die Kinder waren total begeistert! Die Hausherrin war sehr freundlich. Wir können es absolut empfehlen!', who: 'Herr D. · Februar 2026' },
    en: { text: 'We were thrilled! This old house has an incredible atmosphere, with interesting details to discover everywhere, and the children loved it too! The lady of the house was very friendly. We can absolutely recommend it!', who: 'Mr D. · February 2026 · translated' },
  },
  {
    stars: 5,
    de: { text: 'Sehr freundliche und hilfsbereite Gastgeber. Super schönes altes Bauernhaus mit allem ausgestattet, was man so braucht!', who: 'Familie T. · Jänner 2025' },
    en: { text: 'Very friendly and helpful hosts. A super lovely old farmhouse with everything you need!', who: 'The T. family · January 2025 · translated from German' },
  },
];
