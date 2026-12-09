# Portofolio Developer

## Jalankan secara lokal

```sh
npm install
npm run dev -- --background
npm run build
```

Gunakan `npm run astro -- dev stop` untuk menghentikan server lokal.

## Isi profil

Isi nama, keahlian, pengalaman, dan kontak di `src/data/profile.ts`. Untuk mengaktifkan tautan **Unduh CV**, simpan berkasnya sebagai `public/cv.pdf` dan atur `cv: '/cv.pdf'`.

## Tambahkan proyek

Simpan gambar proyek di `src/assets/projects/`, lalu tambahkan satu file `.md` per proyek di `src/content/projects/`. Contoh format:

```md
---
title: "Nama proyek"
summary: "Masalah yang diselesaikan proyek ini."
contribution: "Bagian yang saya kerjakan."
stack: ["Astro", "Tailwind CSS"]
publishedAt: 2026-12-09
visual: "../../assets/projects/nama-proyek.png"
visualAlt: "Deskripsi singkat isi gambar proyek."
---
```

Gunakan `github` dan `demo` untuk URL repositori dan demo, jika tersedia. Beranda menampilkan maksimal enam proyek terbaru berdasarkan `publishedAt`. Tautan ke katalog `/proyek` muncul saat jumlahnya lebih dari enam.
