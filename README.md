# Eventovnia: strona

Strona statyczna (Astro) z blogiem i panelem do pisania postów. Docelowo publikuje ją GitHub Pages pod adresem eventovnia.com.

## Uruchomienie na komputerze

Potrzebny jest Node.js 22.23.4 lub nowszy.

- Windows: dwuklik w `URUCHOM.bat`.
- Terminal: `npm install`, potem `npm run dev`.

Strona otworzy się pod adresem http://localhost:4321. Poza domeną eventovnia.com formularz niczego nie wysyła, a statystyki są wyłączone.

Podgląd na telefonie w tej samej sieci Wi-Fi: `npm run dev -- --host` i adres z linii „Network”.

## Gdzie co zmienić

| Co | Plik |
| --- | --- |
| Telefony, e-mail, dane firmy, linki, oceny | `src/config/firma.ts` |
| Wesela, firmy, urodziny | `src/data/oferta.ts` |
| Atrakcje | `src/data/atrakcje.ts` |
| Miejscowości na mapie | `src/data/miejscowosci.ts` |
| Opinie | `src/data/opinie.ts` |
| Galeria, film z YouTube i rolki na stronie Realizacje | `src/data/galeria.ts` |
| Film z dźwiękiem (przycisk „Zobacz film”) | `public/video/film.mp4` i `film.av1.mp4` |
| Playlista Spotify | `src/data/playlista.ts` |
| Pytania „Zanim zadzwonicie” | `src/data/watpliwosci.ts` |
| Filmy w tle | `public/video/` (na telefon: pliki `.m`) |
| Powitanie Norberta | `src/components/Powitanie.astro` |
| Posty z Instagrama | panel albo `src/data/instagram.json` i `src/assets/instagram/` |
| Krótkie, pionowe filmy | `src/data/rolki.ts` i `public/video/rolka-*` |
| Certyfikaty | `src/pages/o-nas.astro` i `src/assets/certyfikat-*` |
| Kolory i wygląd | `src/styles/global.css` |
| Porady na blogu | panel `/admin/`, „Porady”, albo `src/content/blog/` |
| Relacje z imprez (też na stronie Realizacje) | panel `/admin/`, „Relacje z imprez” |

## Panel do pisania postów

Lokalnie: otwórz http://localhost:4321/admin/ w Chrome lub Edge, wybierz „Pracuj z lokalnym repozytorium” i wskaż folder projektu. Panel zapisuje pliki prosto w tym folderze.

Po wdrożeniu: panel zapisuje wpisy w branchu `main`, a strona przebudowuje się sama. Do logowania trzeba uzupełnić `base_url` w `public/admin/config.yml`.

## Posty z Instagrama

Karty na stronie głównej są w `src/data/instagram.json`, a okładki w `src/assets/instagram/`. Po wdrożeniu nowy post dodaje się w panelu: „Posty z Instagrama”, link, data, tytuł i okładka. Strona sama układa je od najnowszego.

Film odtwarza się w oknie na stronie, gdy post ma włączone „Odtwarzaj film na stronie”. Instagram pozwala na to tylko przy rolkach z oryginalnym dźwiękiem. Pozostałe karty otwierają Instagram.

Ostatnia karta otwiera oficjalne okienko profilu (`instagram.com/eventovnia/embed/`). Ono zawsze pokazuje najnowsze posty, bez kont i kluczy.

## Wdrożenie na GitHub Pages

1. W ustawieniach repozytorium: Pages, Source: **GitHub Actions**.
2. Połączyć branch `przebudowa` z `main`. Publikację uruchamia `.github/workflows/deploy.yml`, tylko po zmianie w `main`.
3. Sprawdzić formularz na żywej stronie i zgłosić `https://eventovnia.com/sitemap-index.xml` w Google Search Console.

Stare adresy (`services-pl.html`, `gallery-pl.html` i wersje angielskie) przekierowują na nowe strony.
