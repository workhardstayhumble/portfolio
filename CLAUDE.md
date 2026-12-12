# CLAUDE.md

Website portfolio pribadi dengan Astro 7, Tailwind CSS 4, dan TypeScript strict. Baca juga [AGENTS.md](AGENTS.md) untuk perintah dev server dan dokumentasi Astro.

## Sumber acuan

- [docs/DESIGN.md](docs/DESIGN.md): spesifikasi visual. **Desain Figma adalah source of truth.**
- [docs/ROADMAP.md](docs/ROADMAP.md): urutan pekerjaan dan acceptance criteria per section.
- Jangan mengarang nilai desain. Nilai bertanda **[cek Figma]** harus diambil dari Figma dulu.

## Figma MCP

- File key `yQDc2NNF6rCs6mNCJHObNU`. Node ID tiap section ada di DESIGN.md.
- Panggil `get_design_context` per section, jangan untuk frame `19:2` utuh.
- Output Figma (React + Tailwind) hanya referensi. Ubah ke komponen `.astro` dan token proyek.
- Unduh aset ke `src/assets/`. Jangan pakai URL Figma di kode.
- Jangan mengubah file Figma.

## Aturan pengembangan

- Kerjakan satu fase ROADMAP per sesi kerja. Jangan menambah fitur di luar ROADMAP.
- Jangan menginstal dependensi tanpa persetujuan pengguna.
- Pakai ulang komponen dan data yang sudah ada sebelum membuat yang baru. Buat komponen hanya jika dipakai lebih dari sekali atau memperjelas struktur.
- Warna, font, radius, dan shadow diambil dari token di `src/styles/global.css`. Jangan menulis hex langsung di komponen.
- Konten (proyek, pengalaman, profil) ada di `src/content/` dan `src/data/`, bukan di-hardcode di komponen.
- Jangan membuat data palsu. Data yang belum ada disembunyikan, atau diberi placeholder yang jelas jika pengguna setuju.
- Tanpa JavaScript di sisi klien kecuali dibutuhkan, misalnya untuk toggle menu mobile.

## Kualitas

- Aksesibilitas: HTML semantik, satu `h1`, urutan heading benar, focus ring terlihat, target sentuh minimal 44 px, kontras WCAG AA, dan `alt` pada gambar.
- Responsif: mobile-first. Uji di 360, 768, dan 1280 px. Catat keputusan responsif di DESIGN.md.
- Performa: gambar lewat `astro:assets` dengan ukuran eksplisit. Gambar hero tanpa lazy loading. Hanya memuat berat font yang dipakai.
- Hindari AI slop: tanpa emoji dekoratif, gradien, glow, atau animasi berulang yang tidak ada di Figma.

## Verifikasi

- `npm run build` harus lolos sebelum fase dianggap selesai.
- Bandingkan hasil dengan screenshot node Figma terkait.
- Commit hanya jika diminta.
