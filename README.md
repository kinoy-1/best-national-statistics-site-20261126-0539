# Angka Nusantara — Portal Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kinoy-1/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kinoy-1/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539

**Angka Nusantara** adalah portal statistik Indonesia yang berjalan sepenuhnya luring
dari berkas statis: penduduk, ekonomi, ketenagakerjaan, pendidikan, dan kesehatan —
semua dengan angka nyata dari BPS beserta tahun rujukannya.

## Yang ada di dalam

- **Beranda** — 4 kartu KPI (penduduk 281,6 juta, PDB Rp22.427,6 triliun, inflasi 1,57%,
  kemiskinan 8,47%), grafik pertumbuhan ekonomi yang bisa diganti batang/garis dan
  difilter periodenya, sorotan, dan 5 provinsi terpadat.
- **Penduduk** — deret penduduk 2010–2024, 10 provinsi terpadat, dan tabel semua
  38 provinsi yang bisa diurutkan (penduduk, kepadatan, kemiskinan, IPM).
- **Ekonomi** — pertumbuhan PDB, inflasi, ekspor, dan struktur PDB menurut sektor.
- **Ketenagakerjaan** — TPT 2019–2025, formal vs informal, provinsi dengan
  pengangguran tertinggi dan terendah.
- **Pendidikan** — rata-rata lama sekolah 9,13 tahun, APS per jenjang, melek huruf.
- **Kesehatan** — harapan hidup 74,23 tahun, stunting 19,8%, kematian bayi, JKN.
- **Penjelajah Data** — bandingkan dua provinsi berdampingan (penduduk, kepadatan,
  kemiskinan, pengangguran, IPM) dengan tombol tukar dan acak, plus **Cerita Angka**,
  tur statistik terpandu 5 langkah.
- **Cari data** — pencarian langsung di 18 entri indikator, provinsi, dan fitur.
- **Sumber & metode** — asal setiap angka dan catatan metodologi.

## Teknologi

Situs statis tanpa build step dan tanpa permintaan jaringan: `app/index.html` +
`app/style.css` + modul ES (`main.js`, `views.js`, `charts.js`, `data.js`).
Grafik digambar sebagai SVG oleh `charts.js` — tanpa pustaka luar, tanpa CDN.

## Menjalankan lokal

```sh
node serve.ts        # http://localhost:8080
```

atau

```sh
python3 -m http.server -d app 8080
```

## Menyerahkan (program)

`main.ts` menyalin `app/` dan `screenshots/` ke `/output` dan menulis
`/output/dossier.json` dengan pustaka `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
