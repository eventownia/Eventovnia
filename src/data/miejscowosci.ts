import { firma } from '../config/firma';

export interface Miejscowosc {
  nazwa: string;
  /** „w Kłobucku” */
  gdzie: string;
  lat: number;
  lon: number;
  strona: 'centrum' | 'polnoc' | 'zachod' | 'poludnie' | 'wschod';
}

const dane: Miejscowosc[] = [
  { nazwa: 'Częstochowa', gdzie: 'w Częstochowie', lat: 50.7965, lon: 19.1241, strona: 'centrum' },
  { nazwa: 'Kłobuck', gdzie: 'w Kłobucku', lat: 50.901, lon: 18.937, strona: 'polnoc' },
  { nazwa: 'Krzepice', gdzie: 'w Krzepicach', lat: 50.971, lon: 18.729, strona: 'polnoc' },
  { nazwa: 'Panki', gdzie: 'w Pankach', lat: 50.883, lon: 18.752, strona: 'polnoc' },
  { nazwa: 'Pajęczno', gdzie: 'w Pajęcznie', lat: 51.144, lon: 18.996, strona: 'polnoc' },
  { nazwa: 'Działoszyn', gdzie: 'w Działoszynie', lat: 51.117, lon: 18.865, strona: 'polnoc' },
  { nazwa: 'Radomsko', gdzie: 'w Radomsku', lat: 51.067, lon: 19.445, strona: 'polnoc' },
  { nazwa: 'Kłomnice', gdzie: 'w Kłomnicach', lat: 50.922, lon: 19.357, strona: 'polnoc' },
  { nazwa: 'Blachownia', gdzie: 'w Blachowni', lat: 50.78, lon: 18.964, strona: 'zachod' },
  { nazwa: 'Herby', gdzie: 'w Herbach', lat: 50.753, lon: 18.888, strona: 'zachod' },
  { nazwa: 'Lubliniec', gdzie: 'w Lublińcu', lat: 50.669, lon: 18.684, strona: 'zachod' },
  { nazwa: 'Dobrodzień', gdzie: 'w Dobrodzieniu', lat: 50.729, lon: 18.445, strona: 'zachod' },
  { nazwa: 'Olesno', gdzie: 'w Oleśnie', lat: 50.877, lon: 18.421, strona: 'zachod' },
  { nazwa: 'Poraj', gdzie: 'w Poraju', lat: 50.678, lon: 19.215, strona: 'poludnie' },
  { nazwa: 'Koziegłowy', gdzie: 'w Koziegłowach', lat: 50.6, lon: 19.163, strona: 'poludnie' },
  { nazwa: 'Myszków', gdzie: 'w Myszkowie', lat: 50.575, lon: 19.325, strona: 'poludnie' },
  { nazwa: 'Zawiercie', gdzie: 'w Zawierciu', lat: 50.488, lon: 19.417, strona: 'poludnie' },
  { nazwa: 'Tarnowskie Góry', gdzie: 'w Tarnowskich Górach', lat: 50.445, lon: 18.861, strona: 'poludnie' },
  { nazwa: 'Olsztyn', gdzie: 'w Olsztynie koło Częstochowy', lat: 50.752, lon: 19.267, strona: 'wschod' },
  { nazwa: 'Mstów', gdzie: 'w Mstowie', lat: 50.83, lon: 19.285, strona: 'wschod' },
  { nazwa: 'Żarki', gdzie: 'w Żarkach', lat: 50.625, lon: 19.364, strona: 'wschod' },
  { nazwa: 'Koniecpol', gdzie: 'w Koniecpolu', lat: 50.775, lon: 19.689, strona: 'wschod' },
];

const rad = Math.PI / 180;
function km(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const x = (b.lat - a.lat) * rad;
  const y = (b.lon - a.lon) * rad;
  const h = Math.sin(x / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(y / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

const s = firma.srodekRegionu;
export const miejscowosci = dane.map((m) => ({
  ...m,
  km: Math.round(km(s, m)),
  // Położenie względem Częstochowy w kilometrach, do schematu obszaru.
  x: (m.lon - s.lon) * 111.32 * Math.cos(s.lat * rad),
  y: -(m.lat - s.lat) * 111.32,
}));
