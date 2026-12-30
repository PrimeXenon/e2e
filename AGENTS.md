# Aturan AI Agent

## Tes per task

Semua tes untuk satu task disimpan di `test/<task-id>/`. Jika ID task tidak disebutkan,
tanyakan dulu, jangan mengarang.

Folder ini masuk `.gitignore`, jadi alat pencarian bisa melewatkannya. Cek keberadaannya
dengan `ls test/<task-id>/`, dan jangan memaksanya masuk commit.

- **Folder task belum ada:** buat `test/<task-id>/` dan tulis tes baru.
- **Folder task sudah ada:** baca semua skrip di dalamnya, sesuaikan dengan permintaan
  terbaru, baru jalankan. Jangan membuat ulang dari nol dan jangan membuat file kedua
  untuk skenario yang sama.
- Jangan mengubah folder task lain.
- Jalankan dengan `playwright test test/<task-id>/`, dengan garis miring di akhir.
  Jangan lewat `pnpm exec`, karena menambah sekitar 27 thread dari kuota 300 di server.

## Saat menyesuaikan tes yang sudah ada

- Boleh mengubah langkah dan selector jika tampilan aplikasi berubah.
- Hasil yang diharapkan hanya boleh berubah jika kebutuhan task berubah menurut QA.
  Jangan melonggarkan, melewati, atau menghapus pengecekan supaya tes lulus.
- Jika tes gagal karena aplikasi tidak sesuai harapan, laporkan sebagai temuan.
- Setelah selesai, sebutkan apa yang diubah dan alasannya.

## Laporan

- Jangan pernah menghapus atau menimpa file di `reports/`. Laporan baru selalu memakai
  nama file baru.
