import assert from 'node:assert/strict';
import { DESA_CONFIG as desa } from '../src/desa.config.ts';
import { desaGeoJSON, fasilitasCSV } from '../src/ekspor-desa.ts';

const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);
assert.equal(sum(desa.dusun, 'penduduk'), desa.penduduk, 'Jumlah penduduk seluruh dusun');
assert.equal(sum(desa.statistik.usia, 'nilai'), desa.penduduk, 'Jumlah penduduk menurut usia');
assert.equal(sum(desa.statistik.jenisKelamin, 'nilai'), desa.penduduk, 'Jumlah penduduk menurut jenis kelamin');
assert.equal(desa.statistik.rumahTangga.reduce((total, { anggota, jumlah }) => total + anggota * jumlah, 0), desa.penduduk, 'Jumlah anggota seluruh rumah tangga');
assert.equal(sum(desa.statistik.rumahTangga, 'jumlah'), sum(desa.dusun, 'rumahTangga'), 'Jumlah rumah tangga menurut ukuran dan menurut dusun');
for (const key of ['pekerjaan', 'pendidikan']) {
  assert.ok(Math.abs(sum(desa.statistik[key], 'nilai') - 100) < 1e-6, `Persentase ${key} harus berjumlah 100`);
}

function contains([lat, lng], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [a, b] = polygon[i];
    const [c, d] = polygon[j];
    if ((a > lat) !== (c > lat) && lng < b + (d - b) * (lat - a) / (c - a)) inside = !inside;
  }
  return inside;
}

assert.ok(contains(desa.pusat, desa.batas), 'Pusat harus berada di dalam batas desa');
for (const dusun of desa.dusun) {
  assert.ok(dusun.rumahTangga >= 0 && dusun.rumahTangga <= dusun.penduduk, `Jumlah rumah tangga ${dusun.nama}`);
  assert.ok(contains(dusun.titikLabel, dusun.poligon), `Label di luar dusun: ${dusun.nama}`);
}
for (const fasilitas of desa.fasilitas) {
  const dusun = desa.dusun.find(({ nama }) => nama === fasilitas.dusun);
  assert.ok(contains(fasilitas.titik, desa.batas), `Fasilitas di luar desa: ${fasilitas.nama}`);
  assert.ok(dusun && contains(fasilitas.titik, dusun.poligon), `Fasilitas di luar dusun: ${fasilitas.nama}`);
}

const meterBujur = 111_320 * Math.cos(desa.pusat[0] * Math.PI / 180);
function jarakKeSegmen([lat, lng], [a, b], [c, d]) {
  const y = (lat - a) * 111_320, x = (lng - b) * meterBujur;
  const dy = (c - a) * 111_320, dx = (d - b) * meterBujur;
  const panjang2 = dx ** 2 + dy ** 2;
  const porsi = panjang2 ? Math.max(0, Math.min(1, (x * dx + y * dy) / panjang2)) : 0;
  return Math.hypot(x - porsi * dx, y - porsi * dy);
}
function dekatBatas(titik, toleransi) {
  return contains(titik, desa.batas) || desa.batas.some((a, i) =>
    jarakKeSegmen(titik, a, desa.batas[(i + 1) % desa.batas.length]) <= toleransi);
}
function cekGeometri(nama, titik, poligon) {
  assert.ok(new Set(titik.map(String)).size >= (poligon ? 3 : 2), `Geometri tidak lengkap: ${nama}`);
  assert.ok(titik.every(([lat, lng]) => Number.isFinite(lat) && Math.abs(lat) <= 90 && Number.isFinite(lng) && Math.abs(lng) <= 180), `Koordinat tidak sah: ${nama}`);
  const jalur = poligon ? [...titik, titik[0]] : titik;
  for (let i = 1; i < jalur.length; i++) {
    const [a, b] = jalur[i - 1], [c, d] = jalur[i];
    const langkah = Math.max(1, Math.ceil(Math.hypot((c - a) * 111_320, (d - b) * meterBujur) / 100));
    for (let n = 0; n <= langkah; n++) {
      const p = n / langkah;
      assert.ok(dekatBatas([a + (c - a) * p, b + (d - b) * p], poligon ? 10 : 500), `Geometri di luar wilayah desa: ${nama}`);
    }
  }
}
for (const { nama, jalur } of [...desa.jalan, ...desa.perairan]) cekGeometri(nama, jalur, false);
for (const { nama, luasHa, poligon } of desa.lahan) {
  assert.ok(Number.isFinite(luasHa) && luasHa > 0, `Luas lahan harus positif: ${nama}`);
  cekGeometri(nama, poligon, true);
}

const geo = desaGeoJSON(desa);
assert.equal(geo.type, 'FeatureCollection');
for (const [lapisan, tipe, jumlah] of [
  ['batas', 'Polygon', 1], ['dusun', 'Polygon', desa.dusun.length],
  ['fasilitas', 'Point', desa.fasilitas.length], ['jalan', 'LineString', desa.jalan.length],
  ['perairan', 'LineString', desa.perairan.length], ['lahan', 'Polygon', desa.lahan.length],
]) {
  const fitur = geo.features.filter((f) => f.properties.lapisan === lapisan);
  assert.equal(fitur.length, jumlah, `Jumlah fitur ${lapisan}`);
  assert.ok(fitur.every((f) => f.geometry.type === tipe), `Tipe geometri ${lapisan}`);
  assert.ok(fitur.every((f) => f.properties.contoh === desa.contoh[lapisan === 'dusun' ? 'poligonDusun' : lapisan]), `Penanda contoh ${lapisan}`);
}
for (const f of geo.features.filter((f) => f.geometry.type === 'Polygon')) {
  const [ring] = f.geometry.coordinates;
  assert.deepEqual(ring[0], ring.at(-1), 'Poligon GeoJSON harus tertutup');
}
const titikAwal = geo.features.find((f) => f.geometry.type === 'Point');
if (titikAwal) assert.deepEqual(titikAwal.geometry.coordinates, [...desa.fasilitas[0].titik].reverse(), 'GeoJSON memakai [bujur, lintang]');
const csv = fasilitasCSV([{ nama: '=uji', kategori: 'A, B', dusun: 'C', jam: '"07.00"', titik: [-7, 108] }], true);
assert.ok(csv.startsWith('\uFEFF"Nama"'), 'BOM UTF-8 untuk Excel');
assert.match(csv, /"'=uji","A, B","C","""07\.00""","-7","108"/);
assert.ok(csv.endsWith('"Contoh"\r\n'), 'Penanda contoh di CSV');
console.log(`Data konsisten: ${desa.penduduk} penduduk, ${desa.dusun.length} dusun, ${desa.fasilitas.length} fasilitas.`);
console.log(`Geometri dan ekspor valid: ${desa.jalan.length} jalur jalan, ${desa.perairan.length} jalur perairan, ${desa.lahan.length} petak lahan, ${geo.features.length} fitur GeoJSON.`);
