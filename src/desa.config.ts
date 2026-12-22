// DESA_CONFIG: ganti blok ini untuk memakai atlas di desa lain.
// Koordinat memakai [lintang, bujur]. Data berstatus contoh harus
// diganti dan statusnya diubah setelah dikonfirmasi oleh kantor desa.
export const DESA_CONFIG = {
  nama: 'Sidaurip',
  kecamatan: 'Gandrungmangu',
  kabupaten: 'Cilacap',
  provinsi: 'Jawa Tengah',
  luasKm2: 13.37,
  penduduk: 7567,
  tahunBerdiri: 1985,
  pusat: [-7.57015, 108.83356],
  batas: [
    [-7.553, 108.821], [-7.552, 108.834], [-7.554, 108.850],
    [-7.567, 108.854], [-7.571, 108.851], [-7.584, 108.847],
    [-7.591, 108.833], [-7.589, 108.819], [-7.578, 108.813], [-7.568, 108.816],
  ],
  dusun: [
    { nama: 'Kuripan', penduduk: 1920, rumahTangga: 568, titikLabel: [-7.559, 108.824],
      poligon: [[-7.553, 108.821], [-7.552, 108.834], [-7.568, 108.832], [-7.568, 108.816]] },
    { nama: 'Sidaurip', penduduk: 2185, rumahTangga: 642, titikLabel: [-7.560, 108.840],
      poligon: [[-7.552, 108.834], [-7.554, 108.850], [-7.567, 108.854], [-7.571, 108.851], [-7.568, 108.832]] },
    { nama: 'Sidasari', penduduk: 1742, rumahTangga: 504, titikLabel: [-7.579, 108.823],
      poligon: [[-7.568, 108.816], [-7.568, 108.832], [-7.591, 108.833], [-7.589, 108.819], [-7.578, 108.813]] },
    { nama: 'Gebangsari', penduduk: 1720, rumahTangga: 497, titikLabel: [-7.582, 108.839],
      poligon: [[-7.568, 108.832], [-7.571, 108.851], [-7.584, 108.847], [-7.591, 108.833]] },
  ],
  jalan: [
    { nama: 'Jalan penghubung dusun', jenis: 'Jalan desa', jalur: [[-7.555, 108.831], [-7.563, 108.833], [-7.570, 108.834], [-7.577, 108.831], [-7.588, 108.831]] },
    { nama: 'Jalan lintas desa', jenis: 'Jalan desa', jalur: [[-7.565, 108.822], [-7.565, 108.828], [-7.564, 108.836], [-7.564, 108.846]] },
    { nama: 'Jalan Gebangsari', jenis: 'Jalan lingkungan', jalur: [[-7.577, 108.831], [-7.578, 108.837], [-7.581, 108.843], [-7.583, 108.846]] },
  ],
  perairan: [
    { nama: 'Kali Gebangsari', jenis: 'Sungai', jalur: [[-7.556, 108.846], [-7.562, 108.844], [-7.568, 108.847], [-7.575, 108.843], [-7.582, 108.840], [-7.586, 108.836]] },
    { nama: 'Saluran Sidasari', jenis: 'Irigasi', jalur: [[-7.570, 108.820], [-7.576, 108.822], [-7.581, 108.825], [-7.588, 108.825]] },
  ],
  lahan: [
    { nama: 'Petak Kuripan', jenis: 'Kebun', luasHa: 29, poligon: [[-7.559, 108.821], [-7.558, 108.825], [-7.562, 108.829], [-7.566, 108.826], [-7.565, 108.821]] },
    { nama: 'Petak Sidasari', jenis: 'Sawah', luasHa: 44, poligon: [[-7.574, 108.819], [-7.573, 108.826], [-7.578, 108.829], [-7.581, 108.825], [-7.580, 108.819]] },
    { nama: 'Petak Sidaurip', jenis: 'Permukiman', luasHa: 31, poligon: [[-7.559, 108.837], [-7.560, 108.844], [-7.565, 108.843], [-7.565, 108.837]] },
    { nama: 'Petak Gebangsari', jenis: 'Sawah', luasHa: 36, poligon: [[-7.575, 108.838], [-7.575, 108.844], [-7.578, 108.846], [-7.582, 108.841], [-7.580, 108.838]] },
  ],
  fasilitas: [
    { nama: 'Balai Desa Sidaurip', kategori: 'Balai desa', dusun: 'Sidaurip', jam: 'Senin–Jumat, 08.00–15.00', titik: [-7.5654, 108.8384],
      kondisi: 'Baik', kepemilikan: 'Aset pemerintah desa', luasBangunanM2: 240, tahun: 2008, pengelola: 'Pemerintah desa' },
    { nama: 'Masjid Al-Ikhlas', kategori: 'Masjid', dusun: 'Sidaurip', jam: 'Setiap hari, 04.00–21.00', titik: [-7.5643, 108.8445],
      kondisi: 'Baik', kepemilikan: 'Wakaf', luasBangunanM2: 180, pengelola: 'Pengurus masjid' },
    { nama: 'SD Negeri 1 Sidaurip', kategori: 'Sekolah', dusun: 'Sidaurip', jam: 'Senin–Sabtu, 07.00–13.00', titik: [-7.5609, 108.8386],
      kondisi: 'Perlu perawatan ringan', kepemilikan: 'Aset pemerintah daerah', luasBangunanM2: 450, tahun: 1995, pengelola: 'Pengelola sekolah' },
    { nama: 'Posyandu Melati', kategori: 'Posyandu', dusun: 'Sidaurip', jam: 'Selasa kedua, 08.00–11.00', titik: [-7.5650, 108.8486] },
    { nama: 'Puskesmas Pembantu Sidaurip', kategori: 'Puskesmas', dusun: 'Kuripan', jam: 'Senin–Sabtu, 08.00–12.00', titik: [-7.5629, 108.8260] },
    { nama: 'Pasar Kuripan', kategori: 'Pasar', dusun: 'Kuripan', jam: 'Setiap hari, 05.00–11.00', titik: [-7.5650, 108.8225] },
    { nama: 'Masjid Nurul Huda', kategori: 'Masjid', dusun: 'Kuripan', jam: 'Setiap hari, 04.00–21.00', titik: [-7.5576, 108.8263] },
    { nama: 'Sentra Keripik Kuripan', kategori: 'UMKM', dusun: 'Kuripan', jam: 'Senin–Sabtu, 08.00–16.00', titik: [-7.5611, 108.8200] },
    { nama: 'SD Negeri 2 Sidaurip', kategori: 'Sekolah', dusun: 'Sidasari', jam: 'Senin–Sabtu, 07.00–13.00', titik: [-7.5760, 108.8245] },
    { nama: 'Posyandu Mawar', kategori: 'Posyandu', dusun: 'Sidasari', jam: 'Kamis kedua, 08.00–11.00', titik: [-7.5805, 108.8194] },
    { nama: 'Jalur Sawah Sidasari', kategori: 'Wisata', dusun: 'Sidasari', jam: 'Setiap hari, 06.00–17.00', titik: [-7.5852, 108.8271] },
    { nama: 'Masjid Baitussalam', kategori: 'Masjid', dusun: 'Gebangsari', jam: 'Setiap hari, 04.00–21.00', titik: [-7.5775, 108.8392] },
    { nama: 'Pemandangan Kali Gebangsari', kategori: 'Wisata', dusun: 'Gebangsari', jam: 'Setiap hari, 06.00–17.00', titik: [-7.5810, 108.8451] },
    { nama: 'Dapur Olahan Gebangsari', kategori: 'UMKM', dusun: 'Gebangsari', jam: 'Senin–Sabtu, 09.00–16.00', titik: [-7.5859, 108.8378] },
  ],
  statistik: {
    usia: [{ label: '0–14 tahun', nilai: 1843 }, { label: '15–24 tahun', nilai: 1246 }, { label: '25–44 tahun', nilai: 2378 }, { label: '45–64 tahun', nilai: 1540 }, { label: '65 tahun ke atas', nilai: 560 }],
    pekerjaan: [{ label: 'Pertanian', nilai: 46 }, { label: 'Perdagangan', nilai: 20 }, { label: 'Jasa', nilai: 15 }, { label: 'Industri', nilai: 11 }, { label: 'Lainnya', nilai: 8 }],
    pendidikan: [{ label: 'Belum tamat SD', nilai: 10 }, { label: 'SD', nilai: 34 }, { label: 'SMP', nilai: 25 }, { label: 'SMA/SMK', nilai: 26 }, { label: 'Perguruan tinggi', nilai: 5 }],
    jenisKelamin: [{ label: 'Perempuan', nilai: 3765 }, { label: 'Laki-laki', nilai: 3802 }],
    rumahTangga: [{ anggota: 1, jumlah: 130 }, { anggota: 2, jumlah: 300 }, { anggota: 3, jumlah: 650 }, { anggota: 4, jumlah: 768 }, { anggota: 5, jumlah: 363 }],
  },
  profil: {
    ringkasan: 'Desa di bagian selatan Kecamatan Gandrungmangu, Kabupaten Cilacap, Jawa Tengah.',
    sejarah: 'Sidaurip dibentuk pada 1985 melalui pemekaran dari Desa Cisumur. Wilayah awalnya terdiri atas Dusun Sidasari dan Kuripan. Nama Sidaurip menggabungkan kedua nama dusun tersebut.',
    tetangga: [
      { arah: 'Utara', nama: 'Desa Bulusari' },
      { arah: 'Timur', nama: 'Desa Gandrungmanis, Layansari, dan Gintungreja' },
      { arah: 'Selatan', nama: 'Kecamatan Kampung Laut' },
      { arah: 'Barat', nama: 'Desa Cisumur' },
    ],
    sumber: { nama: 'Profil Sidaurip, Wikipedia Bahasa Indonesia', url: 'https://id.wikipedia.org/wiki/Sidaurip,_Gandrungmangu,_Cilacap' },
  },
  potensi: [
    { kategori: 'Pertanian', judul: 'Padi dan hasil kebun', deskripsi: 'Petakan lahan sawah, saluran irigasi, dan kelompok tani untuk melihat kebutuhan serta peluang pascapanen.' },
    { kategori: 'Wisata', judul: 'Susur sawah dan sungai', deskripsi: 'Catat jalur yang bisa dilalui, titik istirahat, dan akses warga sebelum menyusun rute wisata desa.' },
    { kategori: 'UMKM', judul: 'Olahan pangan rumahan', deskripsi: 'Himpun lokasi produsen, jenis produk, dan waktu layanan agar hasil usaha warga lebih mudah ditemukan.' },
    { kategori: 'BUMDes', judul: 'Pemasaran hasil desa', deskripsi: 'Kaji peluang BUMDes untuk menghubungkan produsen dengan pasar dan mendukung distribusi produk lokal.' },
  ],
  contoh: { batas: true, poligonDusun: true, fasilitas: true, statistik: true, potensi: true, jalan: true, perairan: true, lahan: true },
} satisfies {
  nama: string; kecamatan: string; kabupaten: string; provinsi: string;
  luasKm2: number; penduduk: number; tahunBerdiri: number; pusat: Koordinat; batas: Koordinat[];
  dusun: { nama: string; penduduk: number; rumahTangga: number; titikLabel: Koordinat; poligon: Koordinat[] }[];
  fasilitas: Fasilitas[];
  jalan: Jalur[]; perairan: Jalur[];
  lahan: { nama: string; jenis: string; luasHa: number; poligon: Koordinat[] }[];
  statistik: Record<'usia' | 'pekerjaan' | 'pendidikan' | 'jenisKelamin', { label: string; nilai: number }[]>
    & { rumahTangga: { anggota: number; jumlah: number }[] };
  profil: { ringkasan: string; sejarah: string; tetangga: { arah: string; nama: string }[]; sumber: { nama: string; url: string } };
  potensi: { kategori: string; judul: string; deskripsi: string }[];
  contoh: Record<'batas' | 'poligonDusun' | 'fasilitas' | 'statistik' | 'potensi' | 'jalan' | 'perairan' | 'lahan', boolean>;
};

export type Koordinat = [number, number];
type Jalur = { nama: string; jenis: string; jalur: Koordinat[] };
export type Fasilitas = {
  nama: string; kategori: string; dusun: string; jam: string; titik: Koordinat;
  kondisi?: string; kepemilikan?: string; luasBangunanM2?: number; tahun?: number; pengelola?: string; kontak?: string;
};
