export const warnaJalan = '#824622';
export const warnaPerairan = '#175e9a';
const paletLahan = ['#548043', '#ae831e', '#925b76', '#347f7d', '#686999', '#9c5e37'];

export const warnaKategoriPeta: Record<string, string> = {
  Pemerintahan: '#b45309',
  Kesehatan: '#dc2626',
  Pendidikan: '#2563eb',
  'Tempat ibadah': '#059669',
  'Olahraga dan wisata': '#0891b2',
  'Toko dan warung': '#ea580c',
  Jasa: '#334155',
  Pemakaman: '#57534e',
};

const cadanganWarnaKategori = [
  '#b45309',
  '#059669',
  '#2563eb',
  '#dc2626',
  '#0891b2',
  '#ea580c',
  '#334155',
  '#57534e',
];

export function ambilWarnaKategori(kategori: string, indeks = 0): string {
  return warnaKategoriPeta[kategori] ?? cadanganWarnaKategori[indeks % cadanganWarnaKategori.length];
}

export const warnaDusunPeta = ['#22c55e', '#f59e0b', '#06b6d4', '#f97316', '#84cc16', '#3b82f6'];

export function warnaJenisLahan(daftar: { jenis: string }[]) {
  const jenis = [...new Set(daftar.map((lahan) => lahan.jenis))];
  return new Map(jenis.map((nama, i) => [nama, paletLahan[i % paletLahan.length]]));
}
