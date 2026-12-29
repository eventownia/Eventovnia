// Jedno miejsce na dane firmy. Zmiana tutaj zmienia całą stronę, stopkę i dane dla Google.
export const firma = {
  nazwa: 'Eventovnia',
  // Rok rozpoczęcia działalności (Norbert, 29.12.2026)
  odRoku: 2016,
  url: 'https://eventovnia.com',
  telefony: [
    { numer: '+48732951995', opis: '732 951 995' },
    { numer: '+48668816580', opis: '668 816 580' },
  ],
  email: 'eventovnia@op.pl',
  // Formularz: ten sam odbiorca co na dotychczasowej stronie.
  formularz: 'https://formspree.io/f/mjvdgedn',
  // Google Analytics 4. Uruchamiany dopiero po zgodzie na cookies.
  analytics: 'G-25F9F4WCJM',
  // DO UZUPEŁNIENIA przez Norberta: pełna nazwa firmy z rejestru i NIP. Dopóki puste, strona ich nie pokazuje.
  daneRejestrowe: '',
  adres: { ulica: 'Kuków 9', kod: '42-160', miejscowosc: 'Krzepice' },
  srodekRegionu: { lat: 50.7965, lon: 19.1241 },
  promienKm: 100,
  social: {
    youtube: 'https://www.youtube.com/@eventovniadjnaweseletechni4952',
    facebook: 'https://www.facebook.com/eventovniapl/',
    instagram: 'https://www.instagram.com/eventovnia/',
    tiktok: 'https://www.tiktok.com/@eventovniadj',
    spotify: 'https://open.spotify.com/playlist/6YROty89Xv5St8dH15mLOo',
  },
  // Adres kanału z najnowszymi postami (https://feeds.behold.so/...). Dopóki pusty, strona pokazuje posty zapisane w projekcie.
  instagramPosty: '',
  opinie: {
    google: { ocena: '4,9', liczba: 62, url: 'https://share.google/6t7AqSKgRjhKs5qvo' },
    weselezklasa: { ocena: '4,96', liczba: 103, url: 'https://www.weselezklasa.pl/eventovnia/' },
    stan: 'grudzień 2026',
  },
} as const;
