// Po publikacji zgłasza adresy strony wyszukiwarkom z programu IndexNow (między innymi Bing). Google z niego nie korzysta.
// Uruchamia to .github/workflows/deploy.yml. Gdy zmienił się tylko blog, zgłaszane są same wpisy, w innym razie cała mapa strony.
const strona = 'https://eventovnia.com';
const klucz = '1c0aefa1cfbac4e80d001cd6ed336cff'; // jawny: musi leżeć w public/1c0aefa1cfbac4e80d001cd6ed336cff.txt
const zmienione = (process.env.ZMIENIONE ?? '').split('\n').filter(Boolean);

let adresy;
if (zmienione.length && zmienione.every((p) => /^src\/(content|assets)\/blog\//.test(p))) {
  const wpisy = zmienione.filter((p) => p.endsWith('.md')).map((p) => `${strona}/blog/${p.split('/').pop().slice(0, -3)}/`);
  adresy = [...wpisy, `${strona}/blog/`, `${strona}/`];
} else {
  const mapa = await (await fetch(`${strona}/sitemap-0.xml`)).text();
  adresy = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (process.argv.includes('--probnie')) {
  console.log(adresy.join('\n'));
} else {
  const o = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(strona).host, key: klucz, urlList: adresy }),
  });
  console.log(`Zgłoszone adresy: ${adresy.length}, odpowiedź ${o.status}`);
  if (!o.ok) process.exitCode = 1;
}
