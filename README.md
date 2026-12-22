# Atlas desa untuk KKN

Situs satu halaman berbahasa Indonesia untuk memetakan wilayah, fasilitas, dan data kependudukan. Contoh awalnya Desa Sidaurip, Kecamatan Gandrungmangu, Kabupaten Cilacap.

## Jalankan dan terbitkan

Butuh Node.js 22.12+ dan npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Buka alamat yang dicetak Astro. Terbitkan isi folder `dist/` di hosting statis; tidak ada server aplikasi atau kunci API yang perlu disiapkan. Peta dasar Jalan (OpenStreetMap), Satelit (Esri World Imagery), dan Polos (Esri World Light Gray Base) memerlukan koneksi internet. Peta Polos memperbesar ubin tingkat 16 jika peta dizum lebih jauh. Sketsa SVG lokal tetap tersedia bila ubin gagal. Panel peta menyediakan unduhan CSV fasilitas dan GeoJSON seluruh lapisan vektor, termasuk penanda data contoh; pilihan filter tidak membatasi isi unduhan.

## Ganti desa

Edit hanya blok `DESA_CONFIG` di `src/desa.config.ts`. Tombol pada bagian Panduan KKN menyalin isi berkas itu. Gunakan pasangan `[lintang, bujur]` (GeoJSON memakai urutan sebaliknya), dan pastikan setiap fasilitas berada di dalam batas desa dan poligon dusunnya. Gunakan angka jiwa untuk total penduduk dan jumlah rumah tangga untuk unit rumah tangga; grafik rumah tangga mengelompokkan **jiwa** menurut ukuran rumah tangga. Jumlah jiwa menurut dusun, usia, jenis kelamin, dan ukuran rumah tangga harus sama dengan total penduduk. Pekerjaan dan pendidikan masing-masing harus berjumlah 100 persen.

Isi garis `jalan` dan `perairan` serta poligon `lahan` dengan luas dalam hektare. Luas bangunan fasilitas ditulis dalam meter persegi. Atribut aset tambahan bersifat opsional; cantumkan hanya kontak yang diizinkan untuk publikasi. Perbarui sejarah, tetangga, potensi, dan tautan sumber. Tandai data yang belum terverifikasi sebagai `contoh`. Jalankan `npm run check:data` untuk memeriksa total, geometri, dan ekspor sebelum menerbitkan.

## Arah visual

Atlas lapangan yang tenang: krem sebagai latar halaman, hijau hutan untuk sketsa sampul, dan aksen kuning tanah untuk tombol Buka peta desa. Garis kontur pada sketsa hanya motif kartografis, bukan informasi elevasi. Panel peta, grafik, daftar potensi, dan panduan memakai komposisi yang berbeda. Plus Jakarta Sans dibundel melalui Fontsource tanpa permintaan ke server font eksternal. Energi 2 / Ritme 2 / Gerak 1; tidak ada animasi dekoratif.

## Ubah tampilan peta

- `src/components/PetaDesa.astro`: atur ulang wadah Leaflet, toolbar, legenda, dan direktori. Untuk peta hampir satu layar, pindahkan direktori dan filter ke panel samping; pada layar kecil, gunakan panel yang bisa dibuka-tutup. Taruh kontrol yang sering dipakai di atas kanvas tanpa menutupi atribusi. Panggil `invalidateSize()` pada peta setelah panel mengubah ukuran kanvas.
- `src/styles/global.css`: ubah tata letak `.atlas`, tinggi `.kanvas-peta`, posisi `.legenda-peta`, dan aturan layar kecil. `src/pages/index.astro` menentukan letak bagian peta di halaman. `src/components/SketsaPeta.astro` mengatur sketsa yang tampil saat peta gagal dimuat.
- Untuk mengganti **data**, bukan tampilan, minta batas desa dan dusun terverifikasi dari kantor desa atau sumber geospasial resmi (misalnya BIG). Siapkan GeoJSON WGS 84 untuk batas (`batas`), dusun (`dusun[].poligon`, plus nama, penduduk, rumah tangga, dan titik label), jalan dan perairan (`jalan[].jalur`, `perairan[].jalur`), serta penggunaan lahan (`lahan[].poligon`, plus jenis dan luas hektare). OSM bisa membantu melengkapi jalan atau sungai jika dicek silang dan dicantumkan atribusinya. Balik pasangan koordinat GeoJSON menjadi `[lintang, bujur]` sebelum dimasukkan ke `DESA_CONFIG`.
- Siapkan inventaris fasilitas (CSV atau Excel) dengan kolom nama, kategori, dusun, jam layanan, lintang, dan bujur untuk `fasilitas`. Opsional: kondisi, status kepemilikan, luas bangunan (m²), tahun, pengelola, dan kontak yang boleh dipublikasikan.
