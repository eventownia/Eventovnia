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
  sekcje: { h: string; p: string[]; lista?: string[]; link?: { href: string; tekst: string }; foto?: string; alt?: string; rolka?: Rolka }[];
  /** Pionowe filmy pokazane nad galerią */
  rolki?: Rolka[];
  /** Wpisy z bloga na dole strony (nazwy plików z src/content/blog) */
  porady?: string[];
  faq: { p: string; o: string; link?: { href: string; tekst: string } }[];
  galeria: string[];
}

export const atrakcje: Atrakcja[] = [
  {
    slug: 'skrzypce-i-saksofon',
    nazwa: 'Skrzypce, saksofon i gitara',
    formularz: 'Skrzypce',
    film: 'muzyka',
    foto: 'saksofonista-na-scenie',
    alt: 'Saksofonista gra na scenie w niebieskim i czerwonym świetle',
    haslo: 'Muzyk gra razem z DJ-em',
    skrot: 'Skrzypek, saksofonistka, gitarzysta albo cały skład. Muzycy dogrywają na żywo do setu DJ-a, na scenie i wśród gości.',
    tytul: 'Skrzypek, saksofonista i gitarzysta na wesele, Częstochowa',
    opis: 'Skrzypce, saksofon i gitara na żywo do setu DJ-a. Wesela, imprezy firmowe i jubileusze w Częstochowie, Kłobucku, Lublińcu i Radomsku.',
    h1: 'Skrzypce, saksofon i gitara na żywo',
    wstep: 'Instrumentaliści dopełniają sety DJ-a. To zawodowi muzycy, którzy schodzą ze sceny na parkiet i grają tuż obok gości.',
    sekcje: [
      { h: 'Kiedy instrument na żywo robi największe wrażenie', p: ['Muzyk nie musi grać przez cały wieczór. Najlepiej działa w kilku momentach, które wszyscy zapamiętają.'], lista: ['Ceremonia i powitanie gości: spokojne, znane melodie w tle.', 'Pierwszy taniec albo otwarcie gali: jeden utwór zagrany na żywo.', 'Wjazd tortu: skrzypce, dym i iskry w jednej scenie.', 'Główny blok taneczny: saksofon lub skrzypce elektryczne dogrywane do klubowych i radiowych hitów.'], foto: 'saksofonistka-i-goscie', alt: 'Saksofonistka gra w środku grupy głośno śpiewających gości' },
      { h: 'Skrzypce czy saksofon?', p: ['Skrzypce elektryczne brzmią energicznie i dobrze wyglądają na zdjęciach. Saksofon jest cieplejszy i świetnie pasuje do kolacji oraz utworów z lat 80. i 90. Oba instrumenty razem dają efekt małego koncertu.', 'Jeśli nie wiecie, co wybrać, napiszcie, jaka to impreza i jakiej muzyki słuchacie. Podpowiemy.'], foto: 'skrzypek-z-bliska', alt: 'Uśmiechnięty skrzypek gra na białych skrzypcach elektrycznych, za nim tańczą goście' },
      { h: 'Gitara i śpiew', p: ['Do składu może dołączyć gitarzysta, który także śpiewa. Przy „Wehikule czasu” ręce w górze ma cała sala.'], foto: 'gitarzysta-w-swiatlach', alt: 'Gitarzysta z pomarańczową gitarą elektryczną na tle okrągłych, ciepłych reflektorów' },
      { h: 'Cały skład naraz', p: ['Skrzypce, saksofon i DJ razem dają efekt małego koncertu. Muzycy wymieniają się solówkami, a między blokami wracają do gości.'], link: { href: '/blog/wesele-w-orchidei/', tekst: 'Zobacz wesele z takim składem' }, foto: 'saksofon-dj-i-skrzypce', alt: 'Saksofonistka, DJ i skrzypaczka przy stanowisku, za nimi okrągłe reflektory' },
    ],
    rolki: ['namiot', 'skrzypce', 'saksofon', 'iskry', 'gitara'],
    porady: ['piosenka-na-pierwszy-taniec', 'wesele-lipowy-dwor', 'harmonogram-wesela-godzina-po-godzinie'],
    faq: [
      { p: 'Czy muzyk gra cały wieczór?', o: 'Gra w blokach ustalonych w scenariuszu, na przemian z DJ-em. Dokładny podział ustalamy przed imprezą.' },
      { p: 'Czy możemy poprosić o konkretny utwór?', o: 'Tak. Najlepiej podać go przy ustalaniu szczegółów, żeby muzyk miał czas go przygotować.' },
      { p: 'Czy skrzypce i saksofon mogą zagrać razem?', o: 'Tak, występ w duecie jest możliwy.' },
    ],
    galeria: ['skrzypek-z-para', 'saksofonista-na-calej-sali', 'trio-w-szklanym-namiocie', 'duet-na-scenie', 'skrzypek-usmiech', 'saksofonistka-w-czerwieni', 'skrzypek-w-swietle', 'gitarzysta-i-panna-mloda', 'norbert-i-fontanna-iskier', 'saksofonistka-wsrod-gosci', 'skrzypek-i-gosc', 'skrzypek-i-iskry', 'saksofonista-z-bliska', 'gitarzysta-czarno-biale', 'norbert-i-saksofonistka', 'skrzypek-i-dj', 'dj-i-saksofonista', 'saksofonista-na-parkiecie'],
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
    opis: 'Ciężki dym i fontanny iskier na pierwszy taniec, wjazd tortu i galę. Obsługa na miejscu w Częstochowie i do 100 km wokół. Zapytaj o wolny termin.',
    h1: 'Ciężki dym na pierwszy taniec i wielkie wejście',
    wstep: 'Kamera, muzyka, akcja! Dym unosi się tuż nad parkietem i zakrywa podłogę, a tańczący wyglądają, jakby szli po chmurach.',
    sekcje: [
      { h: 'Do czego go używamy', p: ['Ciężki dym najlepiej wygląda w krótkich, zaplanowanych scenach.'], lista: ['Pierwszy taniec pary.', 'Wjazd tortu, jak z filmu science fiction.', 'Wejście prezesa, jubilata lub gwiazdy wieczoru.', 'Odsłonięcie produktu albo wręczenie nagród na gali.'], rolka: 'taniec' },
      { h: 'Dym i fontanny iskier', p: ['Do dymu można dołożyć wytwornice iskier po bokach parkietu. Razem tworzą tło, które dobrze widać na zdjęciach i filmach nawet w ciemnej sali.'], foto: 'pierwszy-taniec-obrot', alt: 'Panna młoda wiruje w tańcu, suknia unosi się nad gęstym, białym dymem' },
      { h: 'W sali, w stodole i w namiocie', p: ['Dym potrzebuje miejsca bez przeciągów. Dobrze wypada w klasycznej sali, w drewnianych wnętrzach i w zamkniętym namiocie, także przeszklonym.'], foto: 'taniec-w-szklanym-namiocie', alt: 'Pan młody przechyla pannę młodą w tańcu, wokół nich gęsty biały dym w przeszklonym namiocie' },
      { h: 'Co trzeba ustalić z salą', p: ['O efekty warto zapytać obiekt przed podpisaniem umowy. Niektóre sale mają czułe czujki dymu albo własne zasady dotyczące iskier. Podpowiemy, o co dokładnie zapytać.'] },
      { h: 'Efekty na zewnątrz', p: ['W ogrodzie wiatr szybko rozwiewa ciężki dym. Na ceremonię i zdjęcia w plenerze lepsze są kolorowe miny dymne albo bańki mydlane.'], link: { href: '/atrakcje/miny-dymne-i-banki/', tekst: 'Zobacz miny dymne i bańki' } },
    ],
    porady: ['ciezki-dym-na-pierwszy-taniec', 'piosenka-na-pierwszy-taniec', 'harmonogram-wesela-godzina-po-godzinie'],
    faq: [
      { p: 'Czy ciężki dym zasłoni całą salę?', o: 'Nie. Jest chłodny i opada, więc trzyma się przy podłodze, a potem się rozchodzi.' },
      { p: 'Czy dym sprawdzi się w plenerze?', o: 'Najlepszy efekt jest w zamkniętej sali lub namiocie. Na zewnątrz wiatr szybko go rozwiewa.' },
      { p: 'Kto obsługuje urządzenia?', o: 'Nasza ekipa. Uruchamiamy efekt w ustalonym momencie, w rytm muzyki.' },
    ],
    galeria: ['pierwszy-taniec-obrot', 'pierwszy-taniec-pocalunek', 'taniec-w-gestym-dymie', 'taniec-w-szklanym-namiocie', 'taniec-na-drewnianej-sali', 'pierwszy-taniec-w-chmurach', 'para-w-dymie-love', 'taniec-w-dymie', 'tort-iskry-i-dym'],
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
      { h: 'Klasyczna fotobudka', p: ['Imprezowa stylizacja, gadżet w rękę, szeroki uśmiech i natychmiastowy wydruk. Zdjęcie można schować do kieszeni albo wkleić do albumu na pamiątkę. Wszystkie zdjęcia dostarczamy także w wersji elektronicznej.'], foto: 'rekwizyty-do-fotobudki', alt: 'Tabliczki z napisami i kolorowe rekwizyty do fotobudki' },
      { h: 'Fotobudka 360', p: ['Goście stają na podeście, a kamera krąży wokół nich. Powstają filmy slow motion, bumerangi i zdjęcia gotowe do wrzucenia do mediów społecznościowych. Do tego dowolne gadżety z naszego zestawu.'], rolka: 'fotobudka' },
      { h: 'Którą wybrać?', p: ['Fotobudka z wydrukiem sprawdza się tam, gdzie goście chcą zabrać coś do domu: na weselach, jubileuszach i urodzinach. Fotobudka 360 najlepiej działa na osiemnastkach i imprezach firmowych, gdzie liczy się film do publikacji.'] },
    ],
    porady: ['osiemnastka-jak-zaplanowac', 'zabawy-na-wesele', 'impreza-firmowa-krok-po-kroku'],
    faq: [
      { p: 'Czy gadżety są w zestawie?', o: 'Tak. Przywozimy rekwizyty, z których goście mogą dowolnie korzystać.' },
      { p: 'Czy dostaniemy zdjęcia w wersji cyfrowej?', o: 'Tak, zdjęcia przekazujemy także elektronicznie.' },
      { p: 'Ile miejsca potrzeba?', o: 'To zależy od modelu i sali. Podajcie nazwę obiektu w zapytaniu, a ustalimy najlepsze miejsce.' },
    ],
    galeria: ['fotobudka-360', 'fotobudka-360-przebrania', 'rekwizyty-do-fotobudki', 'fotobudka-gadzety'],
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
  {
    slug: 'dekoracja-swiatlem',
    nazwa: 'Dekoracja światłem',
    formularz: 'Dekoracja światłem',
    film: 'sala',
    foto: 'swiatlo-fioletowa-sala',
    alt: 'Skrzypaczka gra na parkiecie, sufit i zasłony podświetlone na niebiesko i różowo',
    haslo: 'Ta sama sala, inny klimat',
    skrot: 'Gasimy zwykłe lampy i podświetlamy ściany, kolumny i sufit. Ta sama sala wygląda zupełnie inaczej.',
    tytul: 'Dekoracja światłem na wesele, Częstochowa i okolice',
    opis: 'Podświetlenie ścian, kolumn i sufitu na wesele, galę i urodziny. Kolor dobrany do dekoracji. Częstochowa, Kłobuck, Lubliniec i do 100 km wokół.',
    h1: 'Dekoracja sali światłem',
    wstep: 'Zwykłe lampy świecą na wszystko tak samo. Wyłączamy je i oświetlamy to, co w sali najładniejsze.',
    sekcje: [
      { h: 'Co można podświetlić', p: ['Nie trzeba świecić wszędzie naraz. Wystarczy kilka dobrze wybranych miejsc.'], lista: ['Ściany i kolumny: światło z dołu podkreśla ich kształt.', 'Sufit albo dach namiotu: jasna tkanina dobrze przyjmuje kolor.', 'Stół pary: spokojne światło, przy którym wychodzą ładne zdjęcia.', 'Parkiet i scena: tu światło może zmieniać się w rytm muzyki.'], foto: 'swiatlo-fioletowa-sala', alt: 'Skrzypaczka gra na parkiecie, sufit i zasłony podświetlone na niebiesko i różowo' },
      { h: 'Inne światło do obiadu, inne do tańca', p: ['Przy obiedzie najlepiej sprawdza się światło ciepłe i spokojne. Goście dobrze się widzą, a jedzenie wygląda tak, jak powinno.', 'Kiedy zaczyna się taniec, przechodzimy na mocniejsze kolory. Od razu wiadomo, że pora wstać od stołu.'], foto: 'dj-w-niebieskim-swietle', alt: 'DJ przy stanowisku w niebieskim świetle, nad nim ciepłe lampy' },
      { h: 'Jak dobrać kolor', p: ['Zacznijcie od kwiatów, zaproszeń albo sukienek druhen. Jeden lub dwa kolory wyglądają lepiej niż cała tęcza.', 'Nie możecie się zdecydować? Wyślijcie nam zdjęcie sali, a podpowiemy, co będzie pasowało.'] },
      { h: 'O co zapytać w sali', p: ['Cztery krótkie pytania do managera obiektu oszczędzą nam wszystkim niespodzianek.'], lista: ['Czy główne oświetlenie da się wyłączyć albo przyciemnić?', 'Gdzie są gniazdka i czy są na osobnych obwodach?', 'Czy sala ma już własne światło dekoracyjne?', 'Od której godziny możemy wejść z montażem?'] },
      { h: 'Światło i ciężki dym', p: ['Kolor najmocniej widać w dymie. Podświetlona chmura nad parkietem robi z pierwszego tańca scenę z filmu.'], link: { href: '/atrakcje/ciezki-dym/', tekst: 'Zobacz ciężki dym i iskry' }, foto: 'taniec-w-dymie-i-konfetti', alt: 'Pierwszy taniec w chmurze dymu, z góry sypie się białe konfetti, sala w niebieskim świetle' },
    ],
    porady: ['harmonogram-wesela-godzina-po-godzinie', 'osiemnastka-jak-zaplanowac', 'impreza-firmowa-krok-po-kroku'],
    faq: [
      { p: 'Czy światło wystarczy zamiast innych dekoracji?', o: 'W prostej sali potrafi zrobić większość efektu. Najlepiej wygląda jednak razem z kwiatami i jasnymi tkaninami.' },
      { p: 'Czy kolor można zmieniać w trakcie imprezy?', o: 'Tak. Przed imprezą ustalamy, jakie kolory mają być przy obiedzie, przy pierwszym tańcu i podczas zabawy.' },
      { p: 'Czy efekt widać w dzień?', o: 'Słabo, bo słońce wygrywa z każdym reflektorem. W jasnej sali albo w namiocie światło zaczyna działać po zachodzie słońca. Latem warto zaplanować na tę porę pierwszy długi blok taneczny.' },
      { p: 'Kiedy montujecie oświetlenie?', o: 'Przed przyjazdem gości, razem z nagłośnieniem. Godzinę ustalamy z salą.' },
    ],
    galeria: ['goscie-w-niebieskim-swietle', 'swiatlo-fioletowa-sala', 'panna-mloda-w-fiolecie', 'dj-w-niebieskim-swietle', 'pelny-parkiet-namiot', 'duet-na-scenie', 'taniec-w-dymie-i-konfetti', 'dj-noca-w-namiocie', 'stanowisko-na-scenie'],
  },
  {
    slug: 'miny-dymne-i-banki',
    nazwa: 'Miny dymne i bańki',
    formularz: 'Miny dymne',
    film: 'miny',
    foto: 'miny-dymne-i-pocalunek',
    alt: 'Para całuje się na trawniku, za nią wysokie słupy różowego i niebieskiego dymu',
    haslo: 'Kolor w plenerze',
    skrot: 'Wysokie słupy kolorowego dymu na finał ceremonii i bańki mydlane do ogrodu. Dwa efekty na świeże powietrze.',
    tytul: 'Miny dymne i bańki mydlane na wesele, Częstochowa',
    opis: 'Kolorowe miny dymne na finał ceremonii i zdjęcia w plenerze oraz bańki mydlane na wyjście z kościoła i do ogrodu. Częstochowa i do 100 km wokół.',
    h1: 'Miny dymne i bańki mydlane w plenerze',
    wstep: 'Nagły wybuch koloru za plecami pary albo setki baniek przy wyjściu z kościoła. Goście się tego nie spodziewają.',
    sekcje: [
      { h: 'Kolorowy dym na finał ceremonii', p: ['Miny dymne wyrzucają w górę wysokie słupy kolorowego dymu. Widać je z daleka, także z drona.'], lista: ['Po przysiędze, gdy para unosi ręce pod altaną lub łukiem.', 'Przed salą, zanim goście wejdą do środka.', 'Na trawniku, tylko dla Was i fotografa.'], rolka: 'miny' },
      { h: 'Jeden moment, jedno zdjęcie', p: ['Efekt trwa krótko, więc wcześniej umawiamy się z fotografem i kamerzystą na konkretną chwilę. Wy stoicie tyłem do dymu, uśmiechacie się i nie musicie robić nic więcej.', 'Na naszych zdjęciach jest dym różowy, niebieski, pomarańczowy i zielony z białym. O kolory zapytajcie przy rezerwacji.'], foto: 'miny-dymne-nad-altana', alt: 'Widok z góry: zielony i biały dym wystrzela wachlarzem za altaną, przed nią para i goście' },
      { h: 'Bańki mydlane', p: ['Bańki są spokojniejsze i trwają dłużej. Sprawdzają się tam, gdzie kolorowy dym byłby za mocny.'], lista: ['Wyjście z kościoła lub urzędu, zamiast ryżu i płatków.', 'Pierwszy taniec na tarasie.', 'Popołudnie w ogrodzie: dzieci bawią się wśród baniek same, a dorośli mają chwilę na rozmowę.'] },
      { h: 'Co ustalić wcześniej', p: ['Oba efekty zależą od miejsca i pogody, więc warto pomyśleć o nich przed dniem imprezy.'], lista: ['Zgoda właściciela: miny dymne uzgadniamy z obiektem.', 'Wiatr: ustawiamy się tak, żeby dym szedł od gości, a nie na nich.', 'Odległość: daleko od aut, namiotu i suchej trawy.', 'Jasne ubrania: kolorowy dym może zostawić ślad, dlatego para stoi w bezpiecznej odległości.'] },
      { h: 'A jeśli będzie padać?', p: ['Dobrze mieć plan B pod dachem. W sali i w zamkniętym namiocie podobne wrażenie robi ciężki dym z fontannami iskier.'], link: { href: '/atrakcje/ciezki-dym/', tekst: 'Zobacz ciężki dym i iskry' }, foto: 'taniec-w-szklanym-namiocie', alt: 'Pan młody przechyla pannę młodą w tańcu, wokół nich gęsty biały dym w przeszklonym namiocie' },
    ],
    porady: ['slub-humanistyczny-krok-po-kroku', 'ciezki-dym-na-pierwszy-taniec'],
    faq: [
      { p: 'Czy miny dymne można odpalić w sali?', o: 'Nie, to efekt tylko na zewnątrz. W środku zastępuje je ciężki dym.' },
      { p: 'Kto je odpala?', o: 'Nasza ekipa. Wy i goście stoicie w bezpiecznym miejscu, które wskazujemy wcześniej.' },
      { p: 'Czy bańki mydlane nadają się do sali?', o: 'Polecamy je na zewnątrz. Na gładkim parkiecie mogą zostawić śliski ślad, a to niedobre połączenie z tańcem.' },
      { p: 'Czy można zamówić oba efekty?', o: 'Tak. Na przykład bańki przy wyjściu z ceremonii, a miny dymne chwilę później, do zdjęć.' },
    ],
    galeria: ['miny-dymne-para-pod-altana', 'miny-dymne-i-pocalunek', 'miny-dymne-nad-altana', 'miny-dymne-w-ogrodzie', 'para-w-platkach', 'slub-pocalunek-pod-kwiatami'],
  },
];
