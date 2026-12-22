export const warnaJalan = '#824622';
export const warnaPerairan = '#175e9a';
const paletLahan = ['#548043', '#ae831e', '#925b76', '#347f7d', '#686999', '#9c5e37'];

export function warnaJenisLahan(daftar: { jenis: string }[]) {
  const jenis = [...new Set(daftar.map((lahan) => lahan.jenis))];
  return new Map(jenis.map((nama, i) => [nama, paletLahan[i % paletLahan.length]]));
}
