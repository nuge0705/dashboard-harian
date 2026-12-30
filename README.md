# Dashboard harian

PWA untuk jadwal, tugas, target bulanan, kebiasaan, dan evaluasi harian. Tanpa server: semua data tersimpan di perangkat (IndexedDB).

## Memasang di GitHub Pages
1. Buat repositori **publik** baru di GitHub.
2. Unggah semua isi folder ini (termasuk folder `fonts` dan `icons`) ke halaman utama repositori.
3. Buka Settings > Pages, pilih *Deploy from a branch*, branch `main`, folder `/ (root)`, lalu Save.
4. Setelah beberapa menit, buka `https://NAMA-AKUN.github.io/NAMA-REPO/` di HP dan pasang ke home screen.

Jangan unggah berkas `cadangan-dashboard-*.json` ke repositori: isinya catatan pribadi Anda.

## Mengubah aplikasi
Seluruh aplikasi ada di `index.html`. Setelah mengubah berkas, naikkan angka `V` di `sw.js`.
