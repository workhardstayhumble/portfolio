# DESIGN.md

Spesifikasi visual website portfolio. **Desain Figma adalah source of truth.** Dokumen ini merangkum hasil analisis Figma MCP. Jika ada perbedaan, Figma yang menang. Nilai yang ditandai **[cek Figma]** belum diverifikasi dan tidak boleh ditebak.

## Referensi Figma

- File: `https://www.figma.com/design/yQDc2NNF6rCs6mNCJHObNU/Untitled`
- File key: `yQDc2NNF6rCs6mNCJHObNU`
- Frame utama: `19:2` ("Html → Body"), 1280 × 5781 px, desktop saja.
- Figma variables: tidak ada. Semua nilai di-hardcode di desain, jadi token dibuat sendiri di CSS dari nilai di bawah.

| # | Section | Node ID | Tinggi (px) |
|---|---|---|---|
| 1 | Navigation bar | `19:3` | 76 |
| 2 | Hero | `19:22` | 662 |
| 3 | Selected Projects | `19:63` | 1870 |
| 4 | Work Experience | `19:176` | 1218 |
| 5 | About Me & Expertise | `19:273` | 1334 |
| 6 | Contact | `19:364` | 514 |
| 7 | Footer | `19:387` | 107 |

Untuk detail per section (copy, ukuran, aset), panggil `get_design_context` per node ID di atas. Jangan memanggil frame `19:2` utuh: output terlalu besar (sekitar 115 KB).

## Layout

- Lebar desain 1280 px. Gutter horizontal 32 px.
- Padding vertikal section: 128 px (atas dan bawah).
- Max-width konten: **[cek Figma]**.
- Desain mobile/tablet: **tidak ada di Figma**. Breakpoint ditentukan saat implementasi dan wajib dicatat di bagian "Keputusan responsif" di bawah.

### Struktur per section

1. **Nav**: logo teks "Gabriel." di kiri. Di kanan, 4 link teks dan 1 tombol CTA pill dengan ikon. Label link dan CTA: **[cek Figma]**.
2. **Hero**: teks "DEVELOPER" berukuran sangat besar dan pudar di latar. Headline "AI Augmented Software Engineer & Technology Enthusiast.", paragraf intro, dan 2 tombol. Di kanan ada foto profil dengan badge mengambang.
3. **Selected Projects**: judul "Selected Projects" dan deskripsi singkat. Berisi 4 proyek, salah satunya Aetheris Cloud, Lumina Studio, dan Synthetix AI. Nama proyek keempat: **[cek Figma]**. Posisi mockup dan teks berselang-seling kiri-kanan. Tiap proyek: mockup, label kecil, judul, deskripsi, tag teknologi, tombol "View Project", dan link "GitHub Repository".
4. **Work Experience**: judul "My Professional Journey". Timeline 3 entri. Kolom kiri: periode, jabatan, perusahaan. Kolom kanan: ringkasan dan daftar poin. Contoh jabatan: "Senior Software Engineer", "Full-Stack Developer", "Software Engineer".
5. **About Me & Expertise**: kartu dengan ukuran bervariasi. Isi: kartu besar dengan gambar ("Engineering with Editorial Restraint"), kartu "Clarity Over Complexity", kartu pendidikan (B.Sc. in Computer Science), kartu workflow ("Local-First Sync & AI Tooling"), lalu grid 6 kartu keahlian (Frontend Development, Backend Development, Software Engineering, UI/UX Design, AI Assisted Development, Developer Tools).
6. **Contact**: blok latar biru tua penuh. Judul "Let's Build Something Meaningful Together.", paragraf, dan tombol. Detail lain: **[cek Figma]**.
7. **Footer**: logo, link navigasi, ikon GitHub dan LinkedIn, link "Back to top" dengan ikon.

## Color palette

| Token (usulan) | Hex | Peran |
|---|---|---|
| `--color-bg` | `#fcf9f8` | Latar halaman |
| `--color-surface-1` | `#f6f3f2` | Latar permukaan |
| `--color-surface-2` | `#f0edec` | Latar permukaan |
| `--color-surface-3` | `#ebe7e7` | Latar permukaan |
| `--color-ink` | `#1c1b1b` | Teks utama |
| `--color-ink-muted` | `#444656` | Teks sekunder |
| `--color-accent` | `#1e35e7` | Teks aksen, link |
| `--color-accent-fill` | `#4054ff` | Latar tombol utama |
| `--color-accent-soft` | `#dfe0ff` | Latar tag/chip |
| `--color-accent-softer` | `#ecebff` | Teks terang di latar gelap |
| `--color-accent-muted` | `#bdc2ff` | Teks sekunder di latar gelap |
| `--color-border` | `#c5c5d9` | Border. Dipakai dengan opacity 30%, 40%, 50% |
| `--color-contact` | `#000964` | Latar section Contact |

Warna lain yang muncul: `#dbdbdb` (latar abu), `#ffffffcc` (putih 80%, misalnya badge di atas foto), `#fcf9f8e6` (latar nav 90%, **[cek Figma]** apakah memakai blur).

Pemetaan pasti warna ke tiap elemen: **[cek Figma]** per section.

## Typography

Tiga font. Semuanya ditentukan oleh Figma, jadi jangan diganti.

| Font | Berat | Fungsi |
|---|---|---|
| Space Grotesk | Bold | Display dan heading |
| Inter | Regular, Medium, Semi Bold | Body, link, tombol |
| JetBrains Mono | Medium | Label, tag, meta, tanggal |

| Peran | Font | Size / line-height (px) | Tracking (px) |
|---|---|---|---|
| Teks latar "DEVELOPER" | Space Grotesk Bold | 192 / 163.2 | -7.68 |
| H1 hero | Space Grotesk Bold | 64 / 68 | -1.92 |
| H2 section | Space Grotesk Bold | 44 / 50 | -0.88 |
| H3 judul proyek | Space Grotesk Bold | 28 / 34 | -0.42 |
| Logo | Space Grotesk Bold | 22 | -0.22 (**[cek Figma]**) |
| Body besar | Inter | 18 / 28 | — |
| Body | Inter | 16 / 26, 15 / 24 | — |
| Label mono kecil | JetBrains Mono Medium | 11 / 16 | 0.44 |
| Label mono | JetBrains Mono Medium | 13 / 18 | 0.26 |

Pemetaan tracking ke peran diambil dari kemunculan bersama di kode Figma. Verifikasi saat mengerjakan tiap section.

## Spacing

- Skala dasar kelipatan 4: `4, 6, 8, 10, 12, 16, 20, 24, 32, 48, 64, 96, 128`.
- Gap yang paling sering: 8, 12, 24.
- Padding kartu: 24–32. Padding tag: 4 × 12. Padding tombol: sekitar 9–10 × 17–20.
- Jarak antarblok besar: 48, 64, 96. Padding section: 128.

## Radius dan shadow

- Radius: `8px` (kartu kecil, gambar), `12px` (kartu besar), `9999px` (tombol dan tag).
- Shadow:
  - `--shadow-sm: 0 12px 16px #0923630f`
  - `--shadow-md: 0 12px 32px 0 #0923630f`
- Elemen yang memakai shadow: **[cek Figma]**. Jangan pasang shadow ke semua kartu.

## Komponen yang berulang

| Komponen | Dipakai di | Catatan |
|---|---|---|
| `Button` (pill) | Nav, Hero, Projects, Contact | Varian solid (`#4054ff`) dan outline/ghost. Detail varian: **[cek Figma]** |
| `Tag` / chip | Projects, Experience, About | Pill, teks mono 11 |
| `SectionHeader` | Projects, Experience, About | Label mono kecil, lalu H2, dan opsional deskripsi |
| `ProjectCard` | Projects | Layout selang-seling, diatur lewat prop |
| `ExperienceItem` | Experience | Grid dua kolom |
| `Card` | About | Kartu dengan border dan radius. Ukuran ditentukan grid, bukan varian komponen |
| `Icon` | Semua | SVG dari Figma, sekitar 31 ikon |

## Aset visual

Semua aset diunduh dari Figma lewat `get_design_context` per section. URL Figma bersifat sementara (kedaluwarsa 7 hari), jadi jangan dipakai di runtime.

- Foto profil (hero).
- 4 mockup proyek (laptop dan desktop).
- Gambar laptop di kartu About.
- Sekitar 31 ikon vektor, termasuk GitHub dan LinkedIn.

Lokasi simpan: gambar raster di `src/assets/` (dioptimalkan dengan `astro:assets`), SVG ikon di `src/assets/icons/`.

## Keputusan responsif

Figma hanya berisi desktop 1280 px. Catat setiap keputusan mobile/tablet di sini saat implementasi.

- _(belum ada)_

## Catatan antislop

Beberapa pola di desain biasanya dianggap "AI slop": grid kartu dengan ukuran bervariasi, pill di banyak tempat, dan Space Grotesk, Inter, serta JetBrains Mono. Semuanya dipertahankan karena berasal dari Figma (source of truth). Yang tetap dijaga:

- Shadow, glow, dan blur hanya di elemen yang memakainya di Figma.
- Tidak ada animasi berulang tanpa pemicu.
- Tidak ada link mati. Setiap link nav punya section tujuan.
