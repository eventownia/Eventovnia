// Klipy w tle. Każdy ma wersję AV1, H.264, osobno nagraną w pionie wersję na telefon (.m) i plakat (pierwsza klatka).
export const filmy = {
  taniec: 'Pierwszy taniec pary w ciężkim dymie, z fontannami iskier',
  muzyka: 'Muzycy grają na żywo obok stanowiska DJ-a',
  ekipa: 'Konferansjer i muzycy na sali weselnej',
  prowadzenie: 'Konferansjer mówi do mikrofonu przy stanowisku DJ-a',
  parkiet: 'Goście tańczą na pełnym parkiecie',
  dym: 'Ciężki dym i iskry na sali weselnej',
  napisy: 'Podświetlany napis LOVE na sali weselnej',
  swiatlo: 'Stanowisko DJ-a w świetle reflektorów',
  sala: 'Goście tańczą w sali podświetlonej na niebiesko i fioletowo',
  miny: 'Zielony i biały dym wystrzela za altaną, para młoda wychodzi wśród płatków',
} as const;
export type Film = keyof typeof filmy;

/** Dane filmu z dźwiękiem dla wyszukiwarki Google. */
export const filmFirmowy = {
  '@type': 'VideoObject',
  name: 'Eventovnia w akcji: DJ, konferansjer i muzyka na żywo na weselu',
  description: 'Minuta z wesela prowadzonego przez Eventovnię: pierwszy taniec w dymie, skrzypce, saksofon, tort i pełny parkiet.',
  thumbnailUrl: 'https://eventovnia.com/video/taniec.webp',
  contentUrl: 'https://eventovnia.com/video/film.mp4',
  uploadDate: '2023-04-19T12:00:00+02:00',
  duration: 'PT58S',
};
