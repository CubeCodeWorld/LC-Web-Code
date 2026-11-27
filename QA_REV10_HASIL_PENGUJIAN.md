# QA — LC WEB CODE Revisi 10

Pengujian source dilakukan setelah perubahan navbar/scroll dan integrasi WhatsApp Business.

## Hasil (Chromium, mode pengujian terisolasi)

| Viewport | Navbar ke Contact | Scroll atas setelah klik | Scroll bawah setelah klik | Navigasi Services | Form WA ID/EN | Error JS |
|---|---|---|---|---|---|---|
| 1440 × 850 | PASS | PASS | PASS | PASS | PASS | 0 |
| 820 × 850  | PASS | PASS | PASS | PASS | PASS | 0 |
| 390 × 850  | PASS (mobile menu) | PASS | PASS | PASS | PASS | 0 |
| 320 × 850  | PASS (mobile menu) | PASS | PASS | PASS | PASS | 0 |

- `#navOverlay` tertutup setelah navigasi dari menu mobile.
- `html.no-scroll` tidak tersisa setelah navigasi atau modal kontak ditutup.
- CSS komputasi `overflow-y` normal setelah pindah section.
- URL WhatsApp yang disusun menggunakan `https://wa.me/6283155304498?text=...`.
- Nama, email, jenis layanan dan rincian proyek termuat lengkap pada pesan terenkode dalam bahasa Indonesia maupun Inggris.
- Tautan manual disediakan apabila pop-up diblokir.
- Tautan WhatsApp di Contact, footer, dan modal valid secara struktur.
- Tidak ada ID HTML duplikat, referensi aset HTML lokal yang hilang, atau kesalahan sintaks JavaScript pada file utama.

**Batas uji:** Lingkungan pengujian memblokir browser mengakses file lokal dan HTTP localhost, sehingga HTML/CSS/JavaScript disuntikkan ke satu dokumen browser. Ini menguji perilaku kode UI tetapi bukan uji end-to-end hosting penuh. Pengiriman pesan nyata tidak dilakukan; pengunjung harus menekan Kirim pada WhatsApp. Uji silang di browser/perangkat produksi tetap disarankan.
