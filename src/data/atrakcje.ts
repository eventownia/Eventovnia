import type { Film } from './filmy';
import type { Rolka } from './rolki';

export interface Atrakcja {
  slug: string;
  nazwa: string;
  /** Nazwa używana w formularzu */
  formularz: string;
  film?: Film;
  foto: string;
  alt: string;
  haslo: string;
  skrot: string;
  tytul: string;
  opis: string;
  h1: string;
  wstep: string;
  sekcje: { h: string; p: string[]; lista?: string[]; foto?: string; alt?: string; rolka?: Rolka }[];
  /** Pionowe filmy pokazane nad galerią */
  rolki?: Rolka[];
  /** Wpisy z bloga na dole strony (nazwy plików z src/content/blog) */
  porady?: string[];
  faq: { p: string; o: string }[];
  galeria: string[];
}

export const atrakcje: Atrakcja[] = [
  {
    slug: 'skrzypce-i-saksofon',
    nazwa: 'Skrzypce i saksofon',
    formularz: 'Skrzypce',
    film: 'muzyka',
    foto: 'saksofonista-na-scenie',
    alt: 'Saksofonista gra na scenie w niebieskim i czerwonym świetle',
    haslo: 'Muzyk gra razem z DJ-em',
    skrot: 'Skrzypce, saksofon albo oba instrumenty naraz. Muzycy dogrywają na żywo do setu DJ-a, na scenie i wśród gości.',
    tytul: 'Saksofonista i skrzypek na wesele i event, Częstochowa',
    opis: 'Skrzypce i saksofon na żywo do setu DJ-a. Wesela, imprezy firmowe i jubileusze w Częstochowie, Kłobucku, Lublińcu, Radomsku i okolicach.',
    h1: 'Skrzypce i saksofon na żywo',
    wstep: 'Instrumentaliści dopełniają sety DJ-a. To zawodowi muzycy, którzy schodzą ze sceny na parkiet i grają tuż obok gości.',
    sekcje: [
      { h: 'Kiedy instrument na żywo robi największe wrażenie', p: ['Muzyk nie musi grać przez cały wieczór. Najlepiej działa w kilku momentach, które wszyscy zapamiętają.'], lista: ['Powitanie gości i obiad: spokojne, znane melodie w tle.', 'Pierwszy taniec albo otwarcie gali: jeden utwór zagrany na żywo.', 'Wjazd tortu: skrzypce, dym i iskry w jednej scenie.', 'Główny blok taneczny: saksofon lub skrzypce elektryczne dogrywane do klubowych i radiowych hitów.'], foto: 'saksofonistka-i-goscie', alt: 'Saksofonistka gra w środku grupy głośno śpiewających gości' },
      { h: 'Skrzypce czy saksofon?', p: ['Skrzypce elektryczne brzmią energicznie i dobrze wyglądają na zdjęciach. Saksofon jest cieplejszy i świetnie pasuje do kolacji oraz utworów z lat 80. i 90. Oba instrumenty razem dają efekt małego koncertu.', 'Jeśli nie wiecie, co wybrać, napiszcie, jaka to impreza i jakiej muzyki słuchacie. Podpowiemy.'], foto: 'skrzypek-z-bliska', alt: 'Uśmiechnięty skrzypek gra na białych skrzypcach elektrycznych, za nim tańczą goście' },
      { h: 'Gitara i śpiew', p: ['Do składu może dołączyć gitarzysta, który także śpiewa. Kilka znanych utworów wystarczy, żeby śpiewała cała sala.'], foto: 'gitarzysta-i-panna-mloda', alt: 'Panna młoda szarpie struny gitary, a gitarzysta śpiewa' },
    ],
    rolki: ['namiot', 'skrzypce', 'saksofon', 'iskry', 'gitara'],
    porady: ['slub-humanistyczny-krok-po-kroku', 'harmonogram-wesela-godzina-po-godzinie'],
    faq: [
      { p: 'Czy muzyk gra cały wieczór?', o: 'Gra w blokach ustalonych w scenariuszu, na przemian z DJ-em. Dokładny podział ustalamy przed imprezą.' },
      { p: 'Czy możemy poprosić o konkretny utwór?', o: 'Tak. Najlepiej podać go przy ustalaniu szczegółów, żeby muzyk miał czas go przygotować.' },
      { p: 'Czy skrzypce i saksofon mogą zagrać razem?', o: 'Tak, występ w duecie jest możliwy.' },
    ],
    galeria: ['skrzypek-z-para', 'saksofonista-na-calej-sali', 'skrzypek-w-swietle', 'saksofonistka-wsrod-gosci', 'skrzypek-i-gosc', 'skrzypek-i-iskry', 'saksofonista-z-bliska', 'gitarzysta-czarno-biale', 'norbert-i-saksofonistka', 'skrzypek-i-dj', 'dj-i-saksofonista', 'saksofonista-na-parkiecie'],
  },
  {
    slug: 'ciezki-dym',
    nazwa: 'Ciężki dym i iskry',
    formularz: 'Ciężki dym',
    film: 'dym',
    foto: 'pierwszy-taniec-iskry-i-dym',
    alt: 'Para tańczy w ciężkim dymie, za nią fontanny iskier',
    haslo: 'Taniec w chmurach',
    skrot: 'Dym, który trzyma się tuż nad podłogą. Na pierwszy taniec, wjazd tortu albo wejście na scenę.',
    tytul: 'Ciężki dym na pierwszy taniec, Częstochowa i okolice',
    opis: 'Ciężki dym, fontanny iskier i kolorowe miny dymne na wesele i galę. Obsługa na miejscu w Częstochowie i do 100 km wokół. Zapytaj o wolny termin.',
    h1: 'Ciężki dym na pierwszy taniec i wielkie wejście',
    wstep: 'Kamera, muzyka, akcja! Dym unosi się tuż nad parkietem i zakrywa podłogę, a tańczący wyglądają, jakby szli po chmurach.',
    sekcje: [
      { h: 'Do czego go używamy', p: ['Ciężki dym najlepiej wygląda w krótkich, zaplanowanych scenach.'], lista: ['Pierwszy taniec pary.', 'Wjazd tortu, jak z filmu science fiction.', 'Wejście prezesa, jubilata lub gwiazdy wieczoru.', 'Odsłonięcie produktu albo wręczenie nagród na gali.'], rolka: 'taniec' },
      { h: 'Dym i fontanny iskier', p: ['Do dymu można dołożyć wytwornice iskier po bokach parkietu. Razem tworzą tło, które dobrze widać na zdjęciach i filmach nawet w ciemnej sali.'], foto: 'pierwszy-taniec-iskry-i-dym', alt: 'Para tańczy w ciężkim dymie, za nią fontanny iskier' },
      { h: 'Miny dymne w plenerze', p: ['Miny dymne wyrzucają w górę wysokie słupy kolorowego dymu. To dobre tło do zdjęć na trawniku i mocny finał ceremonii w ogrodzie.', 'Efekt trwa krótko, więc wcześniej umawiamy się z fotografem na konkretną chwilę. Miejsce uzgadniamy z obiektem.'], foto: 'miny-dymne-i-pocalunek', alt: 'Para całuje się na trawniku, za nią wysokie słupy różowego i niebieskiego dymu' },
      { h: 'Co trzeba ustalić z salą', p: ['O efekty warto zapytać obiekt przed podpisaniem umowy. Niektóre sale mają czułe czujki dymu albo własne zasady dotyczące iskier. Podpowiemy, o co dokładnie zapytać.'] },
      { h: 'Bańki mydlane', p: ['Bańki mydlane sprawdzają się przy wyjściu z kościoła, na tarasie i w ogrodzie. Dzieci bawią się wśród nich same.'] },
    ],
    porady: ['ciezki-dym-na-pierwszy-taniec', 'harmonogram-wesela-godzina-po-godzinie'],
    faq: [
      { p: 'Czy ciężki dym zasłoni całą salę?', o: 'Nie. Jest chłodny i opada, więc trzyma się przy podłodze, a potem się rozchodzi.' },
      { p: 'Czy dym sprawdzi się w plenerze?', o: 'Najlepszy efekt jest w zamkniętej sali lub namiocie. Na zewnątrz wiatr szybko go rozwiewa.' },
      { p: 'Kto obsługuje urządzenia?', o: 'Nasza ekipa. Uruchamiamy efekt w ustalonym momencie, w rytm muzyki.' },
    ],
    galeria: ['miny-dymne-w-ogrodzie', 'taniec-w-gestym-dymie', 'pierwszy-taniec-w-chmurach', 'para-w-dymie-love', 'taniec-w-dymie', 'tort-iskry-i-dym'],
  },
  {
    slug: 'fotobudka',
    nazwa: 'Fotobudka i fotobudka 360',
    formularz: 'Fotobudka',
    foto: 'fotobudka-360',
    alt: 'Troje gości pozuje na podeście fotobudki 360 z kamerą na obrotowym ramieniu',
    haslo: 'Zdjęcie do kieszeni albo film slow motion',
    skrot: 'Klasyczna fotobudka z wydrukiem na miejscu albo platforma 360, która kręci filmy slow motion i bumerangi.',
    tytul: 'Fotobudka i fotobudka 360 na imprezę, Częstochowa',
    opis: 'Wynajem fotobudki z wydrukiem i fotobudki 360 na wesela, imprezy firmowe i urodziny. Częstochowa, Kłobuck, Lubliniec, Myszków, Radomsko.',
    h1: 'Fotobudka i fotobudka 360',
    wstep: 'Jeden przycisk i eksplozja radości. Goście dostają wydruk od ręki albo krótki film, który od razu trafia na telefon.',
    sekcje: [
      { h: 'Klasyczna fotobudka', p: ['Imprezowa stylizacja, gadżet w rękę, szeroki uśmiech i natychmiastowy wydruk. Zdjęcie można schować do kieszeni albo wkleić do albumu na pamiątkę. Wszystkie zdjęcia dostarczamy także w wersji elektronicznej.'] },
      { h: 'Fotobudka 360', p: ['Goście stają na podeście, a kamera krąży wokół nich. Powstają filmy slow motion, bumerangi i zdjęcia gotowe do wrzucenia do mediów społecznościowych. Do tego dowolne gadżety z naszego zestawu.'], rolka: 'fotobudka' },
      { h: 'Którą wybrać?', p: ['Fotobudka z wydrukiem sprawdza się tam, gdzie goście chcą zabrać coś do domu: na weselach, jubileuszach i urodzinach. Fotobudka 360 najlepiej działa na osiemnastkach i imprezach firmowych, gdzie liczy się film do publikacji.'] },
    ],
    porady: ['harmonogram-wesela-godzina-po-godzinie', 'impreza-firmowa-krok-po-kroku'],
    faq: [
      { p: 'Czy gadżety są w zestawie?', o: 'Tak. Przywozimy rekwizyty, z których goście mogą dowolnie korzystać.' },
      { p: 'Czy dostaniemy zdjęcia w wersji cyfrowej?', o: 'Tak, zdjęcia przekazujemy także elektronicznie.' },
      { p: 'Ile miejsca potrzeba?', o: 'To zależy od modelu i sali. Podajcie nazwę obiektu w zapytaniu, a ustalimy najlepsze miejsce.' },
    ],
    galeria: ['fotobudka-360', 'rekwizyty-do-fotobudki', 'fotobudka-gadzety'],
  },
  {
    slug: 'napisy-love-mr-mrs',
    nazwa: 'Napisy LOVE i MR & MRS',
    formularz: 'Napis LOVE',
    film: 'napisy',
    foto: 'napis-mr-mrs',
    alt: 'Podświetlany napis MR & MRS na scenie, odbity w parkiecie',
    haslo: 'Ciepłe światło, najlepsze zdjęcia',
    skrot: 'Duże, podświetlane litery do sali i do ogrodu. Dekoracja, przy której wszyscy robią zdjęcia.',
    tytul: 'Napis LOVE i MR & MRS, wynajem Częstochowa i okolice',
    opis: 'Wynajem podświetlanych napisów LOVE i MR & MRS na wesele, rocznicę i zaręczyny. Dowóz i montaż w Częstochowie i do 100 km wokół.',
    h1: 'Podświetlane napisy LOVE i MR & MRS',
    wstep: 'Ciepłe, przyjemne światło jako część dekoracji. To właśnie obok napisów fotografowie robią najładniejsze zdjęcia pary.',
    sekcje: [
      { h: 'Gdzie je ustawić', p: ['Napisy sprawdzają się w lokalu i w ogrodzie.'], lista: ['Za parą podczas pierwszego tańca.', 'Przy wejściu na salę jako powitanie.', 'W ogrodzie, na zdjęcia po zachodzie słońca.', 'Obok fotobudki jako gotowe tło.'], foto: 'napis-love-w-lesie', alt: 'Podświetlany napis LOVE na trawie na skraju lasu, obok paprocie' },
      { h: 'Napis i dym w jednym kadrze', p: ['Litery LOVE wystające z chmury ciężkiego dymu to jeden z najczęściej fotografowanych momentów wieczoru. Warto zamówić oba elementy razem.'], foto: 'napis-love', alt: 'Podświetlany napis LOVE nad warstwą ciężkiego dymu' },
    ],
    porady: ['ciezki-dym-na-pierwszy-taniec'],
    faq: [
      { p: 'Czy napisy mogą stać na zewnątrz?', o: 'Tak, przy dobrej pogodzie i z dostępem do prądu.' },
      { p: 'Kto je rozstawia?', o: 'Przywozimy, ustawiamy i zabieramy je sami.' },
    ],
    galeria: ['napis-mr-mrs', 'para-w-dymie-love'],
  },
];
