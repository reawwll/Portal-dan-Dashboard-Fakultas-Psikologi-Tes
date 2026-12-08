# Portal Penjaminan Mutu Fakultas Psikologi

Situs statis (HTML + CSS + JS) berisi 3 dashboard: **Dashboard FPSI**, **Dashboard UNTAR**, **Dashboard Akreditasi**.
Semua dalam satu tautan: `https://USERNAME.github.io/NAMA-REPO/`

## 1. Pasang logo
Letakkan logo resmi (PNG, rasio persegi) di folder `assets/` dengan nama persis:
- `assets/logo-untar.png` → logo UNTAR
- `assets/logo-fpsi.png` → logo UNTAR Fakultas Psikologi

Selama file itu belum ada, tampil kotak "TEMPAT LOGO" (`.svg`).

## 2. Unggah ke GitHub & aktifkan Pages
1. Buat repositori baru di GitHub (Public), unggah **seluruh isi folder ini**.
2. *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save*.
3. Tunggu ±1 menit; situs aktif di `https://USERNAME.github.io/NAMA-REPO/`.

## 3. Mengedit agar dilihat semua orang
Perubahan disimpan ke `data.json` di repositori Anda lewat GitHub API.

1. Buat token: GitHub → *Settings → Developer settings → Fine-grained tokens → Generate*.
   Repository access: **hanya repo ini**; Permissions → **Contents: Read and write**.
2. Buka situs → pilih dashboard → **Mode Edit** → kata sandi awal: `FpsiMutu#2026`.
3. Klik **Pengaturan** → tempel token, **ganti kata sandi** (min. 8 karakter) → Terapkan → **Simpan**.
4. Selanjutnya cukup masukkan kata sandi dari perangkat mana pun; token terbaca otomatis.

Pengunjung biasa selalu memuat data terbaru, sehingga hasil simpan langsung terlihat.

## Fitur edit
- ⋮⋮ geser: jenis dokumen, bidang, dan file (file bisa pindah antar bidang/jenis)
- ✕ hapus dengan jendela peringatan
- 🎨 ubah warna jenis dokumen dan bidang (palet + warna bebas)
- ✎ ubah nama/tautan, ＋ tambah jenis dokumen / bidang / file
- Simpan / Batalkan / Keluar

## Keamanan — baca ini
- Kata sandi diperiksa di browser (hash PBKDF2) dan token GitHub dienkripsi AES-GCM dengan kata sandi itu, lalu disimpan di `data.json` yang publik. Siapa pun bisa mencoba menebak kata sandi secara offline, jadi **gunakan kata sandi panjang/unik**.
- Perlindungan sesungguhnya ada pada token: batasi ke satu repo, izin Contents saja, dan beri masa berlaku. Jika curiga bocor, cabut token di GitHub.
- Jangan simpan dokumen rahasia di repo publik; yang disimpan hanyalah nama & tautan. Pastikan tautan Google Drive diatur sesuai kebutuhan akses.
- Edit bersamaan: penyimpanan terakhir menang (ada peringatan bila data sudah diubah orang lain).

## Uji lokal
`python3 -m http.server 8000` lalu buka `http://localhost:8000`. Tanpa GitHub, tombol Simpan mengunduh `data.json` untuk diunggah manual.
