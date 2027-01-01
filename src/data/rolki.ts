// Pionowe filmy. Każdy ma trzy pliki w public/video: rolka-*.mp4 (krótka pętla bez dźwięku), rolka-*.webp (pierwszy kadr) i rolka-*-dzwiek.mp4 (cała rolka z dźwiękiem, wczytywana po kliknięciu). `url` to strona o tym, co widać, `s` to długość całej rolki w sekundach, `d` to data dodania na stronę.
export const rolki = {
  taniec: { s: 26, n: 'Pierwszy taniec w chmurach', en: 'First dance in the clouds', alt: 'Ustawianie iskier i dymu, a potem pierwszy taniec pary', altEn: 'Setting up sparks and low fog, then the first dance', url: '/atrakcje/ciezki-dym/' },
  parkiet: { s: 61, n: 'Konferansjer wśród gości', en: 'The host among the guests', alt: 'Konferansjer zapowiada, tańczy z gośćmi i rozkręca parkiet', altEn: 'The host announces, dances with the guests and fills the floor', url: '/oferta/dj-na-wesele/' },
  namiot: { s: 37, n: 'Cały skład w namiocie', en: 'The full line-up in a marquee', alt: 'Skrzypek, saksofonistka i gitarzysta grają z DJ-em w szklanym namiocie', altEn: 'Violin, saxophone and guitar with the DJ in a glass marquee', url: '/atrakcje/skrzypce-i-saksofon/' },
  iskry: { s: 35, n: 'Skrzypce, saksofon i iskry', en: 'Violin, saxophone and sparks', alt: 'Skrzypaczka i saksofonistka grają, konferansjer trzyma fontannę iskier', altEn: 'Violinist and saxophonist playing, the host holding a spark fountain', url: '/atrakcje/skrzypce-i-saksofon/' },
  skrzypce: { s: 25, n: 'Skrzypce elektryczne', en: 'Electric violin', alt: 'Skrzypek gra na białych skrzypcach elektrycznych w różowym świetle', altEn: 'Violinist playing a white electric violin in pink light', url: '/atrakcje/skrzypce-i-saksofon/' },
  saksofon: { s: 46, n: 'Saksofon na scenie', en: 'Saxophone on stage', alt: 'Saksofonista gra przy stanowisku DJ-a w fioletowym świetle', altEn: 'Saxophonist by the DJ booth in purple light', url: '/atrakcje/skrzypce-i-saksofon/' },
  gitara: { s: 45, n: 'Gitara i cała sala śpiewa', en: 'Guitar and the whole room singing', alt: 'Gitarzysta gra, a goście śpiewają i unoszą ręce', altEn: 'A guitarist plays while guests sing with their hands up', url: '/atrakcje/skrzypce-i-saksofon/' },
  fotobudka: { s: 19, n: 'Fotobudka 360', en: '360 photo booth', alt: 'Goście w przebraniach pozują na podeście fotobudki 360', altEn: 'Guests in costumes on the 360 photo booth platform', url: '/atrakcje/fotobudka/' },
  miny: { s: 27, d: '2027-01-01', n: 'Miny dymne i taniec w szklanym namiocie', en: 'Coloured smoke and a glass marquee', alt: 'Zielony i biały dym za altaną, wyjście pary w płatkach i pierwszy taniec w dymie', altEn: 'Green and white smoke behind a gazebo, petals, then the first dance in low fog', url: '/atrakcje/miny-dymne-i-banki/' },
} as const;
export type Rolka = keyof typeof rolki;

/** Dane rolek z dźwiękiem dla wyszukiwarki Google. */
export const daneRolek = (lista: Rolka[]) => lista.map((k) => ({
  '@type': 'VideoObject',
  name: `${rolki[k].n}, Eventovnia`,
  description: `${rolki[k].alt}.`,
  thumbnailUrl: `https://eventovnia.com/video/rolka-${k}.webp`,
  contentUrl: `https://eventovnia.com/video/rolka-${k}-dzwiek.mp4`,
  uploadDate: `${'d' in rolki[k] ? rolki[k].d : '2026-12-30'}T19:00:00+01:00`,
  duration: `PT${Math.floor(rolki[k].s / 60)}M${rolki[k].s % 60}S`,
}));
