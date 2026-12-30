// Zachowanie strony w przeglądarce. Bez bibliotek.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const jezyk = document.documentElement.lang === 'en' ? 'en' : 'pl';
// Statystyki i wysyłka formularza działają tylko pod właściwą domeną, nigdy w wersjach testowych.
const lokalnie = !/(^|\.)eventovnia\.com$/.test(location.hostname);

/* ---------- filmy w tle ---------- */
const oszczedzanie = Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
const pionowy = matchMedia('(max-width: 700px) and (orientation: portrait)').matches;
// AV1 jest mniejszy, ale bez wsparcia układu graficznego potrafi się ciąć. Wtedy bierzemy H.264.
let av1 = false;
const wyborFormatu = Promise.race([
  navigator.mediaCapabilities?.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.10"', width: 1600, height: 900, bitrate: 1_200_000, framerate: 30 } })
    .then((w) => { av1 = w.supported && w.smooth && w.powerEfficient; }).catch(() => {}),
  new Promise((r) => setTimeout(r, 400)),
]);
const zapis = (k: string, v?: string) => {
  try {
    if (v === undefined) return sessionStorage.getItem(k);
    sessionStorage.setItem(k, v);
  } catch { /* tryb prywatny */ }
  return null;
};
// Filmy ruszają same u każdego, także przy wyłączonych animacjach w Windows (decyzja właściciela strony).
// Wyjątki: włączone oszczędzanie danych albo wcześniejsze kliknięcie przycisku pauzy.
let stop = zapis('filmy') ? zapis('filmy') === 'stop' : oszczedzanie;

// Rolki (data-pion) są pionowe na każdym ekranie, więc mają jeden plik.
const adresFilmu = (f: HTMLElement) => `/video/${f.dataset.film}${'pion' in f.dataset ? '' : pionowy ? '.m' : av1 ? '.av1' : ''}.mp4`;
const wideo = (f: HTMLElement) => $<HTMLVideoElement>('video', f)!;
const widoczne = new Set<HTMLElement>();
/** Gdy leci film z dźwiękiem, filmy w tle stoją. */
let kinoGra = false;

/** Pobiera film z wyprzedzeniem, żeby przejście nie czekało na sieć. */
async function przygotuj(film: HTMLElement) {
  await wyborFormatu;
  const v = wideo(film);
  if (stop || v.src) return;
  v.preload = 'auto';
  v.addEventListener('playing', () => film.classList.add('gra'), { once: true });
  v.src = adresFilmu(film);
}
async function graj(film: HTMLElement) {
  await przygotuj(film);
  if (!stop && !kinoGra && widoczne.has(film)) wideo(film).play().catch(ponowStart);
}
/** Gdy przeglądarka zablokuje start (np. oszczędzanie baterii w iPhonie), film rusza przy pierwszym dotknięciu. */
let czekaNaRuch = false;
function ponowStart(blad: DOMException) {
  if (blad.name !== 'NotAllowedError' || czekaNaRuch) return;
  czekaNaRuch = true;
  const gesty = ['pointerup', 'touchend', 'keydown'];
  const start = () => {
    gesty.forEach((g) => removeEventListener(g, start));
    czekaNaRuch = false;
    widoczne.forEach(graj);
  };
  gesty.forEach((g) => addEventListener(g, start, { passive: true }));
}
const pauza = (film: HTMLElement) => wideo(film).pause();

/** Przenikanie dwóch filmów: stary gra dalej pod spodem, aż nowy całkiem go zasłoni. */
const PRZEJSCIE = 950;
function przenikanie(klatki: HTMLElement[]) {
  let teraz = 0;
  let zegar = 0;
  return (i: number) => {
    if (i === teraz) return;
    const stara = klatki[teraz];
    const nowa = klatki[i];
    teraz = i;
    klatki.forEach((k) => k.classList.remove('pod-spodem', 'na-wierzchu'));
    stara.classList.add('pod-spodem');
    nowa.classList.add('na-wierzchu');
    clearTimeout(zegar);
    zegar = window.setTimeout(() => klatki.forEach((k) => {
      k.classList.remove('pod-spodem');
      if (k !== klatki[teraz]) { widoczne.delete(k); pauza(k); }
    }), PRZEJSCIE);
  };
}

const obserwator = new IntersectionObserver((wpisy) => {
  for (const w of wpisy) {
    const f = w.target as HTMLElement;
    if (w.isIntersecting) { widoczne.add(f); graj(f); } else { widoczne.delete(f); pauza(f); }
  }
}, { threshold: 0.15 });
$$('.film[data-tryb="tlo"]').forEach((f) => obserwator.observe(f));

// Karty: film rusza po najechaniu, a na ekranie dotykowym, gdy karta jest w środku ekranu.
const bezMyszy = matchMedia('(hover: none)').matches;
const srodek = new IntersectionObserver((wpisy) => {
  for (const w of wpisy) {
    const f = w.target as HTMLElement;
    f.closest('[data-karta]')?.classList.toggle('aktywna', w.isIntersecting);
    if (w.isIntersecting) { widoczne.add(f); graj(f); } else { widoczne.delete(f); pauza(f); }
  }
}, { rootMargin: '-30% -18% -30% -18%' });
$$('.film[data-tryb="karta"]').forEach((f) => {
  if (bezMyszy) return srodek.observe(f);
  const karta = f.closest<HTMLElement>('[data-karta]') ?? f;
  const start = () => { karta.classList.add('aktywna'); widoczne.add(f); graj(f); };
  const koniec = () => { karta.classList.remove('aktywna'); widoczne.delete(f); pauza(f); };
  karta.addEventListener('pointerenter', start);
  karta.addEventListener('pointerleave', koniec);
  karta.addEventListener('focusin', start);
  karta.addEventListener('focusout', koniec);
});

function pokazStan() {
  document.documentElement.classList.toggle('filmy-stop', stop);
  $$<HTMLButtonElement>('[data-film-stop]').forEach((b) => {
    const opis = stop ? b.dataset.graj! : b.dataset.stop!;
    b.setAttribute('aria-label', opis);
    b.title = opis;
  });
}
$$('[data-film-stop]').forEach((b) => b.addEventListener('click', () => {
  stop = !stop;
  zapis('filmy', stop ? 'stop' : 'graj');
  widoczne.forEach((f) => (stop ? pauza(f) : graj(f)));
  document.dispatchEvent(new CustomEvent('filmy'));
  pokazStan();
}));
pokazStan();

/* ---------- sceny na stronie głównej ---------- */
const sceny = $('[data-sceny]');
if (sceny) {
  const klatki = $$('.scena', sceny);
  const przyciski = $$<HTMLButtonElement>('[data-scena]', sceny);
  const paski = przyciski.map((b) => $('i', b)!);
  const pokaz = przenikanie(klatki);
  let teraz = 0;
  let naEkranie = true;
  let ramka = 0;
  // Pasek postępu liczony co klatkę ekranu, żeby przesuwał się bez skoków.
  const postep = () => {
    const v = wideo(klatki[teraz]);
    if (v.duration) {
      paski[teraz].style.transform = `scaleX(${v.currentTime / v.duration})`;
      if (v.duration - v.currentTime < 4) przygotuj(klatki[(teraz + 1) % klatki.length]);
    }
    ramka = naEkranie && !stop ? requestAnimationFrame(postep) : 0;
  };
  const rusz = () => {
    widoczne.add(klatki[teraz]);
    graj(klatki[teraz]);
    if (!ramka) ramka = requestAnimationFrame(postep);
  };
  const wybierz = async (i: number) => {
    teraz = i;
    przyciski.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    paski.forEach((p) => { p.style.transform = 'scaleX(0)'; });
    if (!stop) {
      await przygotuj(klatki[i]);
      wideo(klatki[i]).currentTime = 0;
    }
    if (teraz !== i) return;
    pokaz(i);
    if (naEkranie) rusz();
  };
  klatki.forEach((k, i) => {
    const v = wideo(k);
    v.loop = false;
    const nastepna = () => { if (i === teraz) wybierz((i + 1) % klatki.length); };
    // Następna scena wchodzi tuż przed końcem, więc film nigdy nie zatrzymuje się na ostatniej klatce.
    v.addEventListener('timeupdate', () => { if (v.duration && v.duration - v.currentTime < 1.1) nastepna(); });
    v.addEventListener('ended', nastepna);
  });
  przyciski.forEach((b, i) => b.addEventListener('click', () => { if (i !== teraz) wybierz(i); }));
  new IntersectionObserver(([w]) => {
    naEkranie = w.isIntersecting;
    if (naEkranie) rusz();
    else klatki.forEach((k) => { widoczne.delete(k); pauza(k); });
  }, { threshold: 0.05 }).observe(sceny);
  document.addEventListener('filmy', () => { if (!stop && naEkranie) rusz(); });
}

/* ---------- ekipa: opis na środku ekranu włącza swój film ---------- */
$$('[data-ekipa]').forEach((e) => {
  const klatki = $$('.klatka', e);
  const opisy = $$('[data-pozycja]', e);
  const pokaz = przenikanie(klatki);
  let nr = 0;
  let widac = false;
  const wlacz = () => {
    pokaz(nr);
    widoczne.add(klatki[nr]);
    graj(klatki[nr]);
    if (klatki[nr + 1]) przygotuj(klatki[nr + 1]);
  };
  const naSrodku = new IntersectionObserver((wpisy) => {
    const w = wpisy.find((x) => x.isIntersecting);
    if (!w) return;
    nr = opisy.indexOf(w.target as HTMLElement);
    if (widac) wlacz();
    else pokaz(nr);
  }, { rootMargin: pionowy ? '-70% 0px -30% 0px' : '-50% 0px -50% 0px' });
  opisy.forEach((o) => naSrodku.observe(o));
  new IntersectionObserver(([w]) => {
    widac = w.isIntersecting;
    if (widac) wlacz();
    else klatki.forEach((k) => { widoczne.delete(k); pauza(k); });
  }, { rootMargin: '15% 0px' }).observe(e);
});

/* ---------- menu ---------- */
const naglowek = $('[data-naglowek]')!;
const menuBtn = $<HTMLButtonElement>('[data-menu]')!;
const zamknij = () => { menuBtn.setAttribute('aria-expanded', 'false'); naglowek.classList.remove('otwarte'); };
menuBtn.addEventListener('click', () => {
  const otwarte = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!otwarte));
  naglowek.classList.toggle('otwarte', !otwarte);
});
naglowek.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) zamknij(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') zamknij(); });
// Pasek z menu chowa się przy przewijaniu w dół i wraca, gdy tylko ktoś przewinie w górę.
let ostatnio = scrollY;
const przewin = () => {
  naglowek.classList.toggle('przewiniete', scrollY > 40);
  if (Math.abs(scrollY - ostatnio) < 8) return;
  naglowek.classList.toggle('schowany', scrollY > ostatnio && scrollY > 500 && !naglowek.classList.contains('otwarte'));
  ostatnio = scrollY;
};
addEventListener('scroll', przewin, { passive: true });
naglowek.addEventListener('focusin', () => naglowek.classList.remove('schowany'));
przewin();

/* ---------- formularz ---------- */
const form = $<HTMLFormElement>('[data-formularz]');
if (form) {
  const podglad = $('[data-podglad]')!;
  const pole = <T extends HTMLElement = HTMLInputElement>(n: string) => form.elements.namedItem(n) as unknown as T;
  const data = pole('data');
  const miejsce = pole('miejsce');
  const dzis = new Date();
  data.min = `${dzis.getFullYear()}-${String(dzis.getMonth() + 1).padStart(2, '0')}-${String(dzis.getDate()).padStart(2, '0')}`;

  const zbuduj = () => {
    const o = $<HTMLInputElement>('input[name="okazja"]:checked', form);
    const el = $$<HTMLInputElement>('input[name="elementy[]"]:checked', form).map((x) => x.value);
    const bezDaty = $<HTMLInputElement>('[data-bez-daty]', form)!.checked;
    const kiedy = !bezDaty && data.value
      ? new Date(`${data.value}T12:00`).toLocaleDateString(jezyk === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
      : '';
    data.disabled = bezDaty;
    const g = miejsce.value.trim();
    if (!o && !el.length && !kiedy && !g) {
      return jezyk === 'pl' ? 'Zaznacz okazję, a tutaj ułoży się treść zapytania.' : 'Pick an occasion and your enquiry will appear here.';
    }
    if (jezyk === 'en') {
      let t = `We are planning ${o?.dataset.biernik ?? 'an event'}`;
      if (kiedy) t += ` on ${kiedy}`;
      if (g) t += `, venue: ${g}`;
      return `${t}.${el.length ? ` We are interested in: ${el.join(', ')}.` : ''}`;
    }
    let t = `Planujemy ${o?.dataset.biernik ?? 'imprezę'}`;
    if (kiedy) t += ` ${kiedy}`;
    else if (bezDaty) t += ', termin jeszcze otwarty';
    if (g) t += `, miejsce: ${g}`;
    return `${t}.${el.length ? ` Interesują nas: ${el.join(', ')}.` : ''}`;
  };
  const odswiez = () => {
    const t = zbuduj();
    podglad.textContent = t;
    $<HTMLInputElement>('[data-podsumowanie]', form)!.value = t;
  };
  form.addEventListener('input', odswiez);
  odswiez();

  // Trzy krótkie kroki zamiast jednego długiego formularza. Bez JavaScriptu widać wszystkie pola naraz.
  const kroki = $$('[data-krok]', form);
  const etapy = $$<HTMLButtonElement>('[data-etap]', form);
  const wroc = $<HTMLButtonElement>('[data-wroc]', form)!;
  const dalej = $<HTMLButtonElement>('[data-dalej-krok]', form)!;
  const wyslij = $<HTMLButtonElement>('button[type="submit"]', form)!;
  const komunikat = $('[data-komunikat]', form)!;
  let krok = 0;
  const idz = (i: number, fokus = true) => {
    krok = Math.max(0, Math.min(kroki.length - 1, i));
    kroki.forEach((k, n) => { k.hidden = n !== krok; });
    etapy.forEach((e, n) => {
      e.parentElement!.classList.toggle('zrobiony', n <= krok);
      if (n === krok) e.setAttribute('aria-current', 'step');
      else e.removeAttribute('aria-current');
    });
    wroc.hidden = krok === 0;
    dalej.hidden = krok === kroki.length - 1;
    wyslij.hidden = !dalej.hidden;
    komunikat.hidden = true;
    if (!fokus) return;
    $<HTMLElement>('input, textarea', kroki[krok])?.focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start' });
  };
  form.classList.add('w-krokach');
  idz(0, false);
  dalej.addEventListener('click', () => idz(krok + 1));
  wroc.addEventListener('click', () => idz(krok - 1));
  etapy.forEach((e, n) => e.addEventListener('click', () => idz(n)));

  // Szybki termin z góry strony oraz przyciski z mapy.
  const doFormularza = (pola: { data?: string; miejsce?: string }) => {
    if (pola.data) data.value = pola.data;
    if (pola.miejsce) miejsce.value = pola.miejsce;
    odswiez();
    idz(0, false);
    $('#zapytanie')!.scrollIntoView();
    setTimeout(() => $<HTMLInputElement>('input[name="okazja"]', form)?.focus({ preventScroll: true }), 900);
  };
  const szybki = $<HTMLFormElement>('[data-szybki]');
  szybki?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(szybki);
    doFormularza({ data: String(f.get('data') ?? ''), miejsce: String(f.get('miejsce') ?? '') });
  });
  $<HTMLInputElement>('input[type="date"]', szybki ?? document.createElement('div'))?.setAttribute('min', data.min);
  document.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-pytaj-miejsce]');
    if (b) { e.preventDefault(); doFormularza({ miejsce: b.dataset.pytajMiejsce }); }
  });

  const powiedz = (t: string, ok = false) => { komunikat.textContent = t; komunikat.hidden = false; komunikat.classList.toggle('ok', ok); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Enter w pierwszych krokach prowadzi dalej, zamiast wysyłać niepełne zapytanie.
    if (krok < kroki.length - 1) return idz(krok + 1);
    const imie = pole('imie'); const tel = pole('telefon'); const mail = pole('email');
    [imie, tel, mail].forEach((p) => p.removeAttribute('aria-invalid'));
    if (!imie.value.trim()) {
      imie.setAttribute('aria-invalid', 'true'); imie.focus();
      return powiedz(jezyk === 'pl' ? 'Wpisz imię, żebyśmy wiedzieli, do kogo dzwonimy.' : 'Please enter your name.');
    }
    if (!tel.value.trim() && !mail.value.trim()) {
      tel.setAttribute('aria-invalid', 'true'); tel.focus();
      return powiedz(jezyk === 'pl' ? 'Podaj telefon albo e-mail, żebyśmy mogli odpowiedzieć.' : 'Please enter a phone number or an e-mail.');
    }
    if (mail.value && !mail.checkValidity()) {
      mail.setAttribute('aria-invalid', 'true'); mail.focus();
      return powiedz(jezyk === 'pl' ? 'Adres e-mail wygląda na niepełny. Sprawdź go.' : 'The e-mail address looks incomplete.');
    }
    wyslij.disabled = true;
    try {
      if (lokalnie) {
        await new Promise((r) => setTimeout(r, 400));
        powiedz(jezyk === 'pl' ? 'Podgląd lokalny: formularz działa, ale nic nie zostało wysłane.' : 'Local preview: the form works, nothing was sent.', true);
      } else {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(String(r.status));
        powiedz(jezyk === 'pl' ? 'Zapytanie wysłane. Odezwiemy się z odpowiedzią.' : 'Enquiry sent. We will get back to you.', true);
        zdarzenie('generate_lead', { formularz: 'zapytanie' });
        form.reset();
        odswiez();
      }
    } catch {
      powiedz(jezyk === 'pl' ? 'Nie udało się wysłać zapytania. Zadzwoń: 732 951 995 albo napisz: eventovnia@op.pl.' : 'Sending failed. Call +48 732 951 995 or write to eventovnia@op.pl.');
    } finally {
      wyslij.disabled = false;
    }
  });
}

/* ---------- schemat obszaru ---------- */
const obszar = $('[data-obszar]');
if (obszar) {
  const nazwa = $('[data-obszar-nazwa]', obszar)!;
  const opis = $('[data-obszar-opis]', obszar)!;
  const btn = $<HTMLElement>('[data-pytaj-miejsce]', obszar)!;
  const punkty = $$('[data-miasto]', obszar);
  const wybierz = (p: HTMLElement) => {
    punkty.forEach((x) => x.classList.toggle('wybrana', x.dataset.miasto === p.dataset.miasto));
    nazwa.textContent = p.dataset.miasto!;
    const km = Number(p.dataset.km);
    opis.textContent = km ? `Około ${km} km od Częstochowy w linii prostej.` : 'Środek naszego regionu.';
    btn.dataset.pytajMiejsce = p.dataset.miasto!;
    btn.textContent = `Zapytaj o termin ${p.dataset.gdzie}`;
  };
  punkty.forEach((p) => {
    p.addEventListener('click', () => wybierz(p));
    p.addEventListener('pointerenter', () => wybierz(p));
  });
}

/* ---------- przewijane rzędy ---------- */
$$('[data-rzad]').forEach((r) => {
  const tor = $('[data-tor]', r)!;
  const krok = () => (tor.firstElementChild as HTMLElement).getBoundingClientRect().width + 18;
  $('[data-wstecz]', r)?.addEventListener('click', () => tor.scrollBy({ left: -krok(), behavior: 'smooth' }));
  $('[data-dalej]', r)?.addEventListener('click', () => tor.scrollBy({ left: krok(), behavior: 'smooth' }));
});

/* ---------- galeria ---------- */
const okno = $<HTMLDialogElement>('[data-okno]');
if (okno) {
  const linki = $$<HTMLAnchorElement>('[data-zdjecie]');
  const img = $<HTMLImageElement>('img', okno)!;
  const podpis = $('[data-podpis]', okno)!;
  let nr = 0;
  const pokaz = (i: number) => {
    nr = (i + linki.length) % linki.length;
    img.src = linki[nr].href;
    img.alt = linki[nr].dataset.zdjecie!;
    podpis.textContent = `${linki[nr].dataset.zdjecie} (${nr + 1}/${linki.length})`;
  };
  linki.forEach((l, i) => l.addEventListener('click', (e) => { e.preventDefault(); pokaz(i); okno.showModal(); }));
  $('[data-poprz]', okno)!.addEventListener('click', () => pokaz(nr - 1));
  $('[data-nast]', okno)!.addEventListener('click', () => pokaz(nr + 1));
  okno.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pokaz(nr - 1); if (e.key === 'ArrowRight') pokaz(nr + 1); });
  okno.addEventListener('click', (e) => { if (e.target === okno) okno.close(); });
}

/* ---------- filmy z dźwiękiem i playlista ---------- */
// Strona osadzona w ramce (np. w podglądzie) nie może wczytać YouTube ani Spotify. Tam zwykły link otwiera nową kartę.
const osadzona = window.self !== window.top;
const odtwarzacz = (src: string, tytul: string) => {
  const f = document.createElement('iframe');
  f.src = src;
  f.title = tytul;
  f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  f.allowFullscreen = true;
  return f;
};
let kino: HTMLDialogElement | undefined;
function pokazKino(tytul: string, film: HTMLElement, a?: HTMLAnchorElement) {
  if (!kino) {
    kino = document.createElement('dialog');
    kino.className = 'kino';
    kino.innerHTML = `<div class="kino-ekran"></div><form method="dialog"><p></p><a class="strzalka" hidden></a><button class="btn">${jezyk === 'pl' ? 'Zamknij' : 'Close'}</button></form>`;
    kino.addEventListener('click', (e) => { if ((e.target as Element).matches('.kino, .kino-ekran')) kino!.close(); });
    kino.addEventListener('close', () => {
      $('.kino-ekran', kino)!.replaceChildren();
      kinoGra = false;
      widoczne.forEach(graj);
    });
    document.body.append(kino);
  }
  kino.setAttribute('aria-label', tytul);
  $('p', kino)!.textContent = tytul;
  kino.classList.toggle('kino-pion', !!a && 'pion' in a.dataset);
  const wiecej = $<HTMLAnchorElement>('form a', kino)!;
  wiecej.hidden = !a?.dataset.wiecej;
  wiecej.href = a?.dataset.wiecej ?? '#';
  wiecej.textContent = a?.dataset.wiecejTekst ?? '';
  $('.kino-ekran', kino)!.replaceChildren(film);
  kinoGra = true;
  widoczne.forEach(pauza);
  kino.showModal();
  zdarzenie('film', { tytul });
}
$$<HTMLAnchorElement>('[data-kino]').forEach((a) => a.addEventListener('click', (e) => {
  const zewnetrzny = a.dataset.odtwarzacz;
  if (e.ctrlKey || e.metaKey || (zewnetrzny && osadzona)) return;
  e.preventDefault();
  const tytul = a.dataset.kino!;
  if (zewnetrzny) return pokazKino(tytul, odtwarzacz(zewnetrzny, tytul));
  const v = document.createElement('video');
  const rolka = 'pion' in a.dataset;
  if (rolka) v.poster = a.dataset.pion!;
  v.src = av1 && !pionowy && !rolka ? a.href.replace(/\.mp4$/, '.av1.mp4') : a.href;
  v.controls = true;
  v.playsInline = true;
  v.volume = 0.8;
  pokazKino(tytul, v, a);
  v.play().catch(() => {});
}));
$$<HTMLAnchorElement>('[data-playlista]').forEach((a) => a.addEventListener('click', (e) => {
  zdarzenie('playlista');
  if (e.ctrlKey || e.metaKey || osadzona) return;
  e.preventDefault();
  const f = odtwarzacz(a.dataset.playlista!, a.dataset.tytul!);
  a.closest('[data-karta-playlisty]')!.replaceChildren(f);
  f.focus();
}));

/* ---------- okienka z Instagrama ---------- */
// Wczytują się po zgodzie na cookies, gdy sekcja jest blisko, albo od razu po kliknięciu.
const okienka = $$('[data-ig]');
let igWczytany = false;
function wczytajIg() {
  if (igWczytany || osadzona) return;
  igWczytany = true;
  const ramki = okienka.map((o) => {
    const f = odtwarzacz(o.dataset.ig!, o.dataset.tytul!);
    f.className = 'czeka';
    f.setAttribute('scrolling', 'no');
    o.append(f);
    return f;
  });
  // Instagram sam podaje wysokość okienka. Bez tej odpowiedzi (np. blokada w przeglądarce) zostaje nasz kadr z linkiem.
  addEventListener('message', (e) => {
    if (e.origin !== 'https://www.instagram.com') return;
    const f = ramki.find((r) => r.contentWindow === e.source);
    if (!f) return;
    let wys = 0;
    try {
      const d = JSON.parse(e.data);
      if (d.type === 'MEASURE') wys = Number(d.details.height);
    } catch { return; }
    if (!(wys > 150 && wys < 2000)) return;
    f.style.height = `${Math.ceil(wys)}px`;
    f.classList.remove('czeka');
    $('.ig-kadr', f.parentElement!)!.hidden = true;
  });
}
function igPoZgodzie() {
  if (!okienka.length) return;
  new IntersectionObserver((w, o) => {
    if (!w.some((x) => x.isIntersecting)) return;
    o.disconnect();
    wczytajIg();
  }, { rootMargin: '600px' }).observe(okienka[0]);
}
// Drugie kliknięcie w kadr (gdy Instagram się nie wczytał) otwiera go w nowej karcie.
okienka.forEach((o) => $('.ig-kadr', o)!.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || osadzona || igWczytany) return;
  e.preventDefault();
  wczytajIg();
}));

/* ---------- powrót na górę z kółkiem postępu ---------- */
const doGory = $('[data-do-gory]')!;
let zapas = 1;
new ResizeObserver(() => { zapas = Math.max(1, document.documentElement.scrollHeight - innerHeight); }).observe(document.body);
const ruchStrony = () => {
  doGory.style.setProperty('--p', String(Math.min(1, scrollY / zapas)));
  doGory.classList.toggle('widac', scrollY > innerHeight * 1.5);
};
addEventListener('scroll', ruchStrony, { passive: true });
ruchStrony();

/* ---------- pasek na telefonie ---------- */
const pasek = $('[data-pasek]');
const cel = $('#zapytanie');
if (pasek && cel) {
  new IntersectionObserver(([w]) => pasek.classList.toggle('schowany', w.isIntersecting), { threshold: 0.05 }).observe(cel);
}

/* ---------- zgoda i statystyki ---------- */
declare global { interface Window { dataLayer: unknown[] } }
let ga = false;
function gtag(..._: unknown[]) { window.dataLayer.push(arguments); }
function zdarzenie(n: string, p: object = {}) { if (ga) gtag('event', n, p); }
const zgoda = $('[data-zgoda]')!;
const KLUCZ = 'zgoda-statystyka';
const czytaj = () => { try { return localStorage.getItem(KLUCZ); } catch { return null; } };
function wlaczGa() {
  if (ga || lokalnie) return;
  ga = true;
  window.dataLayer = window.dataLayer || [];
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', zgoda.dataset.ga);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${zgoda.dataset.ga}`;
  document.head.append(s);
}
const decyzja = (tak: boolean) => {
  try { localStorage.setItem(KLUCZ, tak ? 'tak' : 'nie'); } catch { /* tryb prywatny */ }
  zgoda.hidden = true;
  if (tak) zaZgoda();
  else if (ga || igWczytany) location.reload();
};
function zaZgoda() { wlaczGa(); igPoZgodzie(); }
$('[data-zgoda-tak]')!.addEventListener('click', () => decyzja(true));
$('[data-zgoda-nie]')!.addEventListener('click', () => decyzja(false));
$$('[data-zgoda-otworz]').forEach((b) => b.addEventListener('click', () => { zgoda.hidden = false; $('button', zgoda)?.focus(); }));
if (czytaj() === 'tak') zaZgoda();
else if (czytaj() === null) {
  // Pytamy dopiero po przewinięciu, żeby okienko nie zasłaniało formularza na pierwszym ekranie.
  const zapytaj = () => {
    if (scrollY < 200) return;
    removeEventListener('scroll', zapytaj);
    if (czytaj() === null) zgoda.hidden = false;
  };
  addEventListener('scroll', zapytaj, { passive: true });
  zapytaj();
}
$$('[data-tel]').forEach((a) => a.addEventListener('click', () => zdarzenie('klik_telefon')));

export {};
