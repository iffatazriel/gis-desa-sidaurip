import type { DESA_CONFIG, Fasilitas, Koordinat } from './desa.config.ts';

export const atributAset = [
  ['kondisi', 'Kondisi'],
  ['kepemilikan', 'Status kepemilikan'],
  ['luasBangunanM2', 'Luas bangunan'],
  ['tahun', 'Tahun dibangun'],
  ['pengelola', 'Pengelola'],
  ['kontak', 'Kontak publik'],
] as const;

function selCSV(nilai: string | number | undefined) {
  const aman = typeof nilai === 'string' && /^(?:\s*[=+\-@]|[\t\r\n])/.test(nilai) ? "'" + nilai : nilai;
  return '"' + String(aman ?? '').replaceAll('"', '""') + '"';
}

export function fasilitasCSV(fasilitas: Fasilitas[], contoh: boolean) {
  const judul = ['Nama', 'Kategori', 'Dusun', 'Jam layanan', 'Lintang', 'Bujur',
    ...atributAset.map(([kunci, label]) => kunci === 'luasBangunanM2' ? label + ' (m²)' : label), 'Status data'];
  const baris = fasilitas.map((f) => [
    f.nama, f.kategori, f.dusun, f.jam, ...f.titik, ...atributAset.map(([kunci]) => f[kunci]), contoh ? 'Contoh' : '',
  ]);
  return '\uFEFF' + [judul, ...baris].map((row) => row.map(selCSV).join(',')).join('\r\n') + '\r\n';
}

const posisi = ([lat, lng]: Koordinat): Koordinat => [lng, lat];

function cincin(poligon: Koordinat[]) {
  const titik = poligon.map(posisi);
  const awal = titik[0];
  const akhir = titik.at(-1)!;
  if (awal[0] !== akhir[0] || awal[1] !== akhir[1]) titik.push(awal);
  const tandaLuas = titik.slice(1).reduce((jumlah, [x, y], i) => {
    const [a, b] = titik[i];
    return jumlah + (a - awal[0]) * (y - awal[1]) - (x - awal[0]) * (b - awal[1]);
  }, 0);
  return tandaLuas < 0 ? titik.reverse() : titik;
}

function fitur(lapisan: string, contoh: boolean, type: string, coordinates: unknown, properti: object) {
  return { type: 'Feature', geometry: { type, coordinates }, properties: { lapisan, contoh, ...properti } };
}

export function desaGeoJSON(desa: typeof DESA_CONFIG) {
  const fiturJalur = (lapisan: 'jalan' | 'perairan') => desa[lapisan].map(({ jalur, ...properti }) =>
    fitur(lapisan, desa.contoh[lapisan], 'LineString', jalur.map(posisi), properti));
  return {
    type: 'FeatureCollection',
    features: [
      fitur('batas', desa.contoh.batas, 'Polygon', [cincin(desa.batas)], { nama: desa.nama }),
      ...desa.dusun.map(({ poligon, titikLabel, ...properti }) =>
        fitur('dusun', desa.contoh.poligonDusun, 'Polygon', [cincin(poligon)], properti)),
      ...desa.fasilitas.map(({ titik, ...properti }) => fitur('fasilitas', desa.contoh.fasilitas, 'Point', posisi(titik), properti)),
      ...fiturJalur('jalan'),
      ...fiturJalur('perairan'),
      ...desa.lahan.map(({ poligon, ...properti }) => fitur('lahan', desa.contoh.lahan, 'Polygon', [cincin(poligon)], properti)),
    ],
  };
}
