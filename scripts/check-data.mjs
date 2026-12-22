import assert from 'node:assert/strict';
import { DESA_CONFIG as desa } from '../src/desa.config.ts';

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
console.log(`Data konsisten: ${desa.penduduk} penduduk, ${desa.dusun.length} dusun, ${desa.fasilitas.length} fasilitas.`);
