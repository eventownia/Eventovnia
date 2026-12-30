// Krótkie, pionowe filmy bez dźwięku: public/video/rolka-*.mp4 i plakat .webp. Każdy prowadzi do strony o tym, co widać.
export const rolki = {
  taniec: { n: 'Pierwszy taniec w chmurach', en: 'First dance in the clouds', alt: 'Ustawianie iskier i dymu, a potem pierwszy taniec pary', altEn: 'Setting up sparks and low fog, then the first dance', url: '/atrakcje/ciezki-dym/' },
  parkiet: { n: 'Konferansjer wśród gości', en: 'The host among the guests', alt: 'Konferansjer zapowiada, tańczy z gośćmi i rozkręca parkiet', altEn: 'The host announces, dances with the guests and fills the floor', url: '/oferta/dj-na-wesele/' },
  namiot: { n: 'Cały skład w namiocie', en: 'The full line-up in a marquee', alt: 'Skrzypek, saksofonistka i gitarzysta grają z DJ-em w szklanym namiocie', altEn: 'Violin, saxophone and guitar with the DJ in a glass marquee', url: '/atrakcje/skrzypce-i-saksofon/' },
  iskry: { n: 'Skrzypce, saksofon i iskry', en: 'Violin, saxophone and sparks', alt: 'Skrzypaczka i saksofonistka grają, konferansjer trzyma fontannę iskier', altEn: 'Violinist and saxophonist playing, the host holding a spark fountain', url: '/atrakcje/skrzypce-i-saksofon/' },
  skrzypce: { n: 'Skrzypce elektryczne', en: 'Electric violin', alt: 'Skrzypek gra na białych skrzypcach elektrycznych w różowym świetle', altEn: 'Violinist playing a white electric violin in pink light', url: '/atrakcje/skrzypce-i-saksofon/' },
  saksofon: { n: 'Saksofon na scenie', en: 'Saxophone on stage', alt: 'Saksofonista gra przy stanowisku DJ-a w fioletowym świetle', altEn: 'Saxophonist by the DJ booth in purple light', url: '/atrakcje/skrzypce-i-saksofon/' },
  gitara: { n: 'Gitara na środku parkietu', en: 'Guitar in the middle of the dance floor', alt: 'Gitarzysta gra na parkiecie obok panny młodej, goście klaszczą', altEn: 'A guitarist playing on the dance floor next to the bride while guests clap', url: '/atrakcje/skrzypce-i-saksofon/' },
  fotobudka: { n: 'Fotobudka 360', en: '360 photo booth', alt: 'Goście w przebraniach pozują na podeście fotobudki 360', altEn: 'Guests in costumes on the 360 photo booth platform', url: '/atrakcje/fotobudka/' },
} as const;
export type Rolka = keyof typeof rolki;
