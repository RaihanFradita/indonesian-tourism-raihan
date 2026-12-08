# Indonesian Tourism

Proyek **Studi Kasus Pemrograman Web 1 (Pertemuan XXI)** — Aplikasi web informasi pariwisata Indonesia dan sistem transaksi wisatawan berbasis HTML5, CSS3, dan JavaScript.

## Struktur Halaman
- `index.html` — Halaman utama **Indonesian Tourism** lengkap dengan menu navigasi ke seluruh halaman.
- `budaya.html` — Informasi kebudayaan Indonesia (Tarian Tradisional, Upacara Adat, Tradisi & Seni) dengan filter kategori JavaScript.
- `wisata.html` — Daftar tempat wisata terbaik di Indonesia (Bali, Borobudur, Bromo, Raja Ampat, Komodo, Danau Toba).
- `hotel.html` — Daftar hotel favorit beserta fasilitas, harga per malam, alamat, dan tombol pesan langsung.
- `transaksi.html` — Formulir transaksi wisatawan dengan fungsi JavaScript (`hitungTotalTransaksi()`, `prosesTransaksi()`, `tampilkanStruk()`) untuk menghitung biaya, diskon rombongan, PPN 11%, mencetak struk, dan menyimpan riwayat ke `localStorage`.
- `css/style.css` — Stylesheet responsif.
- `js/main.js` — Navigasi responsif dan filter kategori.
- `js/transaksi.js` — Pemrosesan data transaksi wisatawan.

## Cara Hosting (Gratis)
Karena seluruh aplikasi bersifat statis (HTML/CSS/JS murni), Anda dapat meng-upload seluruh isi folder ini ke layanan hosting berikut:
1. **Netlify Drop** (`https://app.netlify.com/drop`): Tarik dan lepas (drag & drop) folder `indonesian-tourism` langsung ke browser, lalu dapatkan URL publik instan.
2. **GitHub Pages**: Push folder ini ke repositori GitHub, buka *Settings → Pages*, pilih branch `main` dan folder `/ (root)`.
3. **InfinityFree / 000webhost**: Upload seluruh file (`index.html`, `budaya.html`, `wisata.html`, `hotel.html`, `transaksi.html`, folder `css/`, folder `js/`) ke direktori `public_html` melalui File Manager atau FTP.
