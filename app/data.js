// Angka Nusantara — data. Semua angka dari publikasi Badan Pusat Statistik (BPS)
// dan sumber resmi pemerintah; tahun rujukan tertulis pada setiap indikator.
// Angka provinsi dibulatkan ke satu desimal.

export const NATIONAL = {
  penduduk: { value: 281.6, unit: 'juta jiwa', label: 'Penduduk', year: 2024, source: 'BPS, Proyeksi Penduduk pertengahan 2024', note: 'naik 1,5 juta dari 2023', delta: '+0,54%', deltaKind: 'up' },
  pdb: { value: 22427.6, unit: 'Rp triliun', label: 'PDB (harga berlaku)', year: 2024, source: 'BPS, PDB 2024', note: 'tumbuh 5,03% dari 2023', delta: '+5,03%', deltaKind: 'up' },
  inflasi: { value: 1.57, unit: '% y-on-y', label: 'Inflasi', year: 'Des 2024', source: 'BPS, IHK Desember 2024', note: 'terendah sejak 2021', delta: '−1,04 poin', deltaKind: 'down' },
  tpt: { value: 4.76, unit: '%', label: 'Pengangguran (TPT)', year: 'Feb 2025', source: 'BPS, Sakernas Februari 2025', note: 'turun dari 4,82% (Feb 2024)', delta: '−0,06 poin', deltaKind: 'down' },
  miskin: { value: 8.47, unit: '%', label: 'Penduduk miskin', year: 'Mar 2025', source: 'BPS, Kemiskinan Maret 2025', note: '21,98 juta jiwa', delta: '−0,10 poin', deltaKind: 'down' },
  gini: { value: 0.375, unit: 'rasio', label: 'Rasio Gini', year: 'Mar 2025', source: 'BPS, Gini Maret 2025', note: 'ketimpangan menyempit', delta: '−0,004', deltaKind: 'down' },
  ipm: { value: 75.02, unit: 'poin', label: 'Indeks Pembangunan Manusia', year: 2024, source: 'BPS, IPM 2024', note: 'kategori tinggi', delta: '+0,63', deltaKind: 'up' },
  ekspor: { value: 264.7, unit: 'US$ miliar', label: 'Ekspor', year: 2024, source: 'BPS, Perdagangan 2024', note: 'surplus US$31,04 miliar', delta: '+2,29%', deltaKind: 'up' },
};

// Deret waktu nasional (nilai, tahun)
export const SERIES = {
  pdbGrowth: { title: 'Pertumbuhan ekonomi', unit: '%', years: [2019, 2020, 2021, 2022, 2023, 2024], values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS, Pertumbuhan Ekonomi 2019–2024' },
  inflasi: { title: 'Inflasi tahunan', unit: '%', years: [2019, 2020, 2021, 2022, 2023, 2024], values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS, IHK 2019–2024' },
  penduduk: { title: 'Jumlah penduduk', unit: 'juta jiwa', years: [2010, 2015, 2020, 2022, 2024], values: [237.6, 255.5, 270.2, 275.8, 281.6], source: 'BPS, Sensus Penduduk & proyeksi' },
  miskin: { title: 'Tingkat kemiskinan', unit: '%', years: [2019, 2020, 2021, 2022, 2023, 2024, 2025], values: [9.22, 9.78, 10.14, 9.54, 9.36, 8.57, 8.47], source: 'BPS, Kemiskinan 2019–2025' },
  tpt: { title: 'Tingkat pengangguran terbuka', unit: '%', years: [2019, 2020, 2021, 2022, 2023, 2024, 2025], values: [5.28, 7.07, 6.49, 5.86, 5.45, 4.91, 4.76], source: 'BPS, Sakernas 2019–2025' },
  ekspor: { title: 'Nilai ekspor', unit: 'US$ miliar', years: [2020, 2021, 2022, 2023, 2024], values: [163.19, 231.61, 291.90, 258.82, 264.70], source: 'BPS, Perdagangan 2020–2024' },
  ipm: { title: 'Indeks Pembangunan Manusia', unit: 'poin', years: [2019, 2020, 2021, 2022, 2023, 2024], values: [71.92, 71.94, 72.29, 72.91, 74.39, 75.02], source: 'BPS, IPM 2019–2024' },
  stunting: { title: 'Prevalensi stunting balita', unit: '%', years: [2019, 2021, 2022, 2023, 2024], values: [27.7, 24.4, 21.6, 21.5, 19.8], source: 'Kemenkes, SSGI 2019–2024' },
};

// 38 provinsi: penduduk (juta, 2024), kemiskinan (%, Sep 2024), TPT (%, Agu 2024),
// IPM (poin, 2024), kepadatan (jiwa/km², 2024). Dibulatkan dari publikasi BPS.
export const PROVINCES = [
  { name: 'Aceh', penduduk: 5.6, miskin: 14.2, tpt: 5.7, ipm: 74.1, padat: 96 },
  { name: 'Sumatera Utara', penduduk: 16.0, miskin: 7.7, tpt: 5.4, ipm: 75.3, padat: 220 },
  { name: 'Sumatera Barat', penduduk: 5.8, miskin: 5.3, tpt: 5.5, ipm: 76.4, padat: 139 },
  { name: 'Riau', penduduk: 6.8, miskin: 6.6, tpt: 4.1, ipm: 76.3, padat: 78 },
  { name: 'Jambi', penduduk: 3.7, miskin: 7.2, tpt: 4.5, ipm: 74.4, padat: 74 },
  { name: 'Sumatera Selatan', penduduk: 9.0, miskin: 10.8, tpt: 4.3, ipm: 73.2, padat: 99 },
  { name: 'Bengkulu', penduduk: 2.1, miskin: 12.5, tpt: 3.5, ipm: 74.7, padat: 105 },
  { name: 'Lampung', penduduk: 9.4, miskin: 10.7, tpt: 4.2, ipm: 72.5, padat: 270 },
  { name: 'Kep. Bangka Belitung', penduduk: 1.5, miskin: 4.0, tpt: 3.9, ipm: 74.9, padat: 93 },
  { name: 'Kepulauan Riau', penduduk: 2.3, miskin: 5.1, tpt: 6.1, ipm: 79.1, padat: 276 },
  { name: 'DKI Jakarta', penduduk: 10.7, miskin: 4.1, tpt: 6.2, ipm: 84.1, padat: 16099 },
  { name: 'Jawa Barat', penduduk: 49.9, miskin: 7.1, tpt: 6.3, ipm: 75.2, padat: 1416 },
  { name: 'Jawa Tengah', penduduk: 37.9, miskin: 10.5, tpt: 4.8, ipm: 74.2, padat: 1158 },
  { name: 'DI Yogyakarta', penduduk: 3.7, miskin: 10.8, tpt: 3.5, ipm: 81.6, padat: 1183 },
  { name: 'Jawa Timur', penduduk: 41.8, miskin: 9.8, tpt: 4.2, ipm: 75.3, padat: 874 },
  { name: 'Banten', penduduk: 12.4, miskin: 5.5, tpt: 6.5, ipm: 76.5, padat: 1287 },
  { name: 'Bali', penduduk: 4.4, miskin: 4.0, tpt: 2.1, ipm: 78.9, padat: 758 },
  { name: 'Nusa Tenggara Barat', penduduk: 5.7, miskin: 12.5, tpt: 3.0, ipm: 72.2, padat: 306 },
  { name: 'Nusa Tenggara Timur', penduduk: 5.7, miskin: 18.9, tpt: 2.8, ipm: 68.4, padat: 117 },
  { name: 'Kalimantan Barat', penduduk: 5.8, miskin: 6.9, tpt: 4.3, ipm: 72.6, padat: 39 },
  { name: 'Kalimantan Tengah', penduduk: 2.8, miskin: 5.1, tpt: 3.6, ipm: 74.3, padat: 18 },
  { name: 'Kalimantan Selatan', penduduk: 4.4, miskin: 4.1, tpt: 4.2, ipm: 75.7, padat: 113 },
  { name: 'Kalimantan Timur', penduduk: 4.0, miskin: 5.8, tpt: 5.0, ipm: 79.7, padat: 31 },
  { name: 'Kalimantan Utara', penduduk: 0.7, miskin: 6.5, tpt: 4.2, ipm: 76.5, padat: 10 },
  { name: 'Sulawesi Utara', penduduk: 2.8, miskin: 7.2, tpt: 5.8, ipm: 76.0, padat: 199 },
  { name: 'Sulawesi Tengah', penduduk: 3.1, miskin: 11.4, tpt: 3.1, ipm: 73.0, padat: 50 },
  { name: 'Sulawesi Selatan', penduduk: 9.4, miskin: 8.0, tpt: 4.4, ipm: 75.8, padat: 202 },
  { name: 'Sulawesi Tenggara', penduduk: 2.8, miskin: 10.7, tpt: 3.3, ipm: 74.6, padat: 73 },
  { name: 'Gorontalo', penduduk: 1.3, miskin: 14.6, tpt: 3.4, ipm: 72.2, padat: 110 },
  { name: 'Sulawesi Barat', penduduk: 1.6, miskin: 10.5, tpt: 2.6, ipm: 70.5, padat: 94 },
  { name: 'Maluku', penduduk: 2.0, miskin: 15.2, tpt: 6.9, ipm: 72.9, padat: 43 },
  { name: 'Maluku Utara', penduduk: 1.5, miskin: 6.0, tpt: 4.4, ipm: 72.7, padat: 46 },
  { name: 'Papua Barat', penduduk: 1.3, miskin: 19.4, tpt: 4.5, ipm: 68.9, padat: 20 },
  { name: 'Papua', penduduk: 1.1, miskin: 17.3, tpt: 3.5, ipm: 64.9, padat: 13 },
  { name: 'Papua Selatan', penduduk: 0.5, miskin: 20.1, tpt: 3.9, ipm: 64.5, padat: 4 },
  { name: 'Papua Tengah', penduduk: 1.4, miskin: 29.8, tpt: 3.4, ipm: 64.0, padat: 23 },
  { name: 'Papua Pegunungan', penduduk: 1.5, miskin: 33.4, tpt: 2.6, ipm: 62.1, padat: 28 },
  { name: 'Papua Barat Daya', penduduk: 0.6, miskin: 18.8, tpt: 5.2, ipm: 69.2, padat: 16 },
];

export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.98 },
  { name: 'Perdagangan', share: 12.97 },
  { name: 'Pertanian, kehutanan, perikanan', share: 11.91 },
  { name: 'Konstruksi', share: 10.06 },
  { name: 'Pertambangan & penggalian', share: 8.46 },
  { name: 'Transportasi & pergudangan', share: 5.69 },
  { name: 'Informasi & komunikasi', share: 4.21 },
  { name: 'Jasa keuangan & asuransi', share: 4.02 },
  { name: 'Lainnya', share: 23.70 },
];

export const EDUCATION = {
  rls: { value: 9.13, unit: 'tahun', label: 'Rata-rata lama sekolah', year: 2024, source: 'BPS, IPM 2024' },
  hls: { value: 13.37, unit: 'tahun', label: 'Harapan lama sekolah', year: 2024, source: 'BPS, IPM 2024' },
  aps7: { value: 99.45, unit: '%', label: 'APS usia 7–12 tahun', year: 2024, source: 'BPS, Susenas 2024' },
  aps13: { value: 95.87, unit: '%', label: 'APS usia 13–15 tahun', year: 2024, source: 'BPS, Susenas 2024' },
  aps16: { value: 78.43, unit: '%', label: 'APS usia 16–18 tahun', year: 2024, source: 'BPS, Susenas 2024' },
  melek: { value: 96.53, unit: '%', label: 'Angka melek huruf 15+', year: 2024, source: 'BPS, Susenas 2024' },
};

export const HEALTH = {
  ahh: { value: 74.23, unit: 'tahun', label: 'Angka harapan hidup', year: 2024, source: 'BPS, IPM 2024' },
  akb: { value: 16.9, unit: 'per 1.000 kelahiran', label: 'Angka kematian bayi', year: 2023, source: 'BPS, SDKI/Susenas' },
  stunting: { value: 19.8, unit: '%', label: 'Stunting balita', year: 2024, source: 'Kemenkes, SSGI 2024' },
  bpjs: { value: 97.8, unit: '%', label: 'Penduduk terdaftar JKN', year: 2024, source: 'BPJS Kesehatan, 2024' },
};

export const WORK = {
  bekerja: { value: 145.77, unit: 'juta orang', label: 'Penduduk bekerja', year: 'Feb 2025', source: 'BPS, Sakernas Feb 2025' },
  formal: { value: 41.3, unit: '%', label: 'Pekerja formal', year: 'Feb 2025', source: 'BPS, Sakernas Feb 2025' },
  informal: { value: 58.7, unit: '%', label: 'Pekerja informal', year: 'Feb 2025', source: 'BPS, Sakernas Feb 2025' },
  upah: { value: 3.09, unit: 'Rp juta/bulan', label: 'Rata-rata upah buruh', year: 'Feb 2025', source: 'BPS, Sakernas Feb 2025' },
};

export const SEARCH_INDEX = [
  { kind: 'Indikator', title: 'Jumlah penduduk Indonesia', text: '281,6 juta jiwa (2024). Jawa Barat provinsi terpadat dengan 49,9 juta jiwa.', route: '#/penduduk' },
  { kind: 'Indikator', title: 'Pertumbuhan ekonomi (PDB)', text: 'PDB 2024 Rp22.427,6 triliun, tumbuh 5,03%. Sektor terbesar: industri pengolahan 18,98%.', route: '#/ekonomi' },
  { kind: 'Indikator', title: 'Inflasi', text: 'Inflasi Desember 2024 sebesar 1,57% year-on-year, terendah sejak 2021.', route: '#/ekonomi' },
  { kind: 'Indikator', title: 'Tingkat pengangguran terbuka', text: 'TPT Februari 2025 sebesar 4,76%. Tertinggi di Banten (6,5%) dan Jawa Barat (6,3%).', route: '#/kerja' },
  { kind: 'Indikator', title: 'Kemiskinan', text: 'Tingkat kemiskinan Maret 2025 sebesar 8,47% atau 21,98 juta jiwa.', route: '#/penduduk' },
  { kind: 'Indikator', title: 'Indeks Pembangunan Manusia', text: 'IPM 2024 sebesar 75,02 (kategori tinggi). Tertinggi DKI Jakarta 84,1.', route: '#/pendidikan' },
  { kind: 'Indikator', title: 'Ekspor dan impor', text: 'Ekspor 2024 US$264,70 miliar, impor US$233,66 miliar, surplus US$31,04 miliar.', route: '#/ekonomi' },
  { kind: 'Indikator', title: 'Rata-rata lama sekolah', text: 'Rata-rata lama sekolah penduduk 25+ tahun sebesar 9,13 tahun (2024).', route: '#/pendidikan' },
  { kind: 'Indikator', title: 'Angka harapan hidup', text: 'Angka harapan hidup saat lahir 74,23 tahun (2024).', route: '#/kesehatan' },
  { kind: 'Indikator', title: 'Stunting balita', text: 'Prevalensi stunting turun ke 19,8% pada 2024 dari 27,7% pada 2019.', route: '#/kesehatan' },
  { kind: 'Indikator', title: 'Pekerja formal dan informal', text: 'Pekerja formal 41,3% dan informal 58,7% dari 145,77 juta penduduk bekerja (Feb 2025).', route: '#/kerja' },
  { kind: 'Indikator', title: 'Upah buruh', text: 'Rata-rata upah buruh Rp3,09 juta per bulan (Februari 2025).', route: '#/kerja' },
  { kind: 'Fitur', title: 'Penjelajah Data — bandingkan provinsi', text: 'Bandingkan dua provinsi berdampingan: penduduk, kemiskinan, pengangguran, IPM, dan kepadatan.', route: '#/penjelajah' },
  { kind: 'Fitur', title: 'Cerita Angka — tur statistik terpandu', text: 'Tur lima langkah yang memandu Anda dari penduduk sampai kesehatan Indonesia.', route: '#/penjelajah' },
  { kind: 'Provinsi', title: 'DKI Jakarta', text: 'Penduduk 10,7 juta; IPM tertinggi 84,1; kepadatan 16.099 jiwa/km².', route: '#/penjelajah' },
  { kind: 'Provinsi', title: 'Jawa Barat', text: 'Provinsi terpadat: 49,9 juta jiwa; TPT 6,3%; IPM 75,2.', route: '#/penjelajah' },
  { kind: 'Provinsi', title: 'Papua Pegunungan', text: 'Kemiskinan tertinggi 33,4% (Sep 2024); IPM terendah 62,1.', route: '#/penjelajah' },
  { kind: 'Provinsi', title: 'Bali', text: 'Pengangguran terendah 2,1%; kemiskinan 4,0%; IPM 78,9.', route: '#/penjelajah' },
];

export const TOUR_STEPS = [
  { title: 'Langkah 1 — Seberapa besar Indonesia?', body: '281,6 juta jiwa tinggal di Indonesia pada 2024 — negara terpadat keempat di dunia. Hampir 56% tinggal di Pulau Jawa, dan Jawa Barat sendiri berpenduduk 49,9 juta jiwa, lebih besar dari banyak negara.' },
  { title: 'Langkah 2 — Ekonominya tumbuh stabil', body: 'PDB 2024 mencapai Rp22.427,6 triliun dan tumbuh 5,03%. Sejak 2021 ekonomi tumbuh di atas 5% setiap tahun, ditopang industri pengolahan (18,98% PDB) dan konsumsi rumah tangga.' },
  { title: 'Langkah 3 — Harga makin terkendali', body: 'Inflasi Desember 2024 hanya 1,57% year-on-year — terendah sejak 2021. Bandingkan dengan 2022, saat inflasi sempat menyentuh 5,51% setelah penyesuaian harga BBM.' },
  { title: 'Langkah 4 — Pekerjaan dan kemiskinan membaik', body: 'Pengangguran turun ke 4,76% (Feb 2025) dan kemiskinan ke 8,47% (Mar 2025) — terendah sepanjang sejarah pencatatan BPS. Tapi 58,7% pekerja masih bekerja di sektor informal.' },
  { title: 'Langkah 5 — Manusia yang makin sehat dan terdidik', body: 'IPM 2024 mencapai 75,02, harapan hidup 74,23 tahun, dan stunting balita turun ke 19,8%. Tantangannya: kesenjangan antarprovinsi — IPM DKI Jakarta 84,1, Papua Pegunungan 62,1.' },
];
