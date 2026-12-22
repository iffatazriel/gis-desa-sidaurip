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

Atlas lapangan yang tenang: hijau hutan untuk sampul, putih hangat untuk halaman data, dan aksen kuning tanah untuk tindakan utama. Garis kontur pada sketsa hanya motif kartografis, bukan informasi elevasi. Ritme bergantian antara panel peta yang dominan, tabel ringkas, dan panduan berkontras tinggi. Sistem font sans-serif mengutamakan keterbacaan tanpa permintaan font eksternal. Energi 2 / Ritme 3 / Gerak 1; tidak ada animasi dekoratif.
