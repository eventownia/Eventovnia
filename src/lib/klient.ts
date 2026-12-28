// Zachowanie strony w przeglądarce. Bez bibliotek.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const jezyk = document.documentElement.lang === 'en' ? 'en' : 'pl';
// Statystyki i wysyłka formularza działają tylko pod właściwą domeną, nigdy w wersjach testowych.
const lokalnie = !/(^|\.)eventovnia\.com$/.test(location.hostname);

/* ---------- filmy w tle ---------- */
const mniejRuchu = matchMedia('(prefers-reduced-motion: reduce)').matches;
const oszczedzanie = Boolean((navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
const pionowy = matchMedia('(max-width: 700px) and (orientation: portrait)').matches;
const av1 = document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.10"') === 'probably';
const zapis = (k: string, v?: string) => {
  try {
    if (v === undefined) return sessionStorage.getItem(k);
    sessionStorage.setItem(k, v);
  } catch { /* tryb prywatny */ }
  return null;
};
let stop = zapis('filmy') ? zapis('filmy') === 'stop' : mniejRuchu || oszczedzanie;

const adresFilmu = (f: HTMLElement) => `/video/${f.dataset.film}${pionowy && f.dataset.tryb !== 'zestaw' ? '.m' : av1 ? '.av1' : ''}.mp4`;
const widoczne = new Set<HTMLElement>();

function graj(film: HTMLElement) {
  const v = $<HTMLVideoElement>('video', film)!;
  if (stop) return;
  if (!v.src) {
    v.src = adresFilmu(film);
    v.addEventListener('playing', () => film.classList.add('gra'), { once: true });
  }
  v.play().catch(() => {});
}
const pauza = (film: HTMLElement) => $<HTMLVideoElement>('video', film)!.pause();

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
}, { rootMargin: '-35% 0px -35% 0px' });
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
  const filmy = $$('.scena', sceny);
  const przyciski = $$<HTMLButtonElement>('[data-scena]', sceny);
  const v = (i: number) => $<HTMLVideoElement>('video', filmy[i])!;
  let teraz = 0;
  let naEkranie = true;
  const podepnij = (i: number) => {
    const w = v(i);
    w.loop = false;
    w.addEventListener('playing', () => filmy[i].classList.add('gra'), { once: true });
    w.addEventListener('ended', () => { if (i === teraz) wybierz((i + 1) % filmy.length); });
    w.addEventListener('timeupdate', () => {
      if (i !== teraz || !w.duration) return;
      przyciski[i].style.setProperty('--postep', String(w.currentTime / w.duration));
      const n = (i + 1) % filmy.length;
      if (w.duration - w.currentTime < 3) przygotuj(n);
    });
  };
  const przygotuj = (i: number) => {
    if (v(i).src) return;
    podepnij(i);
    v(i).preload = 'auto';
    v(i).src = adresFilmu(filmy[i]);
  };
  function wybierz(i: number) {
    if (i !== teraz) v(teraz).pause();
    teraz = i;
    filmy.forEach((f, k) => f.classList.toggle('na-wierzchu', k === i));
    przyciski.forEach((b, k) => {
      b.setAttribute('aria-pressed', String(k === i));
      b.style.setProperty('--postep', '0');
    });
    if (stop) return;
    przygotuj(i);
    v(i).currentTime = 0;
    if (naEkranie) v(i).play().catch(() => {});
  }
  przyciski.forEach((b, i) => b.addEventListener('click', () => wybierz(i)));
  new IntersectionObserver(([w]) => {
    naEkranie = w.isIntersecting;
    if (stop) return;
    if (naEkranie) { przygotuj(teraz); v(teraz).play().catch(() => {}); } else v(teraz).pause();
  }, { threshold: 0.1 }).observe(sceny);
  document.addEventListener('filmy', () => {
    if (stop) v(teraz).pause();
    else { przygotuj(teraz); v(teraz).play().catch(() => {}); }
  });
}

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
const przewin = () => naglowek.classList.toggle('przewiniete', scrollY > 40);
addEventListener('scroll', przewin, { passive: true });
przewin();

/* ---------- jedna ekipa: przełączanie filmów ---------- */
$$('[data-zestaw]').forEach((z) => {
  const pozycje = $$('[data-pozycja]', z);
  const klatki = $$('.film', z);
  let nr = 0;
  let widac = false;
  const pokaz = (i: number) => {
    nr = i;
    pozycje.forEach((p, k) => {
      p.classList.toggle('wybrana', k === i);
      $('button', p)!.setAttribute('aria-expanded', String(k === i));
    });
    klatki.forEach((f, k) => {
      f.classList.toggle('na-wierzchu', k === i);
      if (k === i && widac) { widoczne.add(f); graj(f); } else { widoczne.delete(f); pauza(f); }
    });
  };
  pozycje.forEach((p, i) => {
    p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pokaz(i); });
    p.addEventListener('focusin', () => pokaz(i));
    p.addEventListener('click', () => pokaz(i));
  });
  new IntersectionObserver(([w]) => { widac = w.isIntersecting; pokaz(nr); }, { threshold: 0.1 }).observe(z);
  pokaz(0);
});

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
      return jezyk === 'pl' ? 'Zaznacz okazję i atrakcje, a tutaj ułoży się treść zapytania.' : 'Pick an occasion and extras, and your enquiry will appear here.';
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

  // Szybki termin z góry strony oraz przyciski z mapy.
  const doFormularza = (pola: { data?: string; miejsce?: string }) => {
    if (pola.data) data.value = pola.data;
    if (pola.miejsce) miejsce.value = pola.miejsce;
    odswiez();
    $('#zapytanie')!.scrollIntoView({ behavior: mniejRuchu ? 'auto' : 'smooth' });
    setTimeout(() => $<HTMLInputElement>('input[name="okazja"]', form)?.focus({ preventScroll: true }), 700);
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

  const komunikat = $('[data-komunikat]', form)!;
  const powiedz = (t: string, ok = false) => { komunikat.textContent = t; komunikat.hidden = false; komunikat.classList.toggle('ok', ok); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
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
    const btn = $<HTMLButtonElement>('button[type="submit"]', form)!;
    btn.disabled = true;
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
      btn.disabled = false;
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
  const krok = () => (tor.firstElementChild as HTMLElement).getBoundingClientRect().width + 24;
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
$$<HTMLButtonElement>('[data-odtworz]').forEach((b) => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = b.dataset.odtworz!;
  f.title = b.dataset.tytul!;
  f.allow = 'autoplay; fullscreen; picture-in-picture';
  f.allowFullscreen = true;
  b.replaceWith(f);
}));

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
  if (tak) wlaczGa();
  else if (ga) location.reload();
};
$('[data-zgoda-tak]')!.addEventListener('click', () => decyzja(true));
$('[data-zgoda-nie]')!.addEventListener('click', () => decyzja(false));
$$('[data-zgoda-otworz]').forEach((b) => b.addEventListener('click', () => { zgoda.hidden = false; $('button', zgoda)?.focus(); }));
if (czytaj() === 'tak') wlaczGa();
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
