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
