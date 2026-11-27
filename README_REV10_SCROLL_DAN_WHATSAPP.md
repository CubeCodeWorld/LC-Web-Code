# LC WEB CODE – Revisi 10: Navbar Scroll & WhatsApp Business

Baseline: `LC_WEB_CODE_V2_REVISI_9_NAVBAR_SCROLL_CLOCK.zip`.

## Yang diperbaiki
- Navigasi navbar dan seluruh tombol `[data-scroll]` merilis scroll-lock overlay sebelum scroll ke section.
- Melepaskan lock yang tersisa ketika halaman dipulihkan dari browser history.
- Menghindari gabungan dua pengaturan smooth scroll (CSS dan JavaScript), sehingga wheel/touch/trackpad tidak dilawan animasi CSS.
- Menghindari perubahan tinggi placeholder `content-visibility` pada section tujuan utama.
- Mencegah overlay tertutup menyerap interaksi pointer.

## Fitur WhatsApp Business
- Nomor tujuan: **+62 831-5530-4498** (`6283155304498` untuk `wa.me`).
- Form Project Inquiry mengirimkan *draft pesan* ke WhatsApp melalui URL `https://wa.me/` yang di-encode sesuai isi input nama, email, layanan, dan kebutuhan proyek.
- Tersedia tautan alternatif apabila pop-up diblokir browser.
- Opsi WhatsApp aktif di modal Hubungi, kontak langsung di bagian Konsultasi, dan footer. Email dan Instagram tetap ada sebagai pilihan lain.
- Teks formulir menyesuaikan bahasa Indonesia/Inggris.

**Penting:** Pengunjung tetap perlu menekan tombol Kirim pada WhatsApp. Website statis tidak dapat mengirim pesan WhatsApp secara otomatis tanpa interaksi dan tanpa integrasi server/API berizin. Tidak ada penyimpanan data formulir di server. Link WhatsApp hanya membuka chat nomor tersebut jika WhatsApp tersedia.

## File yang berubah
- `index.html`
- `assets/js/main.js`
- `assets/css/navbar-rev10-fix.css` (baru)
- `README_REV10_SCROLL_DAN_WHATSAPP.md` (baru)

## Cara menjalankan
Jalankan `python -m http.server 8000` di folder `LC_Web_Code`, buka `http://localhost:8000/`. Tekan Ctrl+F5 agar cache revisi 9 tidak dipakai.

## Checklist manual di perangkat
1. Klik setiap item navbar pada desktop; setelah sampai tujuan, gulir ke atas dan bawah memakai mouse wheel/trackpad.
2. Di ponsel, buka Menu, pilih Layanan/Kontak; setelah berpindah halaman uji scroll, lalu buka-tutup modal.
3. Isi form lengkap, tekan Kirim ke WhatsApp Business; pastikan nomor tujuan dan teks terisi. Kirim hanya jika sudah benar.
4. Periksa tautan WhatsApp di bagian Kontak, footer, dan menu Hubungi serta switch ENG/IND.
