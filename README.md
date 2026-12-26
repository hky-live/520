# 520.my.id — UI Prototype

Konsep: Romantic Editorial, logo 520♡, serif, Mandarin utama dan Indonesia.

## Menjalankan
Buka `index.html` untuk melihat website publik. Buka `admin/index.html` untuk dashboard dan `admin/editor.html` untuk editor Word-style.

## Catatan prototipe
- Data homepage masih contoh statis di `js/app.js`.
- Editor menyediakan toolbar dasar, dua tab bahasa, penyimpanan draft lokal, dan ekspor HTML + JSON.
- Login/admin access belum diimplementasikan. Jangan deploy folder admin sebagai panel privat sebelum perlindungan akses diterapkan.
- Ekspor JSON prototipe belum menggabungkan indeks produksi yang sudah ada secara otomatis. Periksa dan gabungkan data sebelum mengganti `stories.json`.
- Gambar contoh menggunakan URL Unsplash; untuk produksi sebaiknya simpan gambar final di repository.
- Font serif memakai fallback sistem; font web final dapat ditambahkan pada tahap berikutnya.
