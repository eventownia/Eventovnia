import { firma } from '../config/firma';

// Pytania, które padają przed pierwszym telefonem. Każde ma swoje zdjęcie.
export const watpliwosci: { p: string; o: string; foto: string; alt: string; link: { url: string; tekst: string } }[] = [
  { p: 'DJ czy zespół?', o: 'Nie musicie wybierać. DJ ma pod ręką cały repertuar, a skrzypek i saksofonistka dogrywają na żywo wtedy, gdy ma to zapaść w pamięć.', foto: 'skrzypek-i-iskry', alt: 'Skrzypek gra obok tortu, z tyłu fontanna iskier', link: { url: '/atrakcje/skrzypce-i-saksofon/', tekst: 'Skrzypce i saksofon' } },
  { p: 'Dawno nie byliśmy na weselu. Od czego zacząć?', o: 'Od rozmowy. Miesiąc wcześniej przechodzimy z Wami przez cały wieczór i podpowiadamy, co się sprawdza. W dniu wesela planu pilnuje konferansjer, od powitania chlebem i solą do ostatniego tańca.', foto: 'taniec-w-dymie', alt: 'Para tańczy w dymie, goście stoją wokół parkietu', link: { url: '/oferta/dj-na-wesele/', tekst: 'Jak wygląda wesele z nami' } },
  { p: 'Czy będą krępujące zabawy?', o: 'Nikogo nie wyciągamy na środek na siłę. Zabawy i oczepiny prowadzimy tak, jak ustalimy przed weselem. Wesele bez zabaw też chętnie poprowadzimy.', foto: 'zabawa-pan', alt: 'Kobiety tańczą na parkiecie', link: { url: '/o-nas/', tekst: 'Jak prowadzimy imprezy' } },
  { p: 'Kto decyduje o muzyce?', o: 'Wy i Wasi goście. Podajecie utwory, które muszą się pojawić, i te, których nie chcecie słyszeć. Resztę DJ dobiera, patrząc na parkiet.', foto: 'pelny-parkiet-namiot', alt: 'Tłum gości tańczy w namiocie w świetle reflektorów', link: { url: '#posluchaj', tekst: 'Posłuchaj naszej playlisty' } },
  { p: 'Możemy się najpierw spotkać?', o: 'Pewnie. Umowę podpiszemy online albo osobiście, przy filiżance kawy. Zadzwońcie, a ustalimy miejsce i godzinę.', foto: 'goscie-przy-stoliku', alt: 'Goście rozmawiają przy stoliku', link: { url: `tel:${firma.telefony[0].numer}`, tekst: `Zadzwoń: ${firma.telefony[0].opis}` } },
];
