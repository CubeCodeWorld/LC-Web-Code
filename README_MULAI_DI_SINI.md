# LC WEB CODE — Digital Agency Website (Upgrade November 2026)

Website ini adalah pengembangan dari project asli LC WEB CODE yang Anda unggah. **Desain hero dengan video, identitas visual, enam proyek portofolio, halaman laporan QA, serta folder demo proyek dipertahankan.** Halaman utama telah diarahkan menjadi website resmi penyedia jasa digital, bukan portofolio individu.

## Apa yang diperbarui?

- Homepage: slogan **Let's Build Something Great.**, video asli, CTA ke konsultasi dan katalog layanan.
- About: profil perusahaan, visi dan lima misi.
- Services: seluruh lima kategori, termasuk **74 jenis layanan** yang dikelompokkan dalam panel interaktif.
- Portfolio: enam proyek asli tetap tersedia beserta tautan terkait.
- Advantages & Commitment: lima keunggulan dan komitmen layanan.
- How We Work: empat tahap pengerjaan.
- FAQ: jawaban ringkas pertanyaan umum klien.
- Contact: email resmi, Instagram resmi, form brief proyek, dan fitur salin brief.
- Bahasa: Indonesia (default) dan Inggris, dengan preferensi bahasa disimpan pada browser pengunjung.
- SEO dasar: title, description, Open Graph, data terstruktur layanan.

## Cara menjalankan

Ekstrak ZIP, buka folder `LC_Web_Code`, lalu gunakan **VS Code Live Server** pada `index.html`.

Alternatif lewat terminal yang dijalankan dari folder `LC_Web_Code`:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000/`. Tidak perlu instalasi npm untuk website utama. Proyek demo tertentu memiliki implementasi sendiri di folder terkait.

## Form permintaan proyek

Form di bagian **Kontak** membuat draft pesan dan membuka aplikasi email pengunjung dengan penerima `webcodelc@gmail.com`. **Tidak ada backend pengiriman otomatis dan tidak ada database penyimpanan brief di website.** Pengunjung tetap perlu menekan **Send/Kirim** pada aplikasi emailnya. Tombol **Salin brief** menjadi alternatif jika aplikasi email belum terkonfigurasi.

## Kontak dan informasi yang perlu dilengkapi sebelum go-live

- Email: `webcodelc@gmail.com` **sudah diisi**.
- Instagram: `https://www.instagram.com/webcode.lc/` **sudah diisi**.
- **Nomor WhatsApp resmi belum diberikan**, jadi tautan WhatsApp tidak diaktifkan. Agar aktif, tambahkan nomor terverifikasi pada kontak setelah Anda memutuskan nomor resminya.
- **Website/domain publik belum diberikan.** Sesudah tersedia, atur URL canonical dan `og:image` absolut untuk share preview.
- Lakukan validasi akhir pada nama/logo proyek, kepemilikan/hak pakai logo dan klaim relasi klien/partner sebelum publikasi.

## Lokasi file penting

- `index.html` — semua isi dan susunan halaman utama.
- `assets/css/style.css` — stylesheet dasar dari website awal.
- `assets/css/lc-tech-theme.css` — branding teknologi biru/gelap awal.
- `assets/css/agency-upgrade.css` — **stylesheet tambahan khusus versi agency** (edit desain baru di sini).
- `assets/js/main.js` — animasi, navigasi, slide, bahasa, formulir.
- `assets/video/lc-web-code-loop.mp4` — video hero asli.
- `assets/images/lc-web-code-logo.webp` — logo asli.

## Publikasi

Untuk GitHub Pages, Netlify atau hosting statis, unggah **seluruh isi** folder `LC_Web_Code` dengan `index.html` di root. Jangan hanya mengunggah `index.html`; folder `assets/` dan demo proyek dibutuhkan agar tampilan dan karya tetap berfungsi.

> Catatan pengujian: struktur HTML, keberadaan file internal, dan sintaks JavaScript diperiksa saat pengemasan. Pengujian interaksi visual lintas browser secara langsung sebaiknya diulangi pada perangkat Anda sebelum publikasi.
