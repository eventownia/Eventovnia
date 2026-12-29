import type { Rolka } from './rolki';

export const galeria: { foto: string; alt: string; en: string }[] = [
  { foto: 'norbert-na-parkiecie', alt: 'Konferansjer tańczy z gośćmi na pełnym parkiecie', en: 'The host dancing with guests on a full dance floor' },
  { foto: 'skrzypek-w-swietle', alt: 'Skrzypek gra na środku parkietu w snopach światła', en: 'Violinist in the middle of the dance floor in beams of light' },
  { foto: 'pierwszy-taniec-w-chmurach', alt: 'Pierwszy taniec w gęstym, białym dymie', en: 'First dance in thick white low fog' },
  { foto: 'saksofonista-na-calej-sali', alt: 'Saksofonista gra odchylony do tyłu, goście klaszczą', en: 'Saxophonist leaning back while guests clap' },
  { foto: 'gra-z-przyciskami', alt: 'Para młoda odpowiada na pytania konferansjera, na stole dwa kolorowe przyciski', en: 'The couple answering the host’s questions with two buzzers on the table' },
  { foto: 'pelny-parkiet-namiot', alt: 'Tłum gości tańczy w namiocie w świetle reflektorów', en: 'Guests dancing in a marquee under stage lights' },
  { foto: 'norbert-i-saksofonistka', alt: 'Konferansjer śpiewa do mikrofonu obok saksofonistki', en: 'The host singing next to the saxophonist' },
  { foto: 'skrzypek-i-iskry', alt: 'Skrzypek gra obok tortu, z tyłu fontanna iskier', en: 'Violinist playing beside the cake with a spark fountain' },
  { foto: 'gitarzysta-czarno-biale', alt: 'Gitarzysta gra na scenie obok DJ-a, zdjęcie czarno-białe', en: 'Guitarist on stage beside the DJ, black and white' },
  { foto: 'stanowisko-na-scenie', alt: 'Scena z reflektorami, nagłośnieniem i stanowiskiem DJ-a', en: 'Stage with spotlights, sound system and DJ booth' },
  { foto: 'ekipa-na-sali', alt: 'Saksofonista, wokalista, DJ i skrzypek pozują na sali weselnej', en: 'Saxophonist, singer, DJ and violinist posing in a wedding hall' },
  { foto: 'saksofonistka-wsrod-gosci', alt: 'Konferansjer i goście klaszczą nad głowami, w środku gra saksofonistka', en: 'The host and guests clapping around the saxophonist' },
  { foto: 'norbert-przy-stanowisku', alt: 'DJ przy stanowisku między dwoma reflektorami', en: 'DJ at the booth between two spotlights' },
  { foto: 'zimne-ognie', alt: 'Goście z zimnymi ogniami otaczają parę w lesie', en: 'Guests with sparklers around the couple' },
  { foto: 'taniec-w-dymie', alt: 'Para tańczy w dymie, goście stoją wokół parkietu', en: 'Couple dancing in low fog, guests around them' },
  { foto: 'skrzypek-i-dj', alt: 'Skrzypek gra obok śmiejącego się DJ-a, w tle ciepłe światła', en: 'Violinist playing beside a laughing DJ in warm light' },
  { foto: 'para-i-ekipa', alt: 'Para młoda pozuje z konferansjerem i saksofonistą', en: 'The couple posing with the host and the saxophonist' },
  { foto: 'prowadzacy-na-scenie', alt: 'Dwóch prowadzących robi serce z rąk na scenie', en: 'Two hosts making a heart shape on stage' },
  { foto: 'saksofonista-z-bliska', alt: 'Saksofonista gra solo, za nim tańczą goście', en: 'Saxophone solo with guests dancing behind' },
  { foto: 'dj-w-reflektorach', alt: 'DJ i skrzypek na scenie w snopach światła', en: 'DJ and violinist on stage in beams of light' },
  { foto: 'gra-z-przyciskami-na-parkiecie', alt: 'Para młoda gra w grę z przyciskami, goście stoją dookoła', en: 'The couple playing a buzzer game with guests around them' },
  { foto: 'saksofonista-na-parkiecie', alt: 'Saksofonista klęka na parkiecie i gra dla tańczących', en: 'Saxophonist kneeling on the dance floor' },
  { foto: 'ekipa-przed-dworem', alt: 'Gitarzysta, konferansjer i saksofonistka przed dworem weselnym', en: 'Guitarist, host and saxophonist outside a manor' },
  { foto: 'dj-metalurgia', alt: 'DJ przy stanowisku z beczek, nad nim napis Metalurgia', en: 'DJ at a barrel booth under a Metalurgia sign' },
  { foto: 'dj-i-saksofonistka', alt: 'DJ i saksofonistka pozują przy konsolecie', en: 'DJ and saxophonist posing at the decks' },
  { foto: 'saksofonista-na-scenie', alt: 'Saksofonista na scenie w niebieskim i czerwonym świetle', en: 'Saxophonist on stage in blue and red light' },
  { foto: 'dj-i-saksofonista', alt: 'Saksofonista i DJ w smugach światła, zdjęcie czarno-białe', en: 'Saxophonist and DJ in light trails, black and white' },
  { foto: 'goscie-w-namiocie', alt: 'Wspólne zdjęcie gości w oświetlonym namiocie', en: 'Group photo of guests in a lit marquee' },
  { foto: 'podswietlane-serce', alt: 'Duże, białe serce z żarówkami obok sceny', en: 'Large white heart with light bulbs beside the stage' },
  { foto: 'sala-metalurgia', alt: 'Przemysłowa sala ze sceną i stanowiskiem DJ-a', en: 'Industrial hall with a stage and DJ booth' },
  { foto: 'zabawa-pan', alt: 'Kobiety tańczą na parkiecie', en: 'Women dancing on the floor' },
  { foto: 'napis-mr-mrs', alt: 'Podświetlany napis MR & MRS', en: 'Illuminated MR & MRS letters' },
  { foto: 'limbo', alt: 'Gość przechodzi pod liną podczas limbo', en: 'Guest doing the limbo' },
  { foto: 'rekwizyty-do-fotobudki', alt: 'Tabliczki z napisami i kolorowe rekwizyty do fotobudki', en: 'Wooden signs and colourful photo booth props' },
  { foto: 'ceremonia-w-ogrodzie', alt: 'Ceremonia w ogrodzie, goście siedzą po obu stronach', en: 'Garden ceremony with seated guests' },
  { foto: 'goscie-z-prezentem', alt: 'Goście śmieją się, jedna osoba trzyma prezent', en: 'Laughing guests, one holding a present' },
  { foto: 'zabawa-panow', alt: 'Mężczyźni ustawiają się do wspólnego tańca', en: 'Men lining up for a group dance' },
  { foto: 'zabawa-czarno-biale', alt: 'Goście w trakcie zabawy, zdjęcie czarno-białe', en: 'Guests during a game, black and white' },
];
// Filmy z dotychczasowej galerii, ładowane dopiero po kliknięciu. `strona` to zwykły link, `src` to odtwarzacz w oknie.
export const filmyZewnetrzne = [
  { tytul: 'Eventovnia w akcji: minuta z wesela', en: 'Eventovnia in action: one minute from a wedding', strona: '/video/film.mp4', src: '', foto: 'taniec-w-dymie' },
  { tytul: 'Ślub w Zamku Topacz, wesele polsko-angielskie', en: 'Topacz Castle, a Polish and English wedding', strona: 'https://www.youtube.com/watch?v=K2TuAI0D62U', src: 'https://www.youtube-nocookie.com/embed/K2TuAI0D62U?autoplay=1', foto: 'zimne-ognie' },
];
// Pod filmami pokazujemy krótkie, pionowe rolki (src/data/rolki.ts).
export const rolkiWGalerii: Rolka[] = ['taniec', 'parkiet', 'namiot', 'saksofon', 'gitara', 'fotobudka'];
