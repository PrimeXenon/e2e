# QA E2E — teraMedikV5 & teramedikV6 (Playwright)

Playwright dipasang sebagai dependency proyek lewat pnpm, dengan browser Chromium
headless shell.

## Instalasi

### 1. Pasang mise (sekali per user)

Tidak butuh `sudo`. Mise terpasang di `~/.local/bin/mise`.

```bash
curl -fsSL https://mise.run | sh
echo 'eval "$(~/.local/bin/mise activate bash)"' >> ~/.bashrc
```

Tutup lalu buka lagi sesi SSH, kemudian pastikan `mise --version` menampilkan versinya.
Perintah di atas untuk bash. Cek shell yang dipakai dengan `echo $SHELL`.

### 2. Pasang kebutuhan proyek

Jalankan di dalam folder repo ini:

```bash
mise trust         # sekali saja, supaya mise mau membaca mise.toml repo ini
mise install       # Node.js + pnpm sesuai mise.toml
mise run browsers  # dependency proyek + Chromium headless shell
```

`mise install` hanya memasang Node.js dan pnpm. Untuk dependency proyek saja, tanpa
browser, jalankan `mise run install`.

Perintah `playwright` tersedia lewat mise, yang mengarahkannya ke salinan di `node_modules/`.
Jangan menambahkan Playwright ke `[tools]` di `mise.toml`: dua salinan Playwright membuat tes gagal
dengan pesan `did not expect test() to be called here`.

## Smoke test

Memastikan server, jaringan, dan browser siap sebelum menjalankan skenario lain.
Tidak login dan tidak menguji fitur.

```bash
cp .env.example .env   # sekali saja, lalu isi BASE_URL dengan URL halaman login
playwright test test/smoke.spec.ts
```

Jangan lewat `pnpm exec`, karena menambah sekitar 27 thread dari kuota 300 di server.

Screenshot tersimpan di `test-results/`, yang dikosongkan setiap kali tes dijalankan.

## Tes per task

Setiap task punya satu folder: `test/<task-id>/`. Folder ini tidak ikut commit, jadi hanya
ada di home ssh pembuatnya.

```bash
playwright test test/<task-id>/   # garis miring di akhir wajib
```

Tanpa garis miring di akhir, `test/12` juga menjalankan `test/123`.

## Struktur

```text
qa-e2e/
├── AGENTS.md      # pagar aturan AI agent (anti false-green)
├── README.md
├── mise.toml      # pin versi Node.js LTS + pnpm, plus task instalasi
├── package.json   # pin versi Playwright
├── pnpm-lock.yaml # kunci versi dependency, wajib ikut di-commit
├── playwright.config.ts # aturan eksekusi (1 worker, tanpa video & retry)
├── .env.example   # contoh konfigurasi per user
├── test/
│   ├── smoke.spec.ts
│   └── <task-id>/ # tes untuk satu task, dibuat AI, tidak ikut commit
└── reports/       # Laporan PDF hasil eksekusi QA, tidak boleh dihapus
```
