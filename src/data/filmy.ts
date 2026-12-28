// Klipy w tle. Każdy ma wersję AV1, H.264, pionową na telefon i plakat (pierwsza klatka).
export const filmy = {
  taniec: 'Pierwszy taniec pary w ciężkim dymie, z fontannami iskier',
  muzyka: 'Skrzypek i saksofonistka grają na żywo obok stanowiska DJ-a',
  ekipa: 'Skrzypek, konferansjer i saksofonistka idą w stronę kamery',
  prowadzenie: 'Konferansjer mówi do mikrofonu przy stanowisku DJ-a',
  parkiet: 'Goście tańczą na pełnym parkiecie',
  dym: 'Tort wjeżdża na salę w kłębach ciężkiego dymu',
  napisy: 'Podświetlany napis LOVE na sali weselnej',
  swiatlo: 'Stanowisko DJ-a i ruchome głowy LED',
} as const;
export type Film = keyof typeof filmy;

/** Dane filmu z dźwiękiem dla wyszukiwarki Google. */
export const filmFirmowy = {
  '@type': 'VideoObject',
  name: 'Eventovnia w akcji: DJ, konferansjer i muzyka na żywo na weselu',
  description: 'Minuta z wesela prowadzonego przez Eventovnię: pierwszy taniec w dymie, skrzypce, saksofon, tort i pełny parkiet.',
  thumbnailUrl: 'https://eventovnia.com/og.jpg',
  contentUrl: 'https://eventovnia.com/video/film.mp4',
  uploadDate: '2023-04-19T12:00:00+02:00',
  duration: 'PT58S',
};
