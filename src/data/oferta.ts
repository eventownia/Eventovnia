import type { Film } from './filmy';
import type { Rolka } from './rolki';

export interface Okazja {
  slug: string;
  nazwa: string;
  formularz: string;
  /** Bez filmu na górze strony jest zdjęcie `foto`. */
  film?: Film;
  foto: string;
  alt: string;
  tytul: string;
  opis: string;
  h1: string;
  wstep: string;
  skrot: string;
  gdzie?: string;
  sekcje: { h: string; p: string[]; lista?: string[]; link?: { href: string; tekst: string }; foto?: string; alt?: string; rolka?: Rolka }[];
  /** Wpisy z bloga pod pytaniami (nazwy plików z src/content/blog) */
  porady?: string[];
  faq: { p: string; o: string; link?: { href: string; tekst: string } }[];
}

export const okazje: Okazja[] = [
  {
    slug: 'dj-na-wesele',
    nazwa: 'Wesele',
    formularz: 'Wesele',
    film: 'taniec',
    foto: 'para-w-szpalerze',
    alt: 'Para młoda wchodzi na salę, a goście w szpalerze przybijają jej piątki',
    tytul: 'DJ i wodzirej na wesele, Częstochowa i okolice',
    opis: 'DJ, konferansjer, skrzypce i saksofon na wesele. Częstochowa, Kłobuck, Lubliniec, Myszków, Radomsko i okolice. Także po angielsku i niemiecku.',
    h1: 'DJ i konferansjer na wesele',
    wstep: 'Prowadzimy wesela od powitania gości do ostatniej piosenki. Bez krępujących zabaw i bez gotowych playlist.',
    skrot: 'Od powitania chlebem i solą do ostatniego tańca.',
    sekcje: [
      { h: 'DJ i konferansjer: solo albo w duecie', p: ['Standardowo jedna osoba gra i prowadzi wesele: dba o muzykę, zapowiedzi, zabawy i plan wieczoru. Na życzenie przyjeżdżamy w duecie, czyli DJ i osobny konferansjer.', 'Duet polecamy na wesela międzynarodowe, na przyjęcia w dwóch salach i wtedy, gdy chcecie więcej zabaw i konkursów.', 'Do składu możecie dodać skrzypka, saksofonistkę lub gitarzystę. Grają na żywo podczas obiadu, pierwszego tańca i w głównych blokach tanecznych.'], foto: 'saksofonistka-wsrod-gosci', alt: 'Konferansjer i goście klaszczą nad głowami, w środku gra saksofonistka' },
      { h: 'Zabawy w granicach dobrego smaku', p: ['„Jaka to melodia”, Y.M.C.A. i tańce integracyjne potrafią ruszyć z miejsc trzy pokolenia. Nikogo nie wyciągamy na siłę i nie stawiamy w niezręcznej sytuacji. Jeśli wolicie wesele bez zabaw, też je poprowadzimy.'], link: { href: '/blog/zabawy-na-wesele/', tekst: '6 zabaw, które się sprawdzają' }, foto: 'skrzynka-z-logo', alt: 'Dwóch gości trzyma świecącą, drewnianą skrzynkę z logo Eventovni, w powietrzu lecą złote konfetti' },
      { h: 'Wesele polsko-angielskie i międzynarodowe', p: ['Wesela międzynarodowe to nasza specjalność. Prowadzimy je po polsku i angielsku, a także po niemiecku i hiszpańsku. Zapowiedzi i zabawy tłumaczymy na bieżąco, żeby goście z obu stron bawili się razem.'], foto: 'para-i-ekipa', alt: 'Para młoda pozuje z konferansjerem i saksofonistą' },
      { h: 'Jak ustalamy przebieg wesela', p: ['Miesiąc przed weselem omawiamy scenariusz i wszystkie szczegóły.'], lista: ['Godziny: przyjazd, obiad, pierwszy taniec, tort, oczepiny.', 'Muzyka: utwory obowiązkowe i te, których nie chcecie usłyszeć.', 'Goście: kto przyjeżdża z zagranicy i w jakim języku mówi.', 'Efekty: dym, iskry, światło, napisy i fotobudka, w uzgodnieniu z salą.'] },
    ],
    porady: ['harmonogram-wesela-godzina-po-godzinie', 'jak-wybrac-dja-na-wesele', 'piosenka-na-pierwszy-taniec', 'wesele-polsko-angielskie'],
    faq: [
      { p: 'Czy przyjeżdżacie poza Częstochowę?', o: 'Tak. Skupiamy się na okolicy do 100 km, na przykład na Kłobucku, Lublińcu, Zawierciu, Wieluniu i Opolu. Po uzgodnieniu gramy w całej Polsce i za granicą.' },
      { p: 'Jak rezerwuje się termin?', o: 'Podpisujemy umowę online lub osobiście. Zadatek przy podpisaniu wynosi 1000 zł.' },
      { p: 'Czy poprowadzicie też samą ceremonię ślubną?', o: 'Tak. Norbert organizuje i prowadzi śluby humanistyczne, a po ceremonii ta sama ekipa zostaje na weselu.', link: { href: '/oferta/slub-humanistyczny/', tekst: 'Jak wygląda ślub humanistyczny' } },
      { p: 'Ile godzin gracie?', o: 'Pierwszy dzień wesela obejmuje 11 godzin pracy, a poprawiny do 5 godzin. Jeśli goście chcą bawić się dalej, gramy dłużej za dopłatą.' },
      { p: 'Czy dojazd i nocleg są wliczone?', o: 'Dojazd liczymy osobno, według kilometrów. Jeśli sala jest dalej niż 50 km od nas, potrzebujemy też noclegu.' },
      { p: 'Od czego zależy cena?', o: 'Od daty, liczby godzin, składu ekipy, dojazdu i atrakcji. Napiszcie, kiedy i gdzie jest wesele, a przygotujemy propozycję.', link: { href: '/blog/od-czego-zalezy-cena-dja-na-wesele/', tekst: 'Co składa się na cenę DJ-a' } },
      { p: 'Czy możemy ustalić listę piosenek?', o: 'Tak. Podajecie utwory, które muszą się pojawić, oraz te, których nie chcecie. Resztę DJ dobiera do gości na sali.' },
      { p: 'Czym różni się DJ od wodzireja?', o: 'DJ gra muzykę, a wodzirej lub konferansjer prowadzi wieczór: zapowiada, zaprasza do tańca i pilnuje planu. U nas może to robić jedna osoba albo duet.' },
    ],
  },
  {
    slug: 'slub-humanistyczny',
    nazwa: 'Ślub humanistyczny',
    formularz: 'Ślub humanistyczny',
    foto: 'slub-pocalunek-pod-kwiatami',
    alt: 'Para całuje się pod łukiem z białych kwiatów, obok Norbert z mikrofonem',
    tytul: 'Ślub humanistyczny, Częstochowa i okolice',
    opis: 'Organizujemy i prowadzimy śluby humanistyczne w plenerze i na sali. Własna przysięga, muzyka na żywo, nagłośnienie. Częstochowa i do 100 km wokół.',
    h1: 'Ślub humanistyczny',
    wstep: 'Ceremonia o Was, w miejscu, które sami wybierzecie. Pomagamy ją zorganizować, a Norbert ją prowadzi.',
    skrot: 'Wasza historia, własna przysięga, wybrane miejsce.',
    gdzie: 'Gdzie prowadzimy ceremonie',
    sekcje: [
      { h: 'Norbert, Wasz mistrz ceremonii', p: ['Ślub humanistyczny nie ma jednego wzoru. Sami decydujecie, gdzie się odbędzie, kto zabierze głos i co sobie powiecie.', 'Norbert na co dzień prowadzi wesela, więc umie mówić do ludzi i pilnować planu. Podczas ceremonii najważniejsza jest jednak Wasza historia.'], foto: 'norbert-prowadzi-ceremonie', alt: 'Norbert z mikrofonem czyta podczas ceremonii w ogrodzie, obok stoją druhny w błękitnych sukniach' },
      { h: 'Co ustalamy przed ceremonią', p: ['Spotykamy się wcześniej i razem układamy przebieg.'], lista: ['Miejsce: ogród, sala, taras albo polana, za zgodą właściciela.', 'Wasza historia: jak się poznaliście i o czym chcecie opowiedzieć gościom.', 'Przysięga: napisana przez Was, prosta albo z humorem.', 'Bliscy: kto prowadzi pannę młodą, podaje obrączki lub mówi kilka słów.', 'Muzyka: na wejście, przy obrączkach i na wyjście.'], foto: 'slub-przysiega', alt: 'Para młoda stoi naprzeciw siebie podczas ceremonii, w tle Norbert z mikrofonem' },
      { h: 'Muzyka na żywo i dobry dźwięk', p: ['Na wejście i przy obrączkach mogą zagrać skrzypce, saksofon lub gitara. Przywozimy nagłośnienie i mikrofon, żeby przysięgę usłyszał też ostatni rząd.', 'Na wyjście możecie dodać bańki mydlane albo kolorowy dym.'], link: { href: '/atrakcje/miny-dymne-i-banki/', tekst: 'Zobacz miny dymne i bańki' }, foto: 'slub-przed-dworem', alt: 'Norbert mówi do mikrofonu, para obejmuje się pod łukiem z kwiatów przed dworem' },
      { h: 'Od ceremonii do wesela z jedną ekipą', p: ['Po ceremonii ta sama ekipa może poprowadzić wesele. Macie jedną osobę do kontaktu i jeden plan dnia, bez przekazywania ustaleń między firmami.'], foto: 'zimne-ognie', alt: 'Para młoda i goście z zimnymi ogniami w ogrodzie nocą' },
      { h: 'Co z formalnościami w urzędzie', p: ['Ślub humanistyczny nie ma w Polsce skutków prawnych. Żeby być małżeństwem także w świetle prawa, trzeba osobno wziąć ślub w urzędzie stanu cywilnego.', 'Wiele par robi to wcześniej, w wąskim gronie, a gości zaprasza na ceremonię humanistyczną.'] },
    ],
    porady: ['slub-humanistyczny-krok-po-kroku', 'harmonogram-wesela-godzina-po-godzinie', 'wesele-polsko-angielskie'],
    faq: [
      { p: 'Czy ślub humanistyczny jest ważny prawnie?', o: 'Nie. To uroczystość symboliczna. Małżeństwo w świetle prawa zawiera się osobno, na przykład w urzędzie stanu cywilnego, przed ceremonią albo po niej.' },
      { p: 'Gdzie może się odbyć ceremonia?', o: 'W miejscu, które wybierzecie: w ogrodzie, na sali, na tarasie. Potrzebna jest zgoda właściciela i prąd do nagłośnienia. Przy ceremonii w plenerze warto mieć też plan na deszcz.' },
      { p: 'Ile trwa ceremonia?', o: 'Zwykle od 20 do 45 minut. Zależy to od liczby osób, które zabierają głos, i od muzyki.', link: { href: '/blog/slub-humanistyczny-krok-po-kroku/', tekst: 'Przebieg ceremonii krok po kroku' } },
      { p: 'Czy możemy sami napisać przysięgę?', o: 'Tak, i do tego zachęcamy. Jeśli nie wiecie, jak zacząć, podpowiemy.' },
      { p: 'Czy możemy zamówić samą ceremonię, bez wesela?', o: 'Napiszcie, czego potrzebujecie. Zakres dopasujemy do Waszych planów.' },
    ],
  },
  {
    slug: 'urodziny-i-osiemnastki',
    nazwa: 'Urodziny lub osiemnastka',
    formularz: 'Urodziny',
    film: 'parkiet',
    foto: 'pelny-parkiet-namiot',
    alt: 'Tłum gości tańczy w namiocie w świetle reflektorów',
    tytul: 'DJ na 18, urodziny i jubileusz, Częstochowa i okolice',
    opis: 'DJ na osiemnastkę, okrągłe urodziny i rocznicę. Światło, fotobudka 360 i muzyka dobrana do gości. Częstochowa, Radomsko, Kłobuck, Lubliniec.',
    h1: 'DJ na osiemnastkę, urodziny i jubileusz',
    wstep: 'Osiemnastka i sześćdziesiątka to dwie różne imprezy. Do każdej dobieramy inną muzykę, tempo i atrakcje.',
    skrot: 'Osiemnastka, czterdziestka, złote gody.',
    sekcje: [
      { h: 'DJ na osiemnastkę', p: ['Przed imprezą pytamy, czego słucha jubilat i jego znajomi. Gramy aktualne hity, a dla rodziny zostawiamy blok, przy którym zatańczą też rodzice i dziadkowie.', 'Najczęściej dokładamy fotobudkę 360, bo filmy slow motion od razu trafiają do sieci.'], foto: 'fotobudka-360', alt: 'Goście na podeście fotobudki 360' },
      { h: 'Okrągłe urodziny i rocznice', p: ['Przy czterdziestce, pięćdziesiątce i złotych godach ważne są wspomnienia. Wplatamy utwory z młodości jubilatów, prowadzimy życzenia i toasty, a jeśli chcecie, dodajemy skrzypce lub saksofon do kolacji.'], foto: 'dj-i-saksofonistka', alt: 'DJ i saksofonistka pozują przy konsolecie' },
      { h: 'W lokalu, w namiocie i w ogrodzie', p: ['Przywozimy nagłośnienie i światło dopasowane do miejsca. W mniejszej sali wystarczy skromniejszy zestaw, więc powiedzcie nam, ile osób zapraszacie.'], link: { href: '/atrakcje/dekoracja-swiatlem/', tekst: 'Jak światło zmienia salę' }, foto: 'limbo', alt: 'Gość przechodzi pod liną podczas zabawy limbo' },
    ],
    porady: ['osiemnastka-jak-zaplanowac', 'zabawy-na-wesele'],
    faq: [
      { p: 'Czy gracie na mniejszych imprezach?', o: 'Tak. Podajcie liczbę gości i miejsce, a dobierzemy odpowiedni skład i sprzęt.' },
      { p: 'Czy jubilat może sam ułożyć listę piosenek?', o: 'Tak. Najlepiej przesłać link do playlisty przed imprezą.' },
      { p: 'Czy prowadzicie zabawy na osiemnastkach?', o: 'Tak, jeśli jubilat tego chce. Wszystko ustalamy wcześniej.' },
    ],
  },
  {
    slug: 'imprezy-firmowe',
    nazwa: 'Impreza firmowa',
    formularz: 'Impreza firmowa',
    film: 'swiatlo',
    foto: 'sala-metalurgia',
    alt: 'Przemysłowa sala ze sceną i stanowiskiem DJ-a',
    tytul: 'DJ i konferansjer na imprezę firmową, Częstochowa',
    opis: 'Prowadzenie, muzyka, nagłośnienie i światło na galę, jubileusz firmy i imprezę integracyjną. Częstochowa, Lubliniec, Myszków, Radomsko, okolice.',
    h1: 'DJ i konferansjer na imprezę firmową',
    wstep: 'Gala, jubileusz, wigilia firmowa albo integracja po pracy. Prowadzimy część oficjalną, a potem zamieniamy ją w dobrą zabawę.',
    skrot: 'Gala, jubileusz, wigilia firmowa, integracja.',
    sekcje: [
      { h: 'Jedna ekipa na część oficjalną i zabawę', p: ['Konferansjer zapowiada przemówienia, nagrody i gości. DJ dba o podkłady, mikrofony i płynne przejścia. Po części oficjalnej ta sama ekipa otwiera parkiet, więc nie ma przerwy na zmianę zespołu.'], foto: 'scena-w-namiocie', alt: 'Scena w namiocie z reflektorami i stanowiskiem DJ-a' },
      { h: 'Goście z zagranicy', p: ['Poprowadzimy wydarzenie po polsku i angielsku, a także po niemiecku i hiszpańsku. To wygodne, gdy na sali są partnerzy albo zarząd z innych krajów.'] },
      { h: 'Co przygotowujemy na wydarzenie firmowe', p: ['Zakres dopasowujemy do sali i programu.'], lista: ['Nagłośnienie i mikrofony do przemówień.', 'Oświetlenie sceny i parkietu oraz dekoracja sali światłem.', 'Muzyka na żywo podczas kolacji: skrzypce lub saksofon.', 'Fotobudka lub fotobudka 360.', 'Ciężki dym i iskry na wejście lub wręczenie nagród.'], foto: 'goscie-w-namiocie', alt: 'Kilkudziesięciu gości pozuje do wspólnego zdjęcia w oświetlonym namiocie' },
      { h: 'Czego potrzebujemy do przygotowania oferty', p: ['Wystarczy termin, miejsce, orientacyjna liczba osób i dwa zdania o tym, co chcecie osiągnąć. Resztę dopytamy przez telefon.'] },
    ],
    porady: ['impreza-firmowa-krok-po-kroku'],
    faq: [
      { p: 'Czy poprowadzicie część oficjalną?', o: 'Tak. Konferansjer prowadzi galę według scenariusza ustalonego z organizatorem.' },
      { p: 'Czy gracie w plenerze i w namiotach?', o: 'Tak, jeśli na miejscu jest zasilanie i zadaszenie dla sprzętu.' },
      { p: 'Czy możemy zamówić samą muzykę bez prowadzenia?', o: 'Napiszcie, czego potrzebujecie. Skład ekipy dopasowujemy do wydarzenia.' },
    ],
  },
];
